'use client';

import { Sidebar } from '@/components/Sidebar';
import { MusicPlayer } from '@/components/MusicPlayer';
import { ExamTracker } from '@/components/ExamTracker';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="flex min-h-screen bg-[#050507]">
      {/* Background glow effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[10%] w-[500px] h-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[5%] w-[400px] h-[400px] rounded-full bg-purple-500/5 blur-[120px]" />
      </div>

      <Sidebar />

      <main className="flex-1 ml-20 p-8 space-y-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Nexus <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Hub</span>
          </h1>
          <p className="text-gray-500 text-sm mt-1">საგანმანათლებლო პლატფორმა</p>
        </motion.div>

        {/* Music Player */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-3">მუსიკა</h2>
          <MusicPlayer />
        </motion.div>

        {/* Exam Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h2 className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-3">ეროვნული გამოცდები</h2>
          <ExamTracker />
        </motion.div>
      </main>
    </div>
  );
}
