import { useCallback, useEffect, useState } from 'react';
import { BackgroundVideo } from './components/BackgroundVideo';
import { Navbar } from './components/Navbar';
import { PortfolioSections } from './components/PortfolioSections';
import { useScrollMetrics } from './hooks/useScrollMotion';
import { useTypewriter } from './hooks/useTypewriter';

const SUPPORTING_TEXT =
  'I build digital experiences, develop practical applications and explore innovative technologies.';

export default function App() {
  const { displayed, done } = useTypewriter(SUPPORTING_TEXT, 32, 450);
  const [buttonsVisible, setButtonsVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { heroProgress, isScrolled } = useScrollMetrics();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setButtonsVisible(true);
    }, 350);

    return () => window.clearTimeout(timer);
  }, []);

  const scrollToSection = useCallback((selector: string) => {
    setMenuOpen(false);
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <div id="top" className="relative min-h-screen w-full bg-[#f7f7f5]">
      <Navbar
        menuOpen={menuOpen}
        isScrolled={isScrolled}
        onToggleMenu={() => setMenuOpen((prev) => !prev)}
        onCloseMenu={() => setMenuOpen(false)}
      />

      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[640px] w-full overflow-hidden">
        <div
          style={{ transform: `translate3d(0, ${heroProgress * 72}px, 0)` }}
          className="absolute inset-0 z-0 will-change-transform"
        >
          <BackgroundVideo paused={menuOpen} />
        </div>

        {/* Subtle bottom transition from hero into the scrolling sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-40 z-[1] bg-gradient-to-b from-transparent via-[#f7f7f5]/50 to-[#f7f7f5]"
        />

        <main
          style={{
            transform: `translate3d(0, ${heroProgress * -28}px, 0)`,
            opacity: Math.max(0.25, 1 - heroProgress * 0.9),
          }}
          className="relative z-[2] h-full flex flex-col justify-end pb-14 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 will-change-transform"
        >
          <div className="max-w-xl relative z-10">
            <h1 className="font-heading mb-4 sm:mb-5 text-[clamp(24px,4.4vw,38px)] leading-[1.14] tracking-tight text-black">
              Hey there, I&apos;m Nithin Sai.
              <br />
              Full-Stack Developer &amp; CSE Student.
            </h1>

            <p className="text-black/85 mb-6 sm:mb-7 text-[clamp(17px,3.2vw,23px)] leading-[1.38] font-normal min-h-[64px]">
              {displayed}
              {!done && (
                <span
                  aria-hidden="true"
                  className="inline-block w-[2px] h-[1.05em] bg-black align-middle ml-[2px] animate-cursor-blink"
                />
              )}
            </p>

            <div
              className={`flex flex-wrap gap-y-1 transition-[opacity,transform,translate] duration-[400ms] ease-[ease] ${
                buttonsVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-2'
              }`}
            >
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="inline-flex items-center justify-center bg-black text-white border border-black rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.35em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Explore My Projects
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#about')}
                className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.35em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                About Me
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#contact')}
                className="inline-flex items-center justify-center bg-white/80 backdrop-blur-xs text-black border border-black/15 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.35em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
              >
                Get in touch
              </button>
            </div>
          </div>
        </main>
      </section>

      <PortfolioSections />
    </div>
  );
}
