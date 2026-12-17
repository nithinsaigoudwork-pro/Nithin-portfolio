import { useCallback, useEffect, useRef } from 'react';

const VIDEO_SRC = '/assets/aistudio/Masked_superhero_turns_head_1f1a61a9_32665093.mp4';

// Critically damped SmoothDamp response time (seconds) for fluid, zero-overshoot motion
const SMOOTH_TIME_SEC = 0.28;
const SETTLE_POS_EPSILON = 0.0004;
const SETTLE_VEL_EPSILON = 0.0004;

// Minimum frame-time delta (seconds) between seeks to prevent MP4 decoder stutter
const MIN_SEEK_DELTA_SEC = 0.016;

// Micro-subtle pointer offset (keeps the video stationary in its original dimensions)
const MAX_MICRO_SHIFT_X_PX = 2;
const MAX_MICRO_SHIFT_Y_PX = 1.5;

interface BackgroundVideoProps {
  paused?: boolean;
}

function smoothDamp(
  current: number,
  target: number,
  velocity: number,
  smoothTime: number,
  dt: number,
): [number, number] {
  const omega = 2 / smoothTime;
  const x = omega * dt;
  const exp = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x);
  const change = current - target;
  const temp = (velocity + omega * change) * dt;
  const nextVelocity = (velocity - omega * temp) * exp;
  let nextValue = target + (change + temp) * exp;

  if ((target - current > 0) === (nextValue > target)) {
    nextValue = target;
    return [nextValue, 0];
  }

  return [nextValue, nextVelocity];
}

