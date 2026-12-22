import React from 'react';

interface LogoMarkProps {
  className?: string;
  inverted?: boolean;
}

export function LogoMark({ className = 'w-9 h-9', inverted = false }: LogoMarkProps) {
  const bgFill = inverted ? '#0F2A22' : '#163B30';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        fill={bgFill}
        stroke="#C8F26B"
        strokeOpacity={inverted ? '0' : '0.32'}
        strokeWidth="1.5"
      />
      {/* Architectural Aisle Arch (A) */}
      <path
        d="M20 46L28.2 21.8C29.5 18 34.5 18 35.8 21.8L44 46"
        stroke="#C8F26B"
        strokeWidth="5.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Knockout gap for clean ribbon overlap */}
      <path
        d="M14.5 34.5C22.5 43.2 41.5 43.2 49.5 32"
        stroke={bgFill}
        strokeWidth="9.5"
        strokeLinecap="round"
      />
      {/* Returning shopper loop ribbon */}
      <path
        d="M14.5 34.5C22.5 43.2 41.5 43.2 49.5 32"
        stroke="#F4F2EC"
        strokeWidth="4.4"
        strokeLinecap="round"
      />
      {/* Crisp forward node on the loop */}
      <circle cx="49.5" cy="31.5" r="3.6" fill="#C8F26B" />
    </svg>
  );
}

interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <LogoMark className={size === 'sm' ? 'w-8 h-8' : 'w-9 h-9'} />
      <span
        className={`font-display font-bold tracking-[-0.03em] leading-none ${
          size === 'sm' ? 'text-lg' : 'text-xl'
        }`}
      >
        <span className="text-white">Aisle</span>
        <span className="text-[#C8F26B]">Loop</span>
      </span>
    </span>
  );
}
