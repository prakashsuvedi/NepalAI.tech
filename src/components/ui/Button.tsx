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
        'bg-[#0E63E5] hover:bg-[#0B52C0] text-white dark:bg-[#257AF5] dark:hover:bg-[#3B8BF7] dark:text-white shadow-soft focus-visible:ring-2 focus-visible:ring-[#0E63E5]/60',
      secondary:
        'bg-white hover:bg-[#EEF5FE] text-[#0A254E] dark:bg-white/[0.06] dark:hover:bg-white/[0.11] dark:text-white border border-[#0B3B82]/14 dark:border-blue-300/18 shadow-soft focus-visible:ring-2 focus-visible:ring-[#0E63E5]/40',
      outline:
        'border border-[#0B3B82]/18 hover:border-[#0E63E5]/45 hover:bg-[#0E63E5]/[0.05] text-[#0A254E] dark:border-blue-300/20 dark:hover:border-blue-400/50 dark:hover:bg-blue-500/10 dark:text-white focus-visible:ring-2 focus-visible:ring-[#0E63E5]/40',
      ghost:
        'text-[#1E3A5F] hover:text-[#0A254E] hover:bg-[#0E63E5]/[0.06] dark:text-slate-300 dark:hover:text-white dark:hover:bg-white/[0.07] focus-visible:ring-2 focus-visible:ring-[#0E63E5]/40',
      gold:
        'bg-amber-500 hover:bg-amber-600 text-white dark:bg-amber-500 dark:hover:bg-amber-400 dark:text-slate-950 font-semibold shadow-soft focus-visible:ring-2 focus-visible:ring-amber-500/40',
      destructive:
        'bg-rose-700 hover:bg-rose-600 text-white font-semibold shadow-soft focus-visible:ring-2 focus-visible:ring-rose-500/40',
    }[variant];

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`inline-flex items-center justify-center transition-all duration-200 ease-out active:scale-[0.985] select-none cursor-pointer focus:outline-hidden disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none ${sizeClasses} ${variantClasses} ${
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
