import { Fragment, type MouseEvent } from 'react';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
];

interface NavbarProps {
  menuOpen: boolean;
  isScrolled: boolean;
  onToggleMenu: () => void;
  onCloseMenu: () => void;
}

export function Navbar({
  menuOpen,
  isScrolled,
  onToggleMenu,
  onCloseMenu,
}: NavbarProps) {
  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onCloseMenu();

    if (href === '#top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-20 w-full px-5 sm:px-8 py-4 sm:py-5 flex items-center justify-between gap-4 transition-colors duration-300 ${
          isScrolled && !menuOpen
            ? 'bg-[#f7f7f5]/80 backdrop-blur-md border-b border-black/10'
            : 'bg-transparent'
        }`}
      >
        <a
          href="#top"
          onClick={(event) => handleAnchorClick(event, '#top')}
          className="flex items-center gap-3 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          <span className="font-heading text-[21px] sm:text-[26px] tracking-tight text-black whitespace-nowrap leading-none">
            NITHIN SAI{'\u00AE'}
          </span>
          <span
            aria-hidden="true"
            className="text-[25px] sm:text-[30px] text-black select-none tracking-[-0.02em] leading-none"
          >
            {'\u2733\uFE0E'}
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center text-[21px] lg:text-[23px] text-black leading-none"
        >
          {NAV_ITEMS.map((item, index) => (
            <Fragment key={item.href}>
              <a
                href={item.href}
                onClick={(event) => handleAnchorClick(event, item.href)}
                className="hover:opacity-60 transition-opacity whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
              >
                {item.label}
              </a>
              {index < NAV_ITEMS.length - 1 && (
                <span aria-hidden="true" className="whitespace-pre select-none">
                  {', '}
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={(event) => handleAnchorClick(event, '#contact')}
          className="hidden md:inline-block text-[21px] lg:text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap shrink-0 leading-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          Get in touch
        </a>

        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          className="md:hidden flex flex-col items-center justify-center w-11 h-11 -mr-2.5 gap-[5px] shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
        >
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 origin-center ${
              menuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 origin-center ${
              menuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </header>

      <div
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[19] bg-white/95 backdrop-blur-sm flex flex-col justify-center items-start px-8 gap-8 md:hidden transition-opacity duration-300 ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(event) => handleAnchorClick(event, item.href)}
            className="text-[32px] font-medium text-black leading-tight hover:opacity-60 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          tabIndex={menuOpen ? 0 : -1}
          onClick={(event) => handleAnchorClick(event, '#contact')}
          className="text-[32px] font-medium text-black leading-tight underline underline-offset-4 hover:opacity-60 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black"
        >
          Get in touch
        </a>
      </div>
    </>
  );
}
