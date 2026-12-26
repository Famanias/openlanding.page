'use client';

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'motion/react';
import { formatWholeDollars } from '../../lib/latahLogic';

export const EDITORIAL_EASE = [0.19, 1, 0.22, 1] as const;
export const EDITORIAL_EASE_EXIT = [0.4, 0, 1, 1] as const;

export const SPRING_DRAWER = {
  type: 'spring' as const,
  stiffness: 270,
  damping: 32,
  mass: 0.95,
};

export const SPRING_MODAL = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 30,
  mass: 0.9,
};

export const SPRING_PILL = {
  type: 'spring' as const,
  stiffness: 390,
  damping: 34,
  mass: 0.78,
};

export const SPRING_TACTILE = {
  type: 'spring' as const,
  stiffness: 440,
  damping: 28,
  mass: 0.65,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.08,
} as const;

export const EDITORIAL_STAGGER_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.06,
    },
  },
};

export const EDITORIAL_ITEM_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.78,
      ease: EDITORIAL_EASE,
    },
  },
};

export const EDITORIAL_ROW_VARIANTS: Variants = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: EDITORIAL_EASE,
    },
  },
};

interface MaskedHeadlineProps {
  as?: 'h1' | 'h2' | 'h3';
  lines: string[];
  className?: string;
  delay?: number;
  immediate?: boolean;
}

export function MaskedHeadline({
  as = 'h2',
  lines,
  className,
  delay = 0,
  immediate = false,
}: MaskedHeadlineProps) {
  const reducedMotion = useReducedMotion();
  const Tag = as;

  if (reducedMotion) {
    return (
      <Tag className={className}>
        {lines.map((line, index) => (
          <span key={`${line}-${index}`} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} className="motion-line-mask">
          <motion.span
            className="motion-line-inner"
            initial={{ y: '108%', opacity: 0.001 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : { whileInView: { y: '0%', opacity: 1 }, viewport: VIEWPORT_ONCE })}
            transition={{
              duration: 0.88,
              delay: delay + index * 0.11,
              ease: EDITORIAL_EASE,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface HairlineRuleProps {
  tone?: 'light' | 'dark';
  thickness?: 1 | 2;
  delay?: number;
  className?: string;
}

export function HairlineRule({
  tone = 'light',
  thickness = 2,
  delay = 0,
  className = '',
}: HairlineRuleProps) {
  const reducedMotion = useReducedMotion();
  const toneClass = tone === 'dark' ? 'motion-hairline-dark' : 'motion-hairline-light';
  const weightClass = thickness === 1 ? 'motion-hairline-thin' : 'motion-hairline-bold';

  return (
    <motion.div
      aria-hidden="true"
      className={`motion-hairline-rule ${toneClass} ${weightClass} ${className}`.trim()}
      initial={reducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: reducedMotion ? 0 : 0.95,
        delay,
        ease: EDITORIAL_EASE,
      }}
    />
  );
}

interface EditorialRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
}

export function EditorialReveal({
  children,
  className,
  delay = 0,
  y = 22,
  immediate = false,
}: EditorialRevealProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : { whileInView: { opacity: 1, y: 0 }, viewport: VIEWPORT_ONCE })}
      transition={{
        duration: 0.82,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxMediaFrameProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  parallaxDistance?: number;
  veilSurface?: 'paper' | 'paper-2';
}

export function ParallaxMediaFrame({
  children,
  className = '',
  delay = 0,
  parallaxDistance = 16,
  veilSurface = 'paper-2',
}: ParallaxMediaFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    reducedMotion ? [0, 0] : [-parallaxDistance, parallaxDistance],
  );

  const veilClass =
    veilSurface === 'paper'
      ? 'motion-curtain-veil motion-curtain-paper'
      : 'motion-curtain-veil motion-curtain-paper-2';

  return (
    <div
      ref={containerRef}
      className={`motion-parallax-frame ${className}`.trim()}
    >
      <motion.div
        className="motion-parallax-inner"
        style={reducedMotion ? undefined : { y: parallaxY }}
        initial={false}
        animate={
          reducedMotion
            ? { scale: 1 }
            : { scale: isInView ? 1.03 : 1.1 }
        }
        transition={{
          duration: reducedMotion ? 0 : 1.05,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>

      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          className={veilClass}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: isInView ? 0 : 1 }}
          transition={{
            duration: 0.9,
            delay,
            ease: EDITORIAL_EASE,
          }}
        />
      )}
    </div>
  );
}

interface CurtainRevealFrameProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  veilSurface?: 'paper' | 'paper-2';
}

export function CurtainRevealFrame({
  children,
  className = '',
  delay = 0,
  veilSurface = 'paper-2',
}: CurtainRevealFrameProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, amount: 0.05 });

  const veilClass =
    veilSurface === 'paper'
      ? 'motion-curtain-veil motion-curtain-paper'
      : 'motion-curtain-veil motion-curtain-paper-2';

  return (
    <div ref={containerRef} className={`motion-curtain-shell ${className}`.trim()}>
      {children}
      {!reducedMotion && (
        <motion.div
          aria-hidden="true"
          className={veilClass}
          initial={{ scaleY: 1 }}
          animate={{ scaleY: isInView ? 0 : 1 }}
          transition={{
            duration: 0.9,
            delay,
            ease: EDITORIAL_EASE,
          }}
        />
      )}
    </div>
  );
}

interface AnimatedDollarsProps {
  amount: number;
  className?: string;
}

export function AnimatedDollars({ amount, className = '' }: AnimatedDollarsProps) {
  const reducedMotion = useReducedMotion();
  const [displayAmount, setDisplayAmount] = useState<number>(amount);
  const springValue = useSpring(amount, {
    stiffness: 210,
    damping: 26,
    mass: 0.75,
  });

  useEffect(() => {
    if (reducedMotion) {
      springValue.jump(amount);
      return;
    }
    springValue.set(amount);
  }, [amount, reducedMotion, springValue]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      const rounded = Math.round(latest);
      setDisplayAmount((prev) => (prev === rounded ? prev : rounded));
    });
    return unsubscribe;
  }, [springValue]);

  const renderedAmount = reducedMotion ? amount : displayAmount;

  return (
    <span className={`tabular ${className}`.trim()}>
      {formatWholeDollars(renderedAmount)}
    </span>
  );
}

interface AnimatedInlineValueProps {
  valueKey: string | number;
  children: ReactNode;
  className?: string;
}

export function AnimatedInlineValue({
  valueKey,
  children,
  className = '',
}: AnimatedInlineValueProps) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return <span className={className}>{children}</span>;
  }

  return (
    <span className={`motion-inline-mask ${className}`.trim()}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={valueKey}
          className="motion-inline-value"
          initial={{ y: 9, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -9, opacity: 0 }}
          transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
