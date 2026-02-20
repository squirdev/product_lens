'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui';

export const Header = () => {
  const navLinks = [
    { href: '#features', label: 'Features' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-gradient-to-b from-white/95 via-gray-50/95 to-white/95 shadow-md shadow-gray-200/50 backdrop-blur-xl"
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.3 }}
    >
      <div className="mx-auto max-w-7xl overflow-hidden px-6 lg:px-8">
        <div className="flex h-20 items-center">
          {/* Logo and Navigation Links Grouped on Left */}
          <div className="flex items-center gap-12">
            <Logo size="md" showText={false} href="/" className="max-w-24" />

            {/* Navigation Links */}
            <nav className="hidden items-center gap-2 md:flex">
              {navLinks.map(link => (
                <motion.div key={link.href} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Link
                    href={link.href}
                    className="relative rounded-lg px-4 py-2 text-sm font-semibold whitespace-nowrap text-gray-700 transition-all duration-300 hover:bg-gradient-to-r hover:from-purple-100 hover:to-pink-100 hover:text-purple-600"
                  >
                    <span className="relative z-10">{link.label}</span>
                    <motion.div
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-purple-100 to-pink-100 opacity-0 blur-sm"
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Link>
                </motion.div>
              ))}
            </nav>
          </div>

          {/* Get Started Button - Pushed to Right */}
          <div className="ml-auto flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                className="group relative overflow-hidden rounded-full border-0 bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-purple-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/40"
                asChild
              >
                <Link href="/apps/analysis">
                  <span className="relative z-10 flex items-center gap-2">
                    Get Started
                    <motion.span
                      className="inline-block"
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
                    >
                      →
                    </motion.span>
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-500 to-purple-600 opacity-0"
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  />
                </Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.header>
  );
};
