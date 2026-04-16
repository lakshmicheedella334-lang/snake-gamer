import React, { useState, useRef, useEffect } from 'react';
import SnakeGame from './components/SnakeGame';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Terminal, Radio, Database, ShieldAlert } from 'lucide-react';
import { Track } from './types';

const DUMMY_TRACKS: Track[] = [
  {
    id: '1',
    title: 'SIGNAL_LOST',
    artist: 'UNKNOWN_ENTITY',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/glitch1/400/400?grayscale',
  },
  {
    id: '2',
    title: 'VOID_PULSE',
    artist: 'NULL_POINTER',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/glitch2/400/400?grayscale',
  },
  {
    id: '3',
    title: 'DATA_CORRUPTION',
    artist: 'OVERRIDE',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/glitch3/400/400?grayscale',
  },
];

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress((current / total) * 100);
      setDuration(total);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const seekTime = (parseFloat(e.target.value) / 100) * duration;
    if (audioRef.current) {
      audioRef.current.currentTime = seekTime;
      setProgress(parseFloat(e.target.value));
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const skipBack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setIsPlaying(true);
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return '00:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-screen flex flex-col bg-glitch-bg text-neon-cyan font-sans overflow-hidden relative">
      <div className="scanline" />
      <div className="crt-overlay" />

      {/* Header */}
      <header className="h-[70px] px-8 flex items-center justify-between border-b-4 border-neon-magenta bg-black relative z-20">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-neon-magenta flex items-center justify-center shadow-[4px_4px_0_#00f3ff]">
            <Terminal className="text-black" size={24} />
          </div>
          <h1 className="text-2xl font-bold tracking-tighter glitch-text" data-text="SYSTEM_OVERRIDE_V1">
            SYSTEM_OVERRIDE_V1
          </h1>
        </div>
        
        <div className="flex gap-8 text-xs uppercase tracking-widest font-mono">
          <div className="flex items-center gap-2 text-neon-magenta">
            <ShieldAlert size={16} />
            <span>ENCRYPTION_ACTIVE</span>
          </div>
          <div className="flex items-center gap-2">
            <Database size={16} />
            <span>BUFFER_0x4F</span>
          </div>
        </div>
      </header>

      {/* Main Viewport */}
      <main className="flex-1 grid grid-cols-[300px_1fr_300px] gap-0 min-h-0 relative z-10">
        {/* Sidebar Left: Data Streams */}
        <aside className="border-r-4 border-neon-magenta bg-black/40 p-6 flex flex-col gap-6 overflow-hidden">
          <h3 className="text-sm font-bold uppercase tracking-widest text-neon-magenta mb-2 bg-neon-magenta/10 p-2">AUDIO_STREAM_LIST</h3>
          <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
            {DUMMY_TRACKS.map((track, index) => (
              <button
                key={track.id}
                onClick={() => {
                  setCurrentTrackIndex(index);
                  setIsPlaying(true);
                }}
                className={`w-full text-left p-4 transition-all border-2 ${
                  currentTrackIndex === index 
                    ? 'bg-neon-cyan text-black border-neon-magenta translate-x-1' 
                    : 'bg-black border-neon-cyan hover:border-neon-magenta'
                }`}
              >
                <h4 className="text-xs font-bold truncate">[{track.id.padStart(2, '0')}] {track.title}</h4>
                <p className="text-[10px] opacity-70 mt-1">&gt; SOURCE: {track.artist}</p>
              </button>
            ))}
          </div>
          <div className="mt-auto p-4 border-t-2 border-neon-cyan text-[10px] font-mono opacity-50">
            &gt; LISTENING_FOR_INPUT...
          </div>
        </aside>

        {/* Center: Neural Interface */}
        <section className="flex flex-col items-center justify-center relative bg-black/20">
          <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
            <div className="text-[200px] font-bold rotate-12">ERROR</div>
          </div>
          <SnakeGame onScoreChange={setScore} onHighScoreChange={setHighScore} />
          <div className="mt-8 text-xs font-mono text-neon-magenta animate-pulse">
            &gt; DIRECT_NEURAL_LINK_ESTABLISHED
          </div>
        </section>

        {/* Sidebar Right: Telemetry */}
        <aside className="border-l-4 border-neon-magenta bg-black/40 p-6 flex flex-col gap-10">
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-widest text-neon-magenta font-bold">&gt; CURRENT_YIELD</span>
            <div className="text-5xl font-bold glitch-text" data-text={score.toString().padStart(6, '0')}>
              {score.toString().padStart(6, '0')}
            </div>
          </div>
          
          <div className="space-y-2">
            <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">&gt; PEAK_YIELD</span>
            <div className="text-3xl font-bold opacity-50">
              {highScore.toString().padStart(6, '0')}
            </div>
          </div>

          <div className="space-y-2 pt-6 border-t-2 border-neon-cyan">
            <span className="text-[10px] uppercase tracking-widest text-neon-magenta font-bold">&gt; ENTROPY_LEVEL</span>
            <div className="text-2xl font-bold text-neon-magenta">
              {(1 + score / 500).toFixed(4)}x
            </div>
          </div>

          <div className="mt-auto p-4 bg-neon-cyan/5 border-2 border-neon-cyan text-[10px] font-mono leading-relaxed">
            <div className="text-neon-cyan mb-2 uppercase tracking-widest font-bold">KERNEL_LOGS</div>
            <div className="text-neon-magenta">ERR: SEGMENTATION_FAULT_RECOVERED</div>
            <div className="text-neon-cyan">INF: NEURAL_SYNC_COMPLETE</div>
            <div className="text-neon-cyan">INF: VOID_REACHED</div>
          </div>
        </aside>
      </main>

      {/* Player Footer */}
      <footer className="h-[120px] bg-black border-t-4 border-neon-magenta flex items-center px-10 gap-12 relative z-20">
        <div className="flex items-center gap-6 w-[300px] flex-shrink-0">
          <div className="w-16 h-16 border-2 border-neon-cyan p-1 bg-neon-magenta/20">
            <img src={currentTrack.cover} alt={currentTrack.title} className="w-full h-full object-cover filter contrast-150 grayscale" referrerPolicy="no-referrer" />
          </div>
          <div className="overflow-hidden">
            <div className="font-bold text-lg truncate text-neon-magenta">{currentTrack.title}</div>
            <div className="text-[10px] opacity-60 uppercase tracking-widest truncate">&gt; {currentTrack.artist}</div>
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center gap-4">
          <div className="flex items-center gap-10">
            <button onClick={skipBack} className="text-neon-cyan hover:text-neon-magenta transition-colors">
              <SkipBack size={24} />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-14 h-14 bg-neon-cyan text-black flex items-center justify-center shadow-[4px_4px_0_#ff00ff] hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[6px_6px_0_#ff00ff] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
            >
              {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
            </button>
            <button onClick={skipForward} className="text-neon-cyan hover:text-neon-magenta transition-colors">
              <SkipForward size={24} />
            </button>
          </div>

          <div className="w-full max-w-2xl flex items-center gap-6 text-[10px] font-mono">
            <span className="text-neon-magenta">{formatTime(audioRef.current?.currentTime || 0)}</span>
            <div className="flex-1 h-2 bg-zinc-900 relative overflow-hidden border border-neon-cyan">
              <input
                type="range"
                min="0"
                max="100"
                value={progress || 0}
                onChange={handleSeek}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              />
              <motion.div 
                className="h-full bg-neon-magenta" 
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-neon-cyan">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="w-[180px] flex items-center gap-4 text-neon-cyan">
          <Radio size={20} />
          <div className="flex-1 h-2 bg-zinc-900 border border-neon-cyan overflow-hidden">
            <div className="h-full bg-neon-cyan w-[70%]" />
          </div>
        </div>
      </footer>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
      />
    </div>
  );
}