export function BackgroundVideo({ paused = false }: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const targetNxRef = useRef(0);
  const targetNyRef = useRef(0);
  const posNxRef = useRef(0);
  const posNyRef = useRef(0);
  const velNxRef = useRef(0);
  const velNyRef = useRef(0);

  const lastSeekTimeRef = useRef(0);
  const isSeekingRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTsRef = useRef<number | null>(null);
  const isInViewportRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const isTouchOnlyRef = useRef(false);

  const applyMicroShift = useCallback((nx: number, ny: number) => {
    const video = videoRef.current;
    if (!video) return;

    const shiftX = nx * MAX_MICRO_SHIFT_X_PX;
    const shiftY = ny * MAX_MICRO_SHIFT_Y_PX;
    video.style.transform = `translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0)`;
  }, []);

  const stopLoop = useCallback(() => {
    if (rafIdRef.current !== null) {
      window.cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = null;
    }
    lastFrameTsRef.current = null;
  }, []);

  const stepAnimation = useCallback(
    (timestamp: number) => {
      const video = videoRef.current;
      if (
        !video ||
        paused ||
        !isInViewportRef.current ||
        reducedMotionRef.current ||
        isTouchOnlyRef.current
      ) {
        stopLoop();
        return;
      }

      const prevTs = lastFrameTsRef.current ?? timestamp;
      const dt = Math.min(0.05, Math.max(0.001, (timestamp - prevTs) / 1000));
      lastFrameTsRef.current = timestamp;

      const [nextX, nextVelX] = smoothDamp(
        posNxRef.current,
        targetNxRef.current,
        velNxRef.current,
        SMOOTH_TIME_SEC,
        dt,
      );
      const [nextY, nextVelY] = smoothDamp(
        posNyRef.current,
        targetNyRef.current,
        velNyRef.current,
        SMOOTH_TIME_SEC,
        dt,
      );

      posNxRef.current = nextX;
      posNyRef.current = nextY;
      velNxRef.current = nextVelX;
      velNyRef.current = nextVelY;

      applyMicroShift(nextX, nextY);

      if (Number.isFinite(video.duration) && video.duration > 0) {
        const progress = Math.min(1, Math.max(0, (nextX + 1) * 0.5));
        const targetTime = progress * video.duration;

        if (
          !isSeekingRef.current &&
          video.readyState >= 2 &&
          Math.abs(targetTime - lastSeekTimeRef.current) > MIN_SEEK_DELTA_SEC
        ) {
          isSeekingRef.current = true;
          lastSeekTimeRef.current = targetTime;
          video.currentTime = targetTime;
        }
      }

      const settled =
        Math.abs(targetNxRef.current - posNxRef.current) < SETTLE_POS_EPSILON &&
        Math.abs(targetNyRef.current - posNyRef.current) < SETTLE_POS_EPSILON &&
        Math.abs(velNxRef.current) < SETTLE_VEL_EPSILON &&
        Math.abs(velNyRef.current) < SETTLE_VEL_EPSILON;

      if (settled) {
        posNxRef.current = targetNxRef.current;
        posNyRef.current = targetNyRef.current;
        velNxRef.current = 0;
        velNyRef.current = 0;
        applyMicroShift(posNxRef.current, posNyRef.current);
        stopLoop();
        return;
      }

      rafIdRef.current = window.requestAnimationFrame(stepAnimation);
    },
    [applyMicroShift, paused, stopLoop],
  );

  const ensureLoop = useCallback(() => {
    if (
      rafIdRef.current === null &&
      !paused &&
      isInViewportRef.current &&
      !reducedMotionRef.current &&
      !isTouchOnlyRef.current
    ) {
      lastFrameTsRef.current = null;
      rafIdRef.current = window.requestAnimationFrame(stepAnimation);
    }
  }, [paused, stepAnimation]);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseQuery = window.matchMedia('(pointer: coarse)');
    const fineQuery = window.matchMedia('(pointer: fine)');

    const syncCapabilities = () => {
      reducedMotionRef.current = motionQuery.matches;
      isTouchOnlyRef.current = coarseQuery.matches && !fineQuery.matches;

      if (reducedMotionRef.current || isTouchOnlyRef.current) {
        stopLoop();
        targetNxRef.current = 0;
        targetNyRef.current = 0;
        posNxRef.current = 0;
        posNyRef.current = 0;
        velNxRef.current = 0;
        velNyRef.current = 0;
        applyMicroShift(0, 0);
      }
    };

    syncCapabilities();
    motionQuery.addEventListener('change', syncCapabilities);
    coarseQuery.addEventListener('change', syncCapabilities);
    fineQuery.addEventListener('change', syncCapabilities);

    let observer: IntersectionObserver | undefined;
    if (videoRef.current && typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            isInViewportRef.current = entry.isIntersecting;
            if (!entry.isIntersecting) {
              stopLoop();
            }
          }
        },
        { threshold: 0.01 },
      );
      observer.observe(videoRef.current);
    }

    if (paused) {
      targetNxRef.current = 0;
      targetNyRef.current = 0;
      stopLoop();
      return () => {
        motionQuery.removeEventListener('change', syncCapabilities);
        coarseQuery.removeEventListener('change', syncCapabilities);
        fineQuery.removeEventListener('change', syncCapabilities);
        observer?.disconnect();
      };
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (isTouchOnlyRef.current || reducedMotionRef.current) return;
      if (window.innerWidth <= 0 || window.innerHeight <= 0) return;

      const nx = Math.min(1, Math.max(-1, (event.clientX / window.innerWidth) * 2 - 1));
      const ny = Math.min(1, Math.max(-1, (event.clientY / window.innerHeight) * 2 - 1));

      targetNxRef.current = nx;
      targetNyRef.current = ny;
      ensureLoop();
    };

    const handlePointerLeave = () => {
      if (isTouchOnlyRef.current || reducedMotionRef.current) return;
      targetNxRef.current = 0;
      targetNyRef.current = 0;
      ensureLoop();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('blur', handlePointerLeave);
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('blur', handlePointerLeave);
      document.removeEventListener('mouseleave', handlePointerLeave);
      motionQuery.removeEventListener('change', syncCapabilities);
      coarseQuery.removeEventListener('change', syncCapabilities);
      fineQuery.removeEventListener('change', syncCapabilities);
      observer?.disconnect();
      stopLoop();
    };
  }, [paused, ensureLoop, stopLoop, applyMicroShift]);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    applyMicroShift(0, 0);

    if (Number.isFinite(video.duration) && video.duration > 0) {
      const neutralFrame = video.duration * 0.5;
      lastSeekTimeRef.current = neutralFrame;
      isSeekingRef.current = true;
      video.currentTime = neutralFrame;
    }
  }, [applyMicroShift]);

  const handleSeeked = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      return;
    }

    if (Number.isFinite(video.duration) && video.duration > 0) {
      const progress = Math.min(1, Math.max(0, (posNxRef.current + 1) * 0.5));
      const desiredTime = progress * video.duration;
      if (Math.abs(desiredTime - lastSeekTimeRef.current) > MIN_SEEK_DELTA_SEC) {
        lastSeekTimeRef.current = desiredTime;
        video.currentTime = desiredTime;
        return;
      }
    }

    isSeekingRef.current = false;
  }, []);

  const handleSeekReset = useCallback(() => {
    isSeekingRef.current = false;
  }, []);

  return (
    <video
      ref={videoRef}
      src={VIDEO_SRC}
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      onLoadedMetadata={handleLoadedMetadata}
      onSeeked={handleSeeked}
      onAbort={handleSeekReset}
      onError={handleSeekReset}
      onEmptied={handleSeekReset}
      className="absolute inset-0 z-0 w-full h-full object-cover object-[70%_center] pointer-events-none select-none will-change-transform"
    />
  );
}
