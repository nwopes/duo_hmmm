'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, BookOpen, GraduationCap, User, Rocket, LogOut } from 'lucide-react';
import { AuthService, User as UserType } from '@/utils/auth';

interface NavbarProps {
  user?: UserType | null;
  onLogout?: () => void;
}

/**
 * Main navigation component with space theme
 * Features responsive design, animations, and role-based navigation
 */
export const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  const pathname = usePathname();

  // Navigation items based on user role
  const getNavItems = () => {
    const baseItems = [
      { href: '/', label: 'Home', icon: Home },
      { href: '/learn', label: 'Learn', icon: BookOpen },
    ];

    if (user?.role === 'teacher') {
      baseItems.push({ href: '/teacher', label: 'Teacher', icon: GraduationCap });
    }

    if (user) {
      baseItems.push({ href: '/profile', label: 'Profile', icon: User });
    }

    return baseItems;
  };

  const navItems = getNavItems();

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-space-navy/90 backdrop-blur-md border-b border-purple/30 sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <motion.div
              className="text-2xl"
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Rocket className="h-8 w-8 text-neon-green" />
            </motion.div>
            <span className="text-xl font-bold bg-gradient-to-r from-neon-green to-cosmic-yellow bg-clip-text text-transparent">
              Space STEM
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link key={item.href} href={item.href}>
                  <motion.div
                    className={`px-4 py-2 rounded-lg flex items-center space-x-2 transition-all duration-300 ${
                      isActive
                        ? 'bg-purple/30 text-neon-green'
                        : 'text-star-white hover:bg-purple/20 hover:text-neon-green'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="font-medium">{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                {/* User Avatar */}
                <div className="flex items-center space-x-2 text-sm">
                  <div className="text-2xl">{user.avatar}</div>
                  <div className="hidden sm:block">
                    <p className="text-star-white font-medium">{user.name}</p>
                    <p className="text-galaxy-gray text-xs">
                      {user.role === 'student' ? user.grade : user.subject}
                    </p>
                  </div>
                </div>
                
                {/* Logout Button */}
                <motion.button
                  onClick={onLogout}
                  className="p-2 rounded-lg text-galaxy-gray hover:text-red-400 hover:bg-red-400/10 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  title="Logout"
                >
                  <LogOut className="h-4 w-4" />
                </motion.button>
              </div>
            ) : (
              <Link href="/auth/login">
                <motion.button
                  className="px-4 py-2 bg-gradient-to-r from-purple to-light-purple text-white rounded-lg font-medium hover:from-light-purple hover:to-neon-green transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Login
                </motion.button>
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex justify-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link key={item.href} href={item.href}>
                  <motion.div
                    className={`p-3 rounded-lg flex flex-col items-center space-y-1 transition-all duration-300 ${
                      isActive
                        ? 'bg-purple/30 text-neon-green'
                        : 'text-star-white hover:bg-purple/20 hover:text-neon-green'
                    }`}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon className="h-5 w-5" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </motion.nav>
  );
};
