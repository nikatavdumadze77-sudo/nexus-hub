'use client';

import { cn } from '@/lib/utils';
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'purple' | 'pink' | 'blue' | 'none';
}

export function GlassCard({
  children,
  className,
  hover = true,
  glow = 'none',
}: GlassCardProps) {
  const glowMap = {
    purple: 'hover:shadow-[0_0_40px_rgba(168,85,247,0.15)] hover:border-purple-500/30',
    pink:   'hover:shadow-[0_0_40px_rgba(236,72,153,0.15)] hover:border-pink-500/30',
    blue:   'hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] hover:border-blue-500/30',
    none:   '',
  };

  return (
    <div
      className={cn(
        'rounded-2xl border border-white/[0.06]',
        'bg-white/[0.03] backdrop-blur-xl',
        'shadow-[0_8px_32px_rgba(0,0,0,0.4)]',
        hover && 'transition-all duration-300 hover:bg-white/[0.06] hover:border-white/[0.12]',
        glow !== 'none' && glowMap[glow],
        className
      )}
    >
      {children}
    </div>
  );
}
