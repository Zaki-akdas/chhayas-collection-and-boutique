'use client';

import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';
import { useRef, useState, type ReactNode } from 'react';

/**
 * Editorial button with:
 *  - arrow slide on hover
 *  - underline sweep for the ghost variant
 *  - magnetic pull on desktop pointers only (disabled on touch + reduced motion)
 */
type Props = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'solid' | 'outline' | 'outlineLight' | 'light' | 'ghost' | 'ghostLight';
  className?: string;
  arrow?: boolean;
  external?: boolean;
  ariaLabel?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
};

const base =
  'group relative inline-flex items-center gap-3 overflow-hidden px-7 py-4 text-[10px] font-semibold uppercase tracking-editorial transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum disabled:opacity-50';

const variants: Record<NonNullable<Props['variant']>, string> = {
  solid: 'bg-plum text-ivory hover:text-plum',
  outline: 'border border-plum/35 text-plum hover:text-ivory',
  /** Outline tuned for dark sections — ivory line & type. */
  outlineLight: 'border border-ivory/40 text-ivory hover:text-plum-900',
  light: 'bg-ivory text-plum hover:text-ivory',
  ghost: 'text-plum',
  /** Borderless ghost for dark sections. */
  ghostLight: 'text-ivory hover:text-champagne',
};

export function MagneticButton({
  children,
  href,
  onClick,
  variant = 'solid',
  className = '',
  arrow = true,
  external = false,
  ariaLabel,
  type = 'button',
  disabled,
}: Props) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 190, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 190, damping: 18, mass: 0.4 });
  const [hover, setHover] = useState(false);

  const handleMove = (e: React.MouseEvent) => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 16);
    y.set(((e.clientY - r.top) / r.height - 0.5) * 12);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
    setHover(false);
  };

  const inner = (
    <>
      {/* fill sweep */}
      <motion.span
        aria-hidden
        className="absolute inset-0 -z-0 origin-bottom"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: hover && !reduce ? 1 : 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background:
            variant === 'light' || variant === 'outline'
              ? '#3A1F31'
              : variant === 'outlineLight'
                ? '#F7F1E8'
                : variant === 'solid'
                  ? '#EBDFC8'
                  : 'transparent',
        }}
      />
      <span className="relative z-10">{children}</span>
      {arrow && (
        <motion.span
          aria-hidden
          className="relative z-10 inline-block"
          animate={{ x: hover && !reduce ? 5 : 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <ArrowIcon />
        </motion.span>
      )}
    </>
  );

  const shared = {
    ref: ref as never,
    onMouseMove: handleMove,
    onMouseEnter: () => setHover(true),
    onMouseLeave: reset,
    onFocus: () => setHover(true),
    onBlur: reset,
    'aria-label': ariaLabel,
    className: `${base} ${variants[variant]} ${className}`,
    style: { x: sx, y: sy },
  };

  if (href) {
    return (
      <motion.a
        {...shared}
        href={href}
        onClick={onClick}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button {...shared} type={type} onClick={onClick} disabled={disabled}>
      {inner}
    </motion.button>
  );
}

export function ArrowIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 10"
      className={`h-[9px] w-[22px] ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      aria-hidden
    >
      <path d="M0 5h22M17 1l5 4-5 4" strokeLinecap="square" />
    </svg>
  );
}

/** Small WhatsApp mark used by the floating CTA and quick view. */
export function WhatsAppIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm0 18.02h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.11.82.83-3.04-.2-.31a8.16 8.16 0 0 1-1.25-4.36c0-4.54 3.7-8.23 8.24-8.23 2.2 0 4.27.86 5.82 2.42a8.17 8.17 0 0 1 2.41 5.82c0 4.54-3.69 8.2-8.26 8.2Zm4.52-6.14c-.25-.13-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.13-1.05-.39-2-1.23a7.5 7.5 0 0 1-1.38-1.72c-.15-.25-.02-.38.11-.5.11-.11.25-.29.37-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.74 2.66 4.22 3.73.59.25 1.05.4 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  );
}
