'use client';

import { motion } from 'framer-motion';
import { LayoutDashboard, Library, Music, BarChart as BarChart3, Settings, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/' },
  { icon: Library, label: 'Library', href: '/library' },
  { icon: Music, label: 'Media', href: '/media' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: Settings, label: 'Settings', href: '/settings' },
];

export function Sidebar() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.aside
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed left-0 top-0 h-screen w-20 bg-[#050505] border-r border-white/5 z-50 flex flex-col items-center py-8"
    >
      {/* Logo */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        className="mb-12 cursor-pointer"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
          <Sparkles className="w-6 h-6 text-white" />
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-4 w-full px-4">
        {navItems.map((item, index) => (
          <motion.button
            key={item.label}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveIndex(index)}
            className={cn(
              'relative w-12 h-12 rounded-xl flex items-center justify-center',
              'transition-all duration-300 group',
              activeIndex === index
                ? 'bg-blue-500/20 text-blue-400'
                : 'text-gray-500 hover:text-white hover:bg-white/5'
            )}
          >
            <item.icon className="w-5 h-5" />

            {/* Tooltip */}
            <div className="absolute left-full ml-4 px-3 py-2 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap border border-white/10">
              {item.label}
            </div>

            {/* Active indicator */}
            {activeIndex === index && (
              <motion.div
                layoutId="activeTab"
                className="absolute left-0 w-1 h-8 bg-blue-500 rounded-r-full"
                transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
              />
            )}
          </motion.button>
        ))}
      </nav>

      {/* User Avatar Placeholder */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 cursor-pointer"
      />
    </motion.aside>
  );
}
