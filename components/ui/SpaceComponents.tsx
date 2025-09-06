'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface SpaceCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
  onClick?: () => void;
}

/**
 * Reusable space-themed card component
 * Features glassmorphism effect, animations, and responsive design
 */
export const SpaceCard: React.FC<SpaceCardProps> = ({
  children,
  className = '',
  hover = true,
  delay = 0,
  onClick
}) => {
  return (
    <motion.div
      className={`
        bg-space-navy/80 backdrop-blur-sm border border-purple/30 rounded-xl p-6 
        transition-all duration-300 
        ${hover ? 'hover:border-neon-green/50 hover:shadow-lg hover:shadow-purple/20 hover:-translate-y-1' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { scale: 1.02 } : {}}
      onClick={onClick}
    >
      {children}
    </motion.div>
  );
};

interface SpaceInputProps {
  label?: string;
  placeholder?: string;
  type?: 'text' | 'email' | 'password' | 'number';
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  error?: string;
}

/**
 * Space-themed input component with floating label effect
 */
export const SpaceInput: React.FC<SpaceInputProps> = ({
  label,
  placeholder,
  type = 'text',
  value,
  onChange,
  required = false,
  disabled = false,
  className = '',
  error
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-star-white">
          {label} {required && <span className="text-red-400">*</span>}
        </label>
      )}
      <motion.input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        className={`
          w-full px-4 py-3 rounded-lg 
          bg-space-navy/50 border border-purple/30 
          text-white placeholder-galaxy-gray 
          focus:outline-none focus:border-neon-green focus:ring-2 focus:ring-neon-green/20 
          transition-all duration-300 
          disabled:opacity-50 disabled:cursor-not-allowed
          ${error ? 'border-red-400 focus:border-red-400 focus:ring-red-400/20' : ''}
        `}
        whileFocus={{ scale: 1.02 }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      />
      {error && (
        <motion.p
          className="text-red-400 text-sm"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
};
