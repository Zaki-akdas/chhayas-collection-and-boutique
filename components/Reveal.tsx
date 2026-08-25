'use client';

import { motion, useReducedMotion, useInView } from 'framer-motion';
import { useRef, type ReactNode } from 'react';

/**
 * Section reveal — animates only when the element enters the viewport,
 * so offscreen sections cost nothing on mid-range devices.
 */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
  once = true,
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
  as?: 'div' | 'section' | 'li' | 'span';
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref, { once, amount: 0.25, margin: '0px 0px -8% 0px' });
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref as never}
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: reduce ? 0 : y }}
      transition={{ duration: reduce ? 0 : 0.9, delay: reduce ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </MotionTag>
  );
}

/**
 * Character-by-character editorial reveal. Splits on words so line breaks
 * stay natural, then staggers each character.
 */
export function SplitText({
  text,
  className,
  delay = 0,
  stagger = 0.028,
  y = '0.9em',
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  y?: string;
}) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  let charIndex = -1;

  return (
    <span className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span key={wi} className="inline-block whitespace-nowrap overflow-hidden align-bottom">
          {word.split('').map((ch) => {
            charIndex += 1;
            return (
              <motion.span
                key={charIndex}
                className="inline-block"
                aria-hidden
                initial={reduce ? false : { y, opacity: 0 }}
                animate={reduce ? { y: 0, opacity: 1 } : { y: 0, opacity: 1 }}
                transition={{
                  duration: reduce ? 0 : 0.85,
                  delay: reduce ? 0 : delay + charIndex * stagger,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {ch}
              </motion.span>
            );
          })}
          {wi < words.length - 1 && <span aria-hidden>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/** Line-mask reveal for multi-line headings — each line slides up from a mask. */
export function MaskLines({
  lines,
  className,
  lineClassName,
  delay = 0,
  stagger = 0.12,
}: {
  lines: readonly string[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <span className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className={`block ${lineClassName ?? ''}`}
            initial={reduce ? false : { y: '105%', opacity: 0 }}
            animate={reduce ? { y: 0, opacity: 1 } : { y: 0, opacity: 1 }}
            transition={{
              duration: reduce ? 0 : 1.05,
              delay: reduce ? 0 : delay + i * stagger,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
