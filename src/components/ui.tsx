import { useRef, type ReactNode, type RefObject } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Shared building blocks. The home page is drawn as one process line, in the
 * style of a process-flow diagram: each section is a numbered stage with an
 * instrument bubble on a single flowline that fills as the visitor scrolls.
 */

/** Page-width container used by every section. */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`max-w-6xl mx-auto px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Plain vertical rhythm for pages outside the process line (project detail etc.). */
export function SectionBody({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`py-20 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </div>
  );
}

// The flowline sits on the container's content edge; stage content is indented past it.
const LINE_X = 'left-5 sm:left-8';
const INDENT = 'pl-12 sm:pl-20';
const BUBBLE_X = '-left-12 sm:-left-20';

/** The flowline: a dim track and a fill that follows the reader down the page. */
function Flowline({ target }: { target: RefObject<HTMLElement> }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  // Measured live on every scroll rather than cached, because lazy sections,
  // web fonts and route changes all move stages after first render.
  const progress = useTransform(scrollY, () => {
    const el = target.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // The fill tracks a point 60% down the screen, which slides to the bottom
    // over the last screenful so the line can finish when the page ends.
    const toBottom = document.documentElement.scrollHeight - (window.scrollY + vh);
    const ease = Math.min(1, Math.max(0, 1 - toBottom / vh));
    const p = (vh * (0.6 + 0.4 * ease) - rect.top) / rect.height;
    return Math.min(1, Math.max(0, p));
  });
  const top = useTransform(progress, (v) => `${v * 100}%`);
  const packetOpacity = useTransform(progress, (v) => (v > 0 && v < 1 ? 1 : 0));

  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 ${LINE_X} w-[2px] -translate-x-1/2`}>
      <div className="absolute inset-0 bg-ink/15" />
      <motion.div className="absolute inset-0 origin-top bg-process" style={{ scaleY: progress }} />
      {!reduce && (
        <motion.span
          className="absolute left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-process"
          style={{ top, opacity: packetOpacity }}
        />
      )}
    </div>
  );
}

/**
 * One continuous process line behind all stages: a source marker at the top,
 * the flowline, and an end marker at the bottom. Stages only draw their bubbles.
 */
export function ProcessLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div ref={ref} className="relative">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Container className="relative h-full">
          <Flowline target={ref} />
          <span className={`absolute ${LINE_X} top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-ink bg-panel`} />
          <span className={`absolute ${LINE_X} bottom-0 h-3 w-3 -translate-x-1/2 translate-y-1/2 bg-ink`} />
        </Container>
      </div>
      {children}
    </div>
  );
}

/** A numbered stage on the process line: instrument bubble, step name, title. */
export function Stage({
  index,
  name,
  log,
  title,
  description,
  children,
  aside,
}: {
  /** Two-digit step number shown in the bubble, e.g. "01". */
  index: string;
  /** Process step, e.g. "Ingest". */
  name: string;
  /** What this stage holds, as a short factual count. */
  log?: string;
  title: string;
  description?: ReactNode;
  children: ReactNode;
  /** Optional element at the right of the header (e.g. a link). */
  aside?: ReactNode;
}) {
  return (
    <div className="relative">
      <Container className="relative">
        <div className={`py-20 sm:py-28 ${INDENT}`}>
          <header className="relative mb-12 sm:mb-14">
            {/* Instrument bubble on the line */}
            <span
              aria-hidden="true"
              className={`absolute ${BUBBLE_X} -top-1 grid h-9 w-9 -translate-x-1/2 place-items-center rounded-full border-2 border-ink bg-plate font-condensed text-[13px] font-semibold text-ink`}
            >
              {index}
            </span>

            <p className="font-condensed text-[15px] text-steel">
              <span className="font-semibold text-ink">{name}</span>
              {log && <span className="ml-3">{log}</span>}
            </p>

            <div className="mt-3 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
              <div className="max-w-2xl">
                <h2 className="font-expanded text-[2.5rem] font-extrabold leading-[0.95] tracking-[-0.02em] text-ink sm:text-[3.75rem]">
                  {title}
                </h2>
                {description && <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-steel">{description}</p>}
              </div>
              {aside}
            </div>
          </header>
          {children}
        </div>
      </Container>
    </div>
  );
}

/**
 * Wrapper kept for layout. Sections no longer fade in one by one: the page
 * has a single motion moment (the hero extraction) plus the scroll flowline.
 */
export function Reveal({ children, className = '' }: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return <div className={className}>{children}</div>;
}

/** Flat tag for technologies and skills. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-sm border border-ink/15 bg-plate px-1.5 py-0.5 font-condensed text-[13px] text-steel">
      {children}
    </span>
  );
}

/** Raised faceplate surface. */
export const cardClass = 'rounded-[3px] border border-ink/15 bg-plate';

/** Primary and secondary button styles. */
export const buttonPrimary =
  'inline-flex items-center gap-2 rounded-[3px] bg-process px-5 py-2.5 text-[15px] font-semibold text-panel transition-colors hover:bg-process-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-process focus-visible:ring-offset-2 focus-visible:ring-offset-panel';
export const buttonSecondary =
  'inline-flex items-center gap-2 rounded-[3px] border border-ink/30 px-5 py-2.5 text-[15px] font-semibold text-ink transition-colors hover:border-ink hover:bg-plate focus:outline-none focus-visible:ring-2 focus-visible:ring-process';
