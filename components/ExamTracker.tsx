'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { BookOpen, Check, Plus } from 'lucide-react';
import { supabase, Subject, DailyGoal } from '@/lib/supabase';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';

interface CircularProgressProps {
  progress: number;
  color: string;
  size?: number;
}

function CircularProgress({ progress, color, size = 120 }: CircularProgressProps) {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90 w-full h-full">
        <circle
          cx={size / 2}
          cy={size / 2}
          r="45"
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-white/5"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r="45"
          stroke={color}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{
            strokeDasharray: circumference,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-white">{progress}%</span>
      </div>
    </div>
  );
}

export function ExamTracker() {
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [dailyGoals, setDailyGoals] = useState<DailyGoal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      const { data: subjectsData } = await supabase
        .from('subjects')
        .select('*')
        .order('created_at', { ascending: true });

      const { data: goalsData } = await supabase
        .from('daily_goals')
        .select('*')
        .eq('date', new Date().toISOString().split('T')[0])
        .order('created_at', { ascending: true });

     if (subjectsData) setSubjects(subjectsData as any);
     if (goalsData) setDailyGoals(goalsData as any);

      if (!subjectsData || subjectsData.length === 0) {
        await initializeSampleData();
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }

  async function initializeSampleData() {
    const sampleSubjects = [
      { name: 'History', progress: 67, color: '#3b82f6', icon: 'book', total_topics: 12, completed_topics: 8 },
      { name: 'Geography', progress: 45, color: '#10b981', icon: 'globe', total_topics: 15, completed_topics: 7 },
      { name: 'English C1', progress: 82, color: '#a855f7', icon: 'book-open', total_topics: 10, completed_topics: 8 },
    ];

    const sampleGoals = [
      { title: 'Review Cold War timeline', completed: false, date: new Date().toISOString().split('T')[0] },
      { title: 'Complete Geography chapter 4', completed: false, date: new Date().toISOString().split('T')[0] },
      { title: 'Practice advanced grammar', completed: false, date: new Date().toISOString().split('T')[0] },
    ];

    for (const subject of sampleSubjects) {
      const { data: insertedSubject } = await supabase
        .from('subjects')
        .insert([subject])
        .select()
        .maybeSingle();
    }

    for (const goal of sampleGoals) {
      await supabase.from('daily_goals').insert([goal]);
    }

    loadData();
  }

  async function updateProgress(subjectId: string, newProgress: number) {
    await supabase
      .from('subjects')
      .update({ progress: newProgress, updated_at: new Date().toISOString() })
      .eq('id', subjectId);

    setSubjects(subjects.map(s =>
      s.id === subjectId ? { ...s, progress: newProgress } : s
    ));
  }

  async function toggleGoal(goalId: string, completed: boolean) {
    await supabase
      .from('daily_goals')
      .update({ completed })
      .eq('id', goalId);

    setDailyGoals(dailyGoals.map(g =>
      g.id === goalId ? { ...g, completed } : g
    ));
  }

  if (loading) {
    return (
      <GlassCard>
        <div className="p-6 flex items-center justify-center h-96">
          <div className="text-gray-400">Loading...</div>
        </div>
      </GlassCard>
    );
  }

  return (
    <div className="space-y-6">
      {/* Subject Progress Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subjects.map((subject, index) => (
          <motion.div
            key={subject.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <GlassCard className="h-full">
              <div className="p-6 flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-blue-400" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{subject.name}</h3>
                <p className="text-sm text-gray-400 mb-6">
                  {subject.completed_topics} of {subject.total_topics} topics
                </p>
                <CircularProgress progress={subject.progress} color={subject.color} />
                <div className="mt-6 flex gap-2">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => updateProgress(subject.id, Math.max(0, subject.progress - 5))}
                    className="text-xs hover:bg-white/5"
                  >
                    -5%
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => updateProgress(subject.id, Math.min(100, subject.progress + 5))}
                    className="text-xs hover:bg-white/5"
                  >
                    +5%
                  </Button>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Daily Goals */}
      <GlassCard>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Daily Goals</h3>
            <div className="text-sm text-gray-400">
              {dailyGoals.filter(g => g.completed).length} of {dailyGoals.length} completed
            </div>
          </div>
          <div className="space-y-3">
            {dailyGoals.map((goal) => (
              <motion.div
                key={goal.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-3 p-4 rounded-lg bg-white/[0.02] hover:bg-white/[0.05] transition-colors group"
              >
                <Checkbox
                  checked={goal.completed}
                  onCheckedChange={(checked) => toggleGoal(goal.id, checked as boolean)}
                  className="border-white/20"
                />
                <span className={`flex-1 text-sm ${goal.completed ? 'text-gray-500 line-through' : 'text-gray-300'}`}>
                  {goal.title}
                </span>
                {goal.completed && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="text-green-500"
                  >
                    <Check className="w-4 h-4" />
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
