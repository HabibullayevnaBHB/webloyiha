import React from 'react';
import { motion } from 'framer-motion';
interface AnimatedCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  delay?: number;
}
export function AnimatedCard({
  children,
  className = '',
  onClick,
  delay = 0
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20
      }}
      animate={{
        opacity: 1,
        y: 0
      }}
      transition={{
        duration: 0.4,
        delay,
        ease: 'easeOut'
      }}
      whileHover={{
        y: -4,
        transition: {
          duration: 0.2
        }
      }}
      whileTap={{
        scale: 0.98
      }}
      onClick={onClick}
      className={`bg-card text-card-foreground rounded-2xl border border-border shadow-sm overflow-hidden ${onClick ? 'cursor-pointer' : ''} ${className}`}>
      
      {children}
    </motion.div>);

}