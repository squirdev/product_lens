'use client';

import { Logo } from '@/components/logo';
import { Button } from '@/components/ui';
import { motion } from 'framer-motion';
import Link from 'next/link';

export const Header = () => (
  <motion.header
    className="fixed inset-x-0 top-0 z-50 bg-white/95 shadow-sm backdrop-blur-sm"
    initial={{ opacity: 0, y: -50 }}
    animate={{ opacity: 1, y: 0, transition: { delay: 0.1, duration: 0.3 } }}
  >
    <div className="mx-auto max-w-7xl overflow-hidden px-6 lg:px-8">
      <div className="flex h-16 items-center justify-between">
        {/* Logo */}
        <Logo size="md" showText={false} href="/" className="max-w-24" />

        {/* Navigation Links */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-[#0066ff]"
          >
            Features
          </Link>
          <Link
            href="#how-it-works"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-[#0066ff]"
          >
            How It Works
          </Link>
          <Link
            href="#pricing"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-[#0066ff]"
          >
            Pricing
          </Link>
          <Link
            href="#faq"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-[#0066ff]"
          >
            FAQ
          </Link>
          <Link
            href="#contact"
            className="text-sm font-medium text-gray-700 transition-colors hover:text-[#0066ff]"
          >
            Contact
          </Link>
        </nav>

        {/* Get Started Button */}
        <div className="flex items-center gap-4">

          <Button
            className="rounded-full border-0 bg-gradient-to-r from-[#0066ff] to-[#00d4aa] text-white shadow-md transition-all duration-300 hover:scale-105 hover:shadow-lg"
            asChild
          >
            <Link href="/apps/analysis">Get Started</Link>
          </Button>
        </div>
      </div>
    </div>
  </motion.header>
);

