'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SpaceButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

/**
 * Animated space-themed button component
 * Features hover effects, multiple variants, and accessibility support
 */
export const SpaceButton: React.FC<SpaceButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  type = 'button'
}) => {
  // Base styles for all buttons
  const baseStyles = 'font-semibold rounded-full transition-all duration-300 transform focus:outline-none focus:ring-4 disabled:opacity-50 disabled:cursor-not-allowed';
  
  // Size variations
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };
  
  // Variant styles
  const variantStyles = {
    primary: 'text-white bg-gradient-to-r from-purple to-light-purple hover:from-light-purple hover:to-neon-green focus:ring-purple-300 shadow-lg shadow-purple/30 hover:shadow-xl hover:shadow-light-purple/40',
    secondary: 'text-space-deep-blue bg-cosmic-yellow hover:bg-neon-green focus:ring-yellow-300 shadow-lg shadow-yellow-500/30 hover:shadow-xl hover:shadow-green-400/40',
    outline: 'text-neon-green border-2 border-neon-green hover:bg-neon-green hover:text-space-deep-blue focus:ring-green-300'
  };

  const combinedClassName = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
      whileHover={disabled ? {} : { scale: 1.05 }}
      whileTap={disabled ? {} : { scale: 0.95 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};
