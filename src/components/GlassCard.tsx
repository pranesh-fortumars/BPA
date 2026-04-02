import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for combining tailwind classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'light' | 'dark' | 'accent' | 'transparent';
  hoverEffect?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ 
  children, 
  variant = 'light',
  hoverEffect = true,
  className,
  ...props
}) => {
  const baseStyles = "relative overflow-hidden rounded-2xl border backdrop-blur-md transition-all duration-300";
  
  const variants = {
    light: "bg-white/70 border-white/40 shadow-xl shadow-slate-200/50 dark:bg-slate-900/60 dark:border-slate-800/50 dark:shadow-none",
    dark: "bg-slate-900/80 border-slate-700/50 text-white shadow-2xl",
    accent: "bg-indigo-600/10 border-indigo-500/30 dark:bg-indigo-500/5",
    transparent: "bg-white/10 border-white/10"
  };

  const hoverStyles = hoverEffect ? "hover:translate-y-[-4px] hover:shadow-2xl hover:shadow-indigo-500/10 dark:hover:border-indigo-500/30" : "";

  return (
    <div 
      className={cn(baseStyles, variants[variant], hoverStyles, className)}
      {...props}
    >
      {/* Subtle noise texture */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
      
      {/* Interior content */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};
