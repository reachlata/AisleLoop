import React, { useRef } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';

interface MarqueeRowProps {
  items: string[];
  direction: 'left' | 'right';
  variant: 'primary' | 'secondary';
  isHovered: boolean;
}

function MarqueeRow({ items, direction, variant, isHovered }: MarqueeRowProps) {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);

  // Repeat items enough times for seamless infinite loop
  const repeated = [...items, ...items, ...items, ...items];

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || !trackRef.current) return;

    const halfWidth = trackRef.current.scrollWidth / 2;
    if (!halfWidth) return;

    const baseSpeed = variant === 'primary' ? 56 : 42; // px per second
    const speed = isHovered ? baseSpeed * 0.25 : baseSpeed;
    const step = (speed * delta) / 1000;

    let next = x.get() + (direction === 'left' ? -step : step);

    if (direction === 'left' && next <= -halfWidth) {
      next += halfWidth;
    } else if (direction === 'right' && next >= 0) {
      next -= halfWidth;
    }

    x.set(next);
  });

  if (prefersReducedMotion) {
    return (
      <div className="w-full overflow-hidden">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4">
          {items.map((item, idx) => (
            <React.Fragment key={`${item}-${idx}`}>
              <span
                className={
                  variant === 'primary'
                    ? 'font-display font-bold text-white text-xl sm:text-3xl tracking-tight'
                    : 'font-sans font-semibold uppercase tracking-[0.2em] text-[#F4F2EC]/60 text-xs sm:text-sm'
                }
              >
                {item}
              </span>
              {idx < items.length - 1 && (
                <span
                  aria-hidden="true"
                  className="inline-block w-2 h-2 rounded-full bg-[#C8F26B] shrink-0"
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full overflow-hidden">
      <motion.div
        ref={trackRef}
        style={{ x }}
        className="flex w-max items-center will-change-transform"
      >
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span
              className={
                variant === 'primary'
                  ? 'font-display font-bold text-white text-2xl sm:text-4xl tracking-tight whitespace-nowrap px-5 sm:px-7'
                  : 'font-sans font-semibold uppercase tracking-[0.2em] text-[#F4F2EC]/60 text-xs sm:text-base whitespace-nowrap px-5 sm:px-7'
              }
            >
              {item}
            </span>
            <span
              aria-hidden="true"
              className="inline-block w-2 h-2 rounded-full bg-[#C8F26B] shrink-0"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export function MarqueeBand() {
  const [isHovered, setIsHovered] = React.useState(false);

  const row1Items = [
    'The Google Rating Fix',
    'Your Ask Message Checked First',
    'The Review and Reminder Pack',
  ];

  const row2Items = [
    'For grocers',
    'Independent boutique food markets',
    'Neighborhood specialty shops',
    'Runs on your WhatsApp',
  ];

  return (
    <section
      aria-label="What we set up and who we serve"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="w-full max-w-full overflow-hidden bg-[#091B16] border-y border-[#163B30] py-7 sm:py-9 select-none"
    >
      <div className="flex flex-col gap-4 sm:gap-5">
        <MarqueeRow
          items={row1Items}
          direction="left"
          variant="primary"
          isHovered={isHovered}
        />
        <MarqueeRow
          items={row2Items}
          direction="right"
          variant="secondary"
          isHovered={isHovered}
        />
      </div>
    </section>
  );
}
