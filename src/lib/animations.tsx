/* ══════════════════════════════════════════════════════════════
   Framer Motion — Animation Utilities
   Replaces GSAP scroll/magnetic/text animations
   ══════════════════════════════════════════════════════════════ */

'use client';

import React, { ReactNode, useEffect, useState } from 'react';
import {
  motion,
  useInView,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  type Transition,
} from 'framer-motion';
import { useRef } from 'react';

/* ── Default Transitions ──────────────────────────────── */

export const easeOutExpo: Transition = {
  duration: 0.8,
  ease: [0.16, 1, 0.3, 1],
};

export const easeOutQuart: Transition = {
  duration: 0.6,
  ease: [0.25, 1, 0.5, 1],
};

export const springConfig = {
  type: 'spring' as const,
  stiffness: 100,
  damping: 20,
  mass: 1,
};

/* ══════════════════════════════════════════════════════════════
   TextReveal — Fade-up text animation
   ══════════════════════════════════════════════════════════════ */

interface TextRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  once?: boolean;
}

export function TextReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.8,
  y = 40,
  once = true,
}: TextRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════
   Counter — Number animation
   ══════════════════════════════════════════════════════════════ */

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function Counter({
  value,
  prefix = '',
  suffix = '',
  duration = 2,
  className = '',
}: CounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const steps = 60;
    const stepTime = (duration * 1000) / steps;
    const increment = value / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {displayValue.toLocaleString()}
      {suffix}
    </span>
  );
}

/* ══════════════════════════════════════════════════════════════
   TextRevealLine — Character-level reveal
   ══════════════════════════════════════════════════════════════ */

interface TextRevealLineProps {
  text?: string;
  children?: React.ReactNode;
  className?: string;
  delay?: number;
  staggerChildren?: number;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
}

export function TextRevealLine({
  text,
  children,
  className = '',
  delay = 0,
  staggerChildren = 0.04,
  tag = 'p',
}: TextRevealLineProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const Tag = motion[tag];

  if (text) {
    const words = text.split(' ');

    return (
      <Tag
        ref={ref}
        className={className}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {words.map((word, i) => (
          <span key={i} className="inline-block mr-[0.25em]">
            {word.split('').map((char, j) => (
              <motion.span
                key={j}
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      delay: delay + (i * words.length + j) * staggerChildren,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </Tag>
    );
  }

  const childArray = React.Children.toArray(children);
  const isStringOnly = childArray.length === 1 && typeof childArray[0] === 'string';

  if (isStringOnly) {
    const words = (childArray[0] as string).split(' ');
    return (
      <Tag
        ref={ref}
        className={className}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {words.map((word, i) => (
          <span key={i} className="inline-block mr-[0.25em]">
            {word.split('').map((char, j) => (
              <motion.span
                key={j}
                className="inline-block"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.5,
                      delay: delay + (i * words.length + j) * staggerChildren,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Tag>
  );
}

/* ══════════════════════════════════════════════════════════════
   ScrollReveal — Scroll-triggered fade-in
   ══════════════════════════════════════════════════════════════ */

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  y?: number;
  scale?: number;
  once?: boolean;
  direction?: 'up' | 'down' | 'left' | 'right';
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.8,
  y = 50,
  scale = 1,
  once = true,
  direction = 'up',
}: ScrollRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '-100px' });

  const directionMap = {
    up: { x: 0, y },
    down: { x: 0, y: -y },
    left: { x: y, y: 0 },
    right: { x: -y, y: 0 },
  };

  const { x, y: yOffset } = directionMap[direction];

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, x, y: yOffset, scale: 1 - (1 - scale) }}
      animate={
        isInView
          ? { opacity: 1, x: 0, y: 0, scale: 1 }
          : { opacity: 0, x, y: yOffset, scale: 1 - (1 - scale) }
      }
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════
   Parallax — Scroll-linked parallax
   ══════════════════════════════════════════════════════════════ */

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  speed?: number;
  offset?: [string, string];
}

export function Parallax({
  children,
  className = '',
  speed = 0.3,
  offset = ['start end', 'end start'],
}: ParallaxProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as any,
  });

  const y = useTransform(scrollYProgress, [0, 1], [speed * 100, -speed * 100]);
  const smoothY = useSpring(y, { stiffness: 50, damping: 20 });

  return (
    <motion.div ref={ref} style={{ y: smoothY }} className={className}>
      {children}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════
   StaggerReveal — Staggered children reveal
   ══════════════════════════════════════════════════════════════ */

interface StaggerRevealProps {
  children: ReactNode;
  className?: string;
  staggerChildren?: number;
  delay?: number;
}

export function StaggerReveal({
  children,
  className = '',
  staggerChildren = 0.1,
  delay = 0,
}: StaggerRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren,
            delayChildren: delay,
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════
   StaggerItem — Child of StaggerReveal
   ══════════════════════════════════════════════════════════════ */

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  y?: number;
}

export function StaggerItem({
  children,
  className = '',
  y = 30,
}: StaggerItemProps) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            ease: [0.16, 1, 0.3, 1],
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════
   FadeIn — Simple opacity fade
   ══════════════════════════════════════════════════════════════ */

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
}

export function FadeIn({
  children,
  className = '',
  delay = 0,
  duration = 0.8,
  once = true,
}: FadeInProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}
