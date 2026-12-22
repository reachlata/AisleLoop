import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  animate,
} from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

export const BOOKING_URL = 'https://cal.com/lata-patel-2fcth9/20-mins-intro-call';

interface BookingButtonProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BookingButton({
  label = 'Book a free audit call',
  size = 'lg',
  className = '',
}: BookingButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const sizeClasses =
    size === 'sm'
      ? 'px-4 py-2 text-sm'
      : size === 'md'
        ? 'px-6 py-3.5 text-base'
        : 'px-7 py-4 text-base sm:text-lg';

  return (
    <motion.a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#C8F26B] text-[#0F2A22] font-semibold tracking-tight shadow-sm hover:bg-[#d4f785] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8F26B] transition-colors whitespace-nowrap shrink-0 min-h-[44px] ${sizeClasses} ${className}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
    </motion.a>
  );
}

interface WordRevealHeadlineProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export function WordRevealHeadline({
  text,
  as = 'h2',
  className = '',
}: WordRevealHeadlineProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');
  const Tag = as;

  if (prefersReducedMotion) {
    return <Tag className={`text-balance ${className}`}>{text}</Tag>;
  }

  return (
    <Tag className={`text-balance ${className}`}>
      {words.map((word, idx) => (
        <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em] last:mr-0">
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: '100%' }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{
              duration: 0.48,
              delay: Math.min(idx * 0.045, 0.45),
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

interface RevealPhotoProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  badge?: React.ReactNode;
  badgePosition?: 'bottom-left' | 'bottom-right';
}

export function RevealPhoto({
  src,
  alt,
  width,
  height,
  badge,
  badgePosition = 'bottom-left',
}: RevealPhotoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], prefersReducedMotion ? [0, 0] : [18, -18]);

  return (
    <div ref={containerRef} className="relative">
      <div className="relative overflow-hidden rounded-[24px] bg-[#163B30] aspect-[3/2] shadow-sm">
        {!imgError ? (
          <motion.div
            style={{ y }}
            className="w-full h-full will-change-transform"
          >
            <img
              src={src}
              alt={alt}
              width={width}
              height={height}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover scale-[1.06]"
              loading="lazy"
            />
          </motion.div>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#0F2A22] to-[#163B30] p-6 text-center text-[#F4F2EC]/80 text-sm">
            {alt}
          </div>
        )}

        {/* Soft wipe curtain using transform + opacity only */}
        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 1 }}
            whileInView={{ scaleX: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 bg-[#0F2A22] pointer-events-none origin-right"
          />
        )}
      </div>

      {badge && (
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={`mt-3 sm:mt-0 sm:absolute sm:bottom-4 ${
            badgePosition === 'bottom-left' ? 'sm:left-4' : 'sm:right-4'
          } max-w-[290px] z-10`}
        >
          {badge}
        </motion.div>
      )}
    </div>
  );
}

interface AnimatedNumberProps {
  value: number;
  prefix?: string;
  suffix?: string;
}

export function AnimatedNumber({ value, prefix = '', suffix = '' }: AnimatedNumberProps) {
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);
  const prevValueRef = useRef(value);

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayValue(value);
      prevValueRef.current = value;
      return;
    }

    const controls = animate(prevValueRef.current, value, {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayValue(Math.round(latest));
      },
    });

    prevValueRef.current = value;
    return () => controls.stop();
  }, [value, prefersReducedMotion]);

  return (
    <span className="tabular-nums">
      {prefix}
      {displayValue.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}
