import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const PADDING_MAP = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export const Card: React.FC<CardProps> = ({ children, className = '', padding = 'md' }) => {
  return (
    <div
      className={`rounded-3xl bg-white shadow-[0_10px_30px_rgba(31,41,55,0.08),inset_0_-4px_0_rgba(31,41,55,0.06)] ${PADDING_MAP[padding]} ${className}`}
    >
      {children}
    </div>
  );
};
