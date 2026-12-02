import React from 'react';
import { Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      className = '',
      disabled,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: 'text-xs px-3.5 py-1.5 min-h-[36px] gap-1.5 rounded-lg font-medium whitespace-nowrap',
      md: 'text-sm px-4 py-2 min-h-[42px] gap-2 rounded-xl font-semibold whitespace-nowrap',
      lg: 'text-sm sm:text-base px-6 py-3 min-h-[46px] gap-2.5 rounded-xl font-semibold whitespace-nowrap',
    }[size];

    const variantClasses = {
      primary:
        'bg-slate-950 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 shadow-xs focus-visible:ring-2 focus-visible:ring-sky-600 dark:focus-visible:ring-sky-400',
      secondary:
        'bg-stone-100 hover:bg-stone-200/80 text-slate-950 dark:bg-white/[0.08] dark:hover:bg-white/[0.14] dark:text-white border border-stone-200 dark:border-white/15 focus-visible:ring-2 focus-visible:ring-sky-500/50',
      outline:
        'border border-stone-300 hover:border-slate-900 hover:bg-stone-100/70 text-slate-900 dark:border-white/20 dark:hover:border-white/40 dark:hover:bg-white/[0.06] dark:text-white focus-visible:ring-2 focus-visible:ring-sky-500/50',
      ghost:
        'text-slate-700 hover:text-slate-950 hover:bg-stone-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/[0.08] focus-visible:ring-2 focus-visible:ring-sky-500/40',
      gold:
        'bg-amber-600 hover:bg-amber-500 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-semibold shadow-xs focus-visible:ring-2 focus-visible:ring-amber-500/40',
      destructive:
        'bg-rose-700 hover:bg-rose-600 text-white font-semibold shadow-xs focus-visible:ring-2 focus-visible:ring-rose-500/40',
    }[variant];

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`inline-flex items-center justify-center transition-all duration-150 select-none cursor-pointer focus:outline-hidden disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none ${sizeClasses} ${variantClasses} ${
          fullWidth ? 'w-full' : ''
        } ${className}`}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="h-4 w-4 animate-spin text-current shrink-0" aria-hidden="true" />
        ) : (
          leftIcon && <span className="shrink-0">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';
