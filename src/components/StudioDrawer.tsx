import { useEffect, useState, type FormEvent } from 'react';
import type { ActivePanel, PanelId } from '../types';

const CONTACT_EMAIL = 'hello@mainframe.co';

const LAB_PROJECTS = [
  {
    title: 'A.R.I.A',
    year: '2026',
    summary:
      'Adaptive Response Interface Agent. A lightweight conversational layer pairing deterministic routing with crisp editorial timing.',
  },
  {
    title: 'FrameScrub',
    year: '2025',
    summary:
      'Pointer-driven video timeline engine engineered to step smoothly across high-bitrate frames without flooding the media decoder.',
  },
  {
    title: 'Gridline Mono',
    year: '2025',
    summary:
      'Internal optical-sizing and tabular-figure specimen used across Mainframe client prototypes and documentation systems.',
  },
];

const STUDIO_STEPS = [
  {
    index: '01.',
    title: 'Frame the problem',
    body: 'Every engagement begins with a tight working session. We strip away noise, align on the real product objective, and write a two-page brief everyone agrees on.',
  },
  {
    index: '02.',
    title: 'Design and build in parallel',
    body: 'Designers and engineers sit in the same room from day one. We prototype in the browser early so typography, motion, and responsiveness are judged on real screens.',
  },
  {
    index: '03.',
    title: 'Ship cleanly and hand over',
    body: 'No tangled decks or fragile handoffs. We deliver production code, modular systems, and clear documentation your team can extend immediately.',
  },
];

const OPENINGS = [
  {
    role: 'Senior Brand Designer',
    meta: 'New York · Full-time',
  },
  {
    role: 'Creative Technologist',
    meta: 'New York or London · Full-time',
  },
  {
    role: 'Product Engineer (TypeScript)',
    meta: 'Remote (US / EU) · Full-time',
  },
  {
    role: 'Motion Designer',
    meta: 'London · Contract',
  },
];

const SHOP_ITEMS = [
  {
    name: 'Mainframe Monograph 01',
    detail: '240-page Swiss-bound softcover · Offset printed',
    price: '$58',
  },
  {
    name: 'Studio Grid Notebook',
    detail: '128 pages · 5mm dot matrix · 120gsm uncoated',
    price: '$24',
  },
  {
    name: 'Heavy Canvas Carryall',
    detail: '16oz washed cotton · Interior 16-inch sleeve',
    price: '$45',
  },
];

const PANEL_TITLES: Record<PanelId, string> = {
  labs: 'Labs',
  studio: 'Studio',
  openings: 'Openings',
  shop: 'Shop',
  contact: 'Get in touch',
  pitch: 'Pitch us an idea',
  hello: 'Send a brief hello',
};

interface StudioDrawerProps {
  panel: ActivePanel | null;
  onClose: () => void;
  onNavigate: (id: PanelId, context?: string) => void;
  onCopyEmail: () => void;
  emailCopied: boolean;
}

