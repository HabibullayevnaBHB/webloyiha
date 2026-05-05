import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
interface RippleButtonProps extends
  React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}
export function RippleButton({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  onClick,
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<
    {
      x: number;
      y: number;
      id: number;
    }[]>(
    []);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const button = buttonRef.current;
    if (button) {
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setRipples((prev) => [
      ...prev,
      {
        x,
        y,
        id: Date.now()
      }]
      );
    }
    if (onClick) onClick(e);
  };
  const variants = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-muted text-foreground hover:bg-muted/80',
    outline:
    'border border-border bg-transparent hover:bg-muted text-foreground',
    ghost: 'bg-transparent hover:bg-muted text-foreground'
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg'
  };
  return (
    <button
      ref={buttonRef}
      onClick={handleClick}
      className={`relative overflow-hidden rounded-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}>
      
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      <AnimatePresence>
        {ripples.map((ripple) =>
        <motion.span
          key={ripple.id}
          initial={{
            top: ripple.y,
            left: ripple.x,
            scale: 0,
            opacity: 0.5
          }}
          animate={{
            scale: 4,
            opacity: 0
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.6,
            ease: 'easeOut'
          }}
          onAnimationComplete={() => {
            setRipples((prev) => prev.filter((r) => r.id !== ripple.id));
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-current pointer-events-none"
          style={{
            width: '100px',
            height: '100px'
          }} />

        )}
      </AnimatePresence>
    </button>);

}