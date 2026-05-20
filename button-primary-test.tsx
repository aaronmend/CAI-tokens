import React from 'react';
import './ButtonPrimary.css';

export interface ButtonPrimaryProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
  /** Matches Figma variant sizes */
  size?: 'sm' | 'md' | 'lg';
  /** Slot for prefix icon */
  iconLeft?: React.ReactNode;
  /** Slot for suffix icon */
  iconRight?: React.ReactNode;
  /** Explicit layout slot for standalone icon variants */
  iconOnly?: React.ReactNode;
  /** True if the action is currently processing */
  isLoading?: boolean;
}

export const ButtonPrimary: React.FC<ButtonPrimaryProps> = ({
  children,
  size = 'md',
  iconLeft,
  iconRight,
  iconOnly,
  isLoading,
  disabled,
  type = 'button',
  className = '',
  ...props
}) => {
  const isIconOnly = !!iconOnly;

  // Composes class naming structure to bind to token styles
  const classes = [
    'cai-btn-primary',
    `cai-btn-${size}`,
    isIconOnly ? 'cai-btn-icon-only' : '',
    isLoading ? 'cai-btn-loading' : '',
    className
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      aria-disabled={disabled || isLoading}
      className={classes}
      {...props}
    >
      {isLoading ? (
        <span className="cai-btn-spinner" aria-hidden="true" />
      ) : isIconOnly ? (
        <span className="cai-btn-icon-frame">{iconOnly}</span>
      ) : (
        <>
          {iconLeft && <span className="cai-btn-icon-frame" aria-hidden="true">{iconLeft}</span>}
          {children && <span className="cai-btn-text">{children}</span>}
          {iconRight && <span className="cai-btn-icon-frame" aria-hidden="true">{iconRight}</span>}
        </>
      )}
    </button>
  );
};
