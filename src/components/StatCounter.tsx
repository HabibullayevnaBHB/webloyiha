import React, { useEffect, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';
interface StatCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}
export function StatCounter({
  value,
  duration = 2,
  prefix = '',
  suffix = ''
}: StatCounterProps) {
  const [hasInView, setHasInView] = useState(false);
  const springValue = useSpring(0, {
    duration: duration * 1000,
    bounce: 0
  });
  const displayValue = useTransform(springValue, (current) =>
  Math.round(current)
  );
  useEffect(() => {
    if (hasInView) {
      springValue.set(value);
    }
  }, [hasInView, value, springValue]);
  return (
    <motion.span
      onViewportEnter={() => setHasInView(true)}
      viewport={{
        once: true
      }}
      className="inline-flex items-center">
      
      {prefix}
      <motion.span>{displayValue}</motion.span>
      {suffix}
    </motion.span>);

}