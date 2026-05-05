import React from 'react';
import { motion } from 'framer-motion';
interface ToggleSwitchProps {
  isOn: boolean;
  onToggle: () => void;
  label?: string;
  disabled?: boolean;
}
export function ToggleSwitch({
  isOn,
  onToggle,
  label,
  disabled = false
}: ToggleSwitchProps) {
  return (
    <div className="flex items-center gap-3">
      {label &&
      <span className="text-sm font-medium text-foreground">{label}</span>
      }
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        disabled={disabled}
        onClick={onToggle}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed ${isOn ? 'bg-primary' : 'bg-muted-foreground/30'}`}>
        
        <motion.span
          layout
          transition={{
            type: 'spring',
            stiffness: 700,
            damping: 30
          }}
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ${isOn ? 'translate-x-6' : 'translate-x-1'}`} />
        
      </button>
    </div>);

}