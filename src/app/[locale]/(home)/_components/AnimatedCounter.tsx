'use client';

import { useEffect, useState } from 'react';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

type AnimatedCounterProps = {
  value: string;
  className?: string;
};

export function AnimatedCounter({ value, className = '' }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  // Extract number from value (handles cases like "24 kg CO₂e", "62.5%", etc.)
  const extractNumber = (str: string): number => {
    const match = str.match(/[\d.]+/);
    return match ? parseFloat(match[0]) : 0;
  };

  const targetNumber = extractNumber(value);

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const increment = targetNumber / steps;
    const stepDuration = duration / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= targetNumber) {
        setDisplayValue(targetNumber);
        clearInterval(timer);
      } else {
        setDisplayValue(current);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [isInView, targetNumber]);

  // Format the number back with original suffix
  const formatValue = (num: number): string => {
    if (value.includes('%')) {
      return `${num.toFixed(1)}%`;
    }
    if (value.includes('kg')) {
      return `${Math.round(num)} kg CO₂e`;
    }
    return num.toFixed(1);
  };

  return (
    <span ref={ref} className={className}>
      {formatValue(displayValue)}
    </span>
  );
}

