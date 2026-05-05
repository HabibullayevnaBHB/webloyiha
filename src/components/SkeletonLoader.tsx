import React from 'react';
import { motion } from 'framer-motion';
interface SkeletonLoaderProps {
  className?: string;
}
export function SkeletonLoader({ className = '' }: SkeletonLoaderProps) {
  return (
    <motion.div
      initial={{
        opacity: 0.5
      }}
      animate={{
        opacity: 1
      }}
      transition={{
        repeat: Infinity,
        duration: 1,
        repeatType: 'reverse'
      }}
      className={`bg-muted rounded-md ${className}`} />);


}