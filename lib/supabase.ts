// Mock Supabase — მონაცემები პირდაპირ კოდშია, ბაზა არ სჭირდება

export interface MusicTrack {
  id: string;
  title: string;
  artist: string;
  duration: number;
  genre: string;
  cover_url: string;
  is_favorite: boolean;
  play_count: number;
}

export interface Subject {
  id: string;
  name: string;
  progress: number;
  color: string;
  icon: string;
  total_topics: number;
  completed_topics: number;
}

export interface DailyGoal {
  id: string;
  title: string;
  completed: boolean;
  date: string;
}

const today = new Date().toISOString().split('T')[0];

let tracks: MusicTrack[] = [
  { id: '1', title: 'PHONK DRIVE', artist: 'Kordhell', duration: 187, genre: 'Phonk', cover_url: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg', is_favorite: false, play_count: 0 },
  { id: '2', title: 'MURDER IN MY MIND', artist: 'Kordhell', duration: 156, genre: 'Phonk', cover_url: 'https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg', is_favorite: true, play_count: 0 },
  { id: '3', title: 'Сейчас', artist: 'Miyagi & Andy Panda', duration: 214, genre: 'Miyagi', cover_url: 'https://images.pexels.com/photos/1694900/pexels-photo-1694900.jpeg', is_favorite: false, play_count: 0 },
  { id: '4', title: 'I GOT LOVE', artist: 'Miyagi & Andy Panda', duration: 231, genre: 'Miyagi', cover_url: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg', is_favorite: false, play_count: 0 },
  { id: '5', title: 'GATA ONLY', artist: 'FloyyMenor', duration: 178, genre: 'Phonk', cover_url: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg', is_favorite: false, play_count: 0 },
  { id: '6', title: 'Эндорфин', artist: 'Miyagi & Andy Panda', duration: 198, genre: 'Miyagi', cover_url: 'https://images.pexels.com/photos/2111015/pexels-photo-2111015.jpeg', is_favorite: false, play_count: 0 },
];

let subjects: Subject[] = [
  { id: '1', name: 'ისტორია', progress: 67, color: '#3b82f6', icon: 'book', total_topics: 18, completed_topics: 12 },
  { id: '2', name: 'ინგლისური (C1)', progress: 82, color: '#a855f7', icon: 'book-open', total_topics: 10, completed_topics: 8 },
  { id: '3', name: 'გეოგრაფია / საერთ. ურთ.', progress: 45, color: '#10b981', icon: 'globe', total_topics: 20, completed_topics: 9 },
];

let goals: DailyGoal[] = [
  { id: '1', title: 'გაიმეორე ცივი ომის ქრონოლოგია', completed: false, date: today },
  { id: '2', title: 'C1 — Reading comprehension practice', completed: false, date: today },
  { id: '3', title: 'საერთაშორისო ორგანიზაციები — გაიმეორე', completed: false, date: today },
  { id: '4', title: 'NATO-ს გაფართოება — დეტალები', completed: false, date: today },
];

export const supabase = {
  from: (table: string) => ({
    select: (_cols?: string) => ({
      order: (_col: string, _opts?: any) =>
        Promise.resolve({
          data:
            table === 'music_tracks' ? tracks
            : table === 'subjects' ? subjects
            : goals,
          error: null,
        }),
      eq: (_col: string, _val: any) => ({
        order: (_c: string, _o?: any) =>
          Promise.resolve({ data: goals, error: null }),
      }),
    }),
    insert: (rows: any[]) => ({
      select: () => ({
        maybeSingle: () => Promise.resolve({ data: rows[0], error: null }),
      }),
    }),
    update: (updates: any) => ({
      eq: (_col: string, val: any) => {
        if (table === 'music_tracks')
          tracks = tracks.map(t => (t.id === val ? { ...t, ...updates } : t));
        else if (table === 'subjects')
          subjects = subjects.map(s => (s.id === val ? { ...s, ...updates } : s));
        else if (table === 'daily_goals')
          goals = goals.map(g => (g.id === val ? { ...g, ...updates } : g));
        return Promise.resolve({ error: null });
      },
    }),
  }),
};
