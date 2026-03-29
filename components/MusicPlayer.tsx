'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from './GlassCard';
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart } from 'lucide-react';
import { supabase, MusicTrack } from '@/lib/supabase';
import { Slider } from './ui/slider';

function Visualizer({ isPlaying }: { isPlaying: boolean }) {
  const bars = Array.from({ length: 40 });

  return (
    <div className="flex items-center justify-center gap-1 h-16">
      {bars.map((_, index) => (
        <motion.div
          key={index}
          className="w-1 bg-gradient-to-t from-blue-500 to-purple-500 rounded-full"
          animate={
            isPlaying
              ? {
                  height: [8, Math.random() * 48 + 8, 8],
                  opacity: [0.3, 1, 0.3],
                }
              : { height: 8, opacity: 0.3 }
          }
          transition={{
            duration: 0.8 + Math.random() * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: index * 0.05,
          }}
        />
      ))}
    </div>
  );
}

export function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([70]);
  const [currentTrack, setCurrentTrack] = useState<MusicTrack | null>(null);
  const [tracks, setTracks] = useState<MusicTrack[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    loadTracks();
  }, []);

  async function loadTracks() {
    const { data } = await supabase
      .from('music_tracks')
      .select('*')
      .order('created_at', { ascending: true });

    if (data && data.length > 0) {
      setTracks(data as any);
     setCurrentTrack(data[0] as any);
    } else {
      await initializeSampleTracks();
    }
  }

  async function initializeSampleTracks() {
    const sampleTracks = [
      {
        title: 'Phonk Essence',
        artist: '2026',
        duration: 203,
        genre: 'Phonk',
        cover_url: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg',
        is_favorite: false,
        play_count: 0,
      },
      {
        title: 'Midnight Drive',
        artist: 'Synthwave Dreams',
        duration: 245,
        genre: 'Synthwave',
        cover_url: 'https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg',
        is_favorite: false,
        play_count: 0,
      },
      {
        title: 'Focus Flow',
        artist: 'Ambient Collective',
        duration: 312,
        genre: 'Ambient',
        cover_url: 'https://images.pexels.com/photos/1590003/pexels-photo-1590003.jpeg',
        is_favorite: true,
        play_count: 0,
      },
    ];

    for (const track of sampleTracks) {
      await supabase.from('music_tracks').insert([track]);
    }

    loadTracks();
  }

  function togglePlay() {
    setIsPlaying(!isPlaying);
    if (!isPlaying && currentTrack) {
      supabase
        .from('music_tracks')
        .update({ play_count: (currentTrack.play_count || 0) + 1 })
        .eq('id', currentTrack.id);
    }
  }

  function playNext() {
    const nextIndex = (currentIndex + 1) % tracks.length;
    setCurrentIndex(nextIndex);
    setCurrentTrack(tracks[nextIndex]);
    setIsPlaying(true);
  }

  function playPrevious() {
    const prevIndex = currentIndex === 0 ? tracks.length - 1 : currentIndex - 1;
    setCurrentIndex(prevIndex);
    setCurrentTrack(tracks[prevIndex]);
    setIsPlaying(true);
  }

  async function toggleFavorite() {
    if (!currentTrack) return;

    const newFavoriteStatus = !currentTrack.is_favorite;
    await supabase
      .from('music_tracks')
      .update({ is_favorite: newFavoriteStatus })
      .eq('id', currentTrack.id);

    setCurrentTrack({ ...currentTrack, is_favorite: newFavoriteStatus });
    setTracks(tracks.map(t =>
      t.id === currentTrack.id ? { ...t, is_favorite: newFavoriteStatus } : t
    ));
  }

  if (!currentTrack) {
    return (
      <GlassCard>
        <div className="p-6">
          <div className="text-gray-400 text-center">Loading music player...</div>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard className="overflow-hidden">
      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
          {/* Album Art & Track Info */}
          <div className="flex items-center gap-4">
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ duration: 20, repeat: isPlaying ? Infinity : 0, ease: 'linear' }}
              className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0"
            >
              <img
                src={currentTrack.cover_url || 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg'}
                alt="Album cover"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </motion.div>
            <div className="min-w-0 flex-1">
              <h3 className="text-white font-bold text-lg truncate">{currentTrack.title}</h3>
              <p className="text-gray-400 text-sm truncate">{currentTrack.artist}</p>
              <span className="text-xs text-blue-400 mt-1 inline-block">{currentTrack.genre}</span>
            </div>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleFavorite}
              className="flex-shrink-0"
            >
              <Heart
                className={`w-6 h-6 transition-colors ${
                  currentTrack.is_favorite ? 'fill-red-500 text-red-500' : 'text-gray-400'
                }`}
              />
            </motion.button>
          </div>

          {/* Visualizer */}
          <div className="flex justify-center">
            <Visualizer isPlaying={isPlaying} />
          </div>

          {/* Controls & Volume */}
          <div className="space-y-4">
            {/* Playback Controls */}
            <div className="flex items-center justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={playPrevious}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <SkipBack className="w-5 h-5 text-white" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={togglePlay}
                className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center shadow-lg shadow-blue-500/50"
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-white" fill="white" />
                ) : (
                  <Play className="w-6 h-6 text-white ml-1" fill="white" />
                )}
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={playNext}
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <SkipForward className="w-5 h-5 text-white" />
              </motion.button>
            </div>

            {/* Volume Control */}
            <div className="flex items-center gap-3">
              <Volume2 className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <Slider
                value={volume}
                onValueChange={setVolume}
                max={100}
                step={1}
                className="flex-1"
              />
              <span className="text-sm text-gray-400 w-12 text-right">{volume[0]}%</span>
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