export function StudioDrawer({
  panel,
  onClose,
  onNavigate,
  onCopyEmail,
  emailCopied,
}: StudioDrawerProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const isOpen = panel !== null;
  const activeId = panel?.id;
  const activeContext = panel?.context;

  useEffect(() => {
    setError('');
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage(activeContext ? `${activeContext} — ` : '');
  }, [activeId, activeContext]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setError('Please enter your name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 6) {
      setError('Please include a short note so we know how to help.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const isFormPanel =
    activeId === 'pitch' || activeId === 'hello' || activeId === 'contact';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label={activeId ? PANEL_TITLES[activeId] : 'Studio details'}
      className={`fixed inset-0 z-20 flex justify-end transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/25 backdrop-blur-[2px]"
      />

      <aside
        className={`relative z-10 w-full max-w-lg h-full bg-white/95 backdrop-blur-md text-black border-l border-black/10 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-black/10 shrink-0">
          <h2 className="font-heading text-[22px] tracking-tight text-black">
            {activeId ? PANEL_TITLES[activeId] : ''}
          </h2>
          <button
            type="button"
            onClick={onClose}
            tabIndex={isOpen ? 0 : -1}
            aria-label="Close panel"
            className="w-10 h-10 -mr-2 inline-flex items-center justify-center text-black hover:opacity-60 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M3 3L13 13M13 3L3 13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-8">
          {activeId === 'labs' && (
            <div className="space-y-8">
              <p className="text-[17px] leading-[1.5] text-black/80">
                Self-initiated tools, interface studies, and quiet software built between
                client commissions.
              </p>
              <div className="divide-y divide-black/10 border-t border-b border-black/10">
                {LAB_PROJECTS.map((project) => (
                  <div key={project.title} className="py-5 space-y-2">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-heading text-[19px] text-black">
                        {project.title}
                      </h3>
                      <span className="text-[14px] text-black/55 tabular-nums shrink-0">
                        {project.year}
                      </span>
                    </div>
                    <p className="text-[15px] leading-[1.55] text-black/75">
                      {project.summary}
                    </p>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onNavigate('pitch', 'Lab collaboration')}
                className="text-[15px] text-black underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer"
              >
                Propose a joint experiment
              </button>
            </div>
          )}

          {activeId === 'studio' && (
            <div className="space-y-8">
              <p className="text-[17px] leading-[1.5] text-black/80">
                Mainframe is a small, senior creative agency. We take on a handful of
                focused engagements each quarter across brand systems, web platforms, and
                interactive software.
              </p>
              <div className="divide-y divide-black/10 border-t border-b border-black/10">
                {STUDIO_STEPS.map((step) => (
                  <div key={step.index} className="py-5 space-y-2">
                    <h3 className="font-heading text-[18px] text-black">
                      <span className="tabular-nums mr-2 text-black/50">{step.index}</span>
                      {step.title}
                    </h3>
                    <p className="text-[15px] leading-[1.55] text-black/75">{step.body}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onNavigate('pitch')}
                  className="text-[15px] text-black underline underline-offset-4 hover:opacity-60 transition-opacity cursor-pointer"
                >
                  Start a project conversation
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('openings')}
                  className="text-[15px] text-black/70 hover:text-black transition-colors cursor-pointer"
                >
                  View open roles
                </button>
              </div>
            </div>
          )}

          {activeId === 'openings' && (
            <div className="space-y-8">
              <p className="text-[17px] leading-[1.5] text-black/80">
                We hire people who care equally about craft and clarity. No recruiter
                mazes—your note goes straight to the partners.
              </p>
              <div className="divide-y divide-black/10 border-t border-b border-black/10">
                {OPENINGS.map((opening) => (
                  <button
                    key={opening.role}
                    type="button"
                    onClick={() => onNavigate('hello', `Application: ${opening.role}`)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                  >
                    <div className="space-y-1">
                      <div className="font-heading text-[18px] text-black group-hover:opacity-65 transition-opacity">
                        {opening.role}
                      </div>
                      <div className="text-[14px] text-black/60">{opening.meta}</div>
                    </div>
                    <span className="text-[14px] text-black underline underline-offset-2 shrink-0 group-hover:opacity-65 transition-opacity">
                      Apply
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-[14px] leading-[1.5] text-black/65">
                Don&apos;t see your role?{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('hello', 'General application')}
                  className="text-black underline underline-offset-2 hover:opacity-60 transition-opacity cursor-pointer"
                >
                  Send your portfolio anyway.
                </button>
              </p>
            </div>
          )}

          {activeId === 'shop' && (
            <div className="space-y-8">
              <p className="text-[17px] leading-[1.5] text-black/80">
                Small-run printed matter and everyday studio objects, produced in limited
                editions.
              </p>
              <div className="divide-y divide-black/10 border-t border-b border-black/10">
                {SHOP_ITEMS.map((item) => (
                  <div
                    key={item.name}
                    className="py-5 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <h3 className="font-heading text-[18px] text-black">{item.name}</h3>
                      <p className="text-[14px] text-black/60">{item.detail}</p>
                    </div>
                    <div className="text-right shrink-0 space-y-1">
                      <div className="text-[16px] text-black tabular-nums">
                        {item.price}
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('hello', `Order inquiry: ${item.name}`)}
                        className="text-[13px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity cursor-pointer"
                      >
                        Inquire
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {isFormPanel && (
            <div className="space-y-6">
              {submitted ? (
                <div className="py-6 space-y-5">
                  <p className="text-[22px] leading-[1.35] text-black">
                    Note received. We&apos;ll reply to{' '}
                    <span className="underline underline-offset-2">{email.trim()}</span>{' '}
                    within one business day.
                  </p>
                  <p className="text-[15px] leading-[1.5] text-black/65">
                    For anything urgent, write directly to {CONTACT_EMAIL}.
                  </p>
                  <div className="pt-2 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-full bg-black text-white text-[14px] hover:opacity-80 transition-opacity cursor-pointer"
                    >
                      Back to page
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setMessage('');
                      }}
                      className="text-[14px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity cursor-pointer"
                    >
                      Send another note
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-[16px] leading-[1.5] text-black/75">
                    {activeId === 'pitch'
                      ? 'Tell us what you are building, rough timing, and what success looks like. Two paragraphs is plenty.'
                      : 'Drop a quick line and the right person on our team will respond directly.'}
                  </p>

                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="mf-name"
                        className="block text-[14px] text-black/75"
                      >
                        Name
                      </label>
                      <input
                        id="mf-name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder="Alex Rivera"
                        autoComplete="name"
                        className="w-full px-3.5 py-2.5 text-[15px] text-black bg-transparent border border-black/20 focus:border-black focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="mf-email"
                        className="block text-[14px] text-black/75"
                      >
                        Email
                      </label>
                      <input
                        id="mf-email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="alex@company.com"
                        autoComplete="email"
                        className="w-full px-3.5 py-2.5 text-[15px] text-black bg-transparent border border-black/20 focus:border-black focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="mf-message"
                        className="block text-[14px] text-black/75"
                      >
                        {activeId === 'pitch' ? 'The idea' : 'Message'}
                      </label>
                      <textarea
                        id="mf-message"
                        rows={5}
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder={
                          activeId === 'pitch'
                            ? 'A brief overview, timeline, and links if you have them.'
                            : 'Say hello...'
                        }
                        className="w-full px-3.5 py-2.5 text-[15px] text-black bg-transparent border border-black/20 focus:border-black focus:outline-none transition-colors resize-y"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-[14px] text-red-700">
                        {error}
                      </p>
                    )}

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="px-6 py-2.5 rounded-full bg-black text-white text-[14px] hover:opacity-80 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                      >
                        {activeId === 'pitch' ? 'Send pitch' : 'Send note'}
                      </button>

                      <button
                        type="button"
                        onClick={onCopyEmail}
                        className="text-[14px] text-black/70 hover:text-black transition-colors cursor-pointer"
                      >
                        {emailCopied ? 'Copied hello@mainframe.co' : `Or copy ${CONTACT_EMAIL}`}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
