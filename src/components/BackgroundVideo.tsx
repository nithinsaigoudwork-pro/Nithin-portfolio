import { useCallback, useEffect, useRef } from 'react';

const VIDEO_SRC = '/assets/aistudio/Masked_superhero_turns_head_1f1a61a9_32665093.mp4';

// Exponential smoothing speed for cursor tracking (higher = snappier, lower = softer inertia)
const LERP_SPEED = 7.5;
// Movement limits to keep head, gaze, and upper-body rotation natural
const MAX_YAW_DEG = 4.5;
const MAX_PITCH_DEG = 3.5;
const MAX_SHIFT_X_PX = 10;
const MAX_SHIFT_Y_PX = 8;
const BASE_SCALE = 1.06;

interface BackgroundVideoProps {
  paused?: boolean;
}

export function BackgroundVideo({ paused = false }: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // Normalized cursor targets in [-1, 1]; (0, 0) is neutral center
  const targetNxRef = useRef(0);
  const targetNyRef = useRef(0);
  const currentNxRef = useRef(0);
  const currentNyRef = useRef(0);

  const lastSeekTimeRef = useRef(0);
  const isSeekingRef = useRef(false);
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTsRef = useRef<number | null>(null);
  const isTouchDeviceRef = useRef(false);

  const applyTransform = useCallback((nx: number, ny: number) => {
    const video = videoRef.current;
    if (!video) return;

    // Positive rotateY turns face right (+X); positive rotateX tilts head upward (-Y)
    const yawDeg = nx * MAX_YAW_DEG;
    const pitchDeg = -ny * MAX_PITCH_DEG;
    const shiftX = nx * MAX_SHIFT_X_PX;
    const shiftY = ny * MAX_SHIFT_Y_PX;

    video.style.transform = `perspective(1200px) translate3d(${shiftX.toFixed(2)}px, ${shiftY.toFixed(2)}px, 0) rotateX(${pitchDeg.toFixed(3)}deg) rotateY(${yawDeg.toFixed(3)}deg) scale(${BASE_SCALE})`;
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
      if (!video) {
        stopLoop();
        return;
      }

      const prevTs = lastFrameTsRef.current ?? timestamp;
      const dt = Math.min(0.05, Math.max(0.001, (timestamp - prevTs) / 1000));
      lastFrameTsRef.current = timestamp;

      // Subtle neutral ambient motion on touch-only devices
      if (isTouchDeviceRef.current) {
        const t = timestamp * 0.001;
        targetNxRef.current = Math.sin(t * 0.65) * 0.12;
        targetNyRef.current = Math.cos(t * 0.45) * 0.08;
      }

      const alpha = 1 - Math.exp(-LERP_SPEED * dt);
      const diffX = targetNxRef.current - currentNxRef.current;
      const diffY = targetNyRef.current - currentNyRef.current;

      currentNxRef.current =
        Math.abs(diffX) < 0.0005
          ? targetNxRef.current
          : currentNxRef.current + diffX * alpha;
      currentNyRef.current =
        Math.abs(diffY) < 0.0005
          ? targetNyRef.current
          : currentNyRef.current + diffY * alpha;

      applyTransform(currentNxRef.current, currentNyRef.current);

      // Map horizontal normalized cursor [-1, 1] to video timeline [0, duration]
      if (Number.isFinite(video.duration) && video.duration > 0) {
        const progress = Math.min(1, Math.max(0, (currentNxRef.current + 1) * 0.5));
        const targetTime = progress * video.duration;

        if (
          !isSeekingRef.current &&
          video.readyState >= 2 &&
          Math.abs(targetTime - lastSeekTimeRef.current) > 0.004
        ) {
          isSeekingRef.current = true;
          lastSeekTimeRef.current = targetTime;
          video.currentTime = targetTime;
        }
      }

      const settled =
        !isTouchDeviceRef.current &&
        Math.abs(targetNxRef.current - currentNxRef.current) < 0.0005 &&
        Math.abs(targetNyRef.current - currentNyRef.current) < 0.0005;

      if (!settled) {
        rafIdRef.current = window.requestAnimationFrame(stepAnimation);
      } else {
        stopLoop();
      }
    },
    [applyTransform, stopLoop],
  );

  const ensureLoop = useCallback(() => {
    if (rafIdRef.current === null) {
      lastFrameTsRef.current = null;
      rafIdRef.current = window.requestAnimationFrame(stepAnimation);
    }
  }, [stepAnimation]);

  useEffect(() => {
    if (paused) {
      targetNxRef.current = 0;
      targetNyRef.current = 0;
      stopLoop();
      return;
    }

    const coarsePointerQuery = window.matchMedia('(pointer: coarse)');
    const updatePointerMode = () => {
      isTouchDeviceRef.current =
        coarsePointerQuery.matches && !window.matchMedia('(pointer: fine)').matches;
      if (isTouchDeviceRef.current) {
        ensureLoop();
      }
    };
    updatePointerMode();

    const handleMouseMove = (event: MouseEvent) => {
      if (window.innerWidth <= 0 || window.innerHeight <= 0) return;

      isTouchDeviceRef.current = false;
      const nx = Math.min(1, Math.max(-1, (event.clientX / window.innerWidth) * 2 - 1));
      const ny = Math.min(1, Math.max(-1, (event.clientY / window.innerHeight) * 2 - 1));

      targetNxRef.current = nx;
      targetNyRef.current = ny;
      ensureLoop();
    };

    const handlePointerLeave = () => {
      targetNxRef.current = 0;
      targetNyRef.current = 0;
      ensureLoop();
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('blur', handlePointerLeave);
    document.addEventListener('mouseleave', handlePointerLeave);
    coarsePointerQuery.addEventListener('change', updatePointerMode);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('blur', handlePointerLeave);
      document.removeEventListener('mouseleave', handlePointerLeave);
      coarsePointerQuery.removeEventListener('change', updatePointerMode);
      stopLoop();
    };
  }, [paused, ensureLoop, stopLoop]);

  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    video.pause();
    applyTransform(0, 0);

    if (Number.isFinite(video.duration) && video.duration > 0) {
      const neutralFrame = video.duration * 0.5;
      lastSeekTimeRef.current = neutralFrame;
      isSeekingRef.current = true;
      video.currentTime = neutralFrame;
    }
  }, [applyTransform]);

  const handleSeeked = useCallback(() => {
    const video = videoRef.current;
    if (!video) {
      isSeekingRef.current = false;
      return;
    }

    if (Number.isFinite(video.duration) && video.duration > 0) {
      const progress = Math.min(1, Math.max(0, (currentNxRef.current + 1) * 0.5));
      const desiredTime = progress * video.duration;
      if (Math.abs(desiredTime - lastSeekTimeRef.current) > 0.004) {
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
