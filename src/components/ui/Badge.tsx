import React from 'react';

export type BadgeTone = 'slate' | 'emerald' | 'rose' | 'blue' | 'amber' | 'purple';

const TONE_CLASSES: Record<BadgeTone, string> = {
  slate: 'bg-slate-100 text-[#1F2937]',
  emerald: 'bg-[#4ECDC4]/35 text-[#0F766E]',
  rose: 'bg-[#FF6B6B]/25 text-[#C81E1E]',
  blue: 'bg-[#87CEEB]/45 text-[#1F2937]',
  amber: 'bg-[#FFE66D]/70 text-[#1F2937]',
  purple: 'bg-[#FF9ECD]/40 text-[#831843]',
};

interface BadgeProps {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ tone = 'slate', children, className = '' }) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-[0.05em] uppercase shadow-[inset_0_-2px_0_rgba(31,41,55,0.08)] ${TONE_CLASSES[tone]} ${className}`}
    >
      {children}
    </span>
  );
};
