import React, { useState, useRef, useEffect } from 'react';
import { Track } from '../types';
import { Play, Pause, SkipForward, SkipBack, Zap, Settings } from 'lucide-react';
import { motion } from 'motion/react';

export const TRACKS: Track[] = [
  {
    id: '1',
    title: 'CYBER_DRIFT',
    artist: 'AI.SYS.01',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    cover: 'https://picsum.photos/seed/cyber/400/400',
  },
  {
    id: '2',
    title: 'NEON_SHADOWS',
    artist: 'AI.SYS.02',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    cover: 'https://picsum.photos/seed/neon/400/400',
  },
  {
    id: '3',
    title: 'DIGITAL_RAIN',
    artist: 'AI.SYS.03',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    cover: 'https://picsum.photos/seed/synth/400/400',
  },
];

interface MusicPlayerProps {
  currentTrackIndex: number;
  setCurrentTrackIndex: (index: number) => void;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({ 
  currentTrackIndex, 
  setCurrentTrackIndex, 
  isPlaying, 
  setIsPlaying 
}) => {
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('00:00');
  const [duration, setDuration] = useState('00:00');
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.log('Playback blocked', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const formatTime = (time: number) => {
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
      setCurrentTime(formatTime(audioRef.current.currentTime));
      if (audioRef.current.duration) {
        setDuration(formatTime(audioRef.current.duration));
      }
    }
  };

  const skipForward = () => setCurrentTrackIndex((currentTrackIndex + 1) % TRACKS.length);
  const skipBack = () => setCurrentTrackIndex((currentTrackIndex - 1 + TRACKS.length) % TRACKS.length);

  return (
    <div className="w-full bg-black border-4 border-magenta p-4 flex flex-col md:flex-row items-center justify-between gap-6 shadow-[8px_8px_0_var(--color-cyan)]">
      <div className="flex items-center gap-6 w-full md:w-auto">
        <div className="flex items-center gap-2">
          <button onClick={skipBack} className="p-2 border-2 border-cyan text-cyan hover:bg-cyan hover:text-black transition-all">
            <SkipBack size={16} />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-12 h-12 border-2 border-white bg-magenta text-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-[4px_4px_0_white]"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} className="ml-1" />}
          </button>
          
          <button onClick={skipForward} className="p-2 border-2 border-cyan text-cyan hover:bg-cyan hover:text-black transition-all">
            <SkipForward size={16} />
          </button>
        </div>

        <div className="flex-1 md:w-64">
           <div className="flex justify-between mb-1">
             <span className="text-[8px] font-pixel text-cyan">SIG_FLOW</span>
             <span className="text-[8px] font-pixel text-magenta">{currentTime} / {duration}</span>
           </div>
           <div className="h-4 bg-black border-2 border-cyan relative group cursor-pointer overflow-hidden">
             <div 
               className="h-full bg-cyan transition-all duration-100"
               style={{ width: `${progress}%` }}
             />
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-[6px] font-pixel text-white mix-blend-difference">MODULATION_ACTIVE</span>
             </div>
           </div>
        </div>
      </div>

      <div className="flex items-center gap-8 w-full md:w-auto justify-end">
        <div className="flex items-center gap-3">
          <Zap size={14} className="text-cyan animate-pulse" />
          <div className="h-6 w-32 bg-black border border-white/20 p-[2px] overflow-hidden">
            <div className="w-full h-full flex gap-[2px]">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} className={`flex-1 ${i < 9 ? 'bg-magenta' : 'bg-white/10'}`} />
              ))}
            </div>
          </div>
          <span className="text-[8px] font-pixel text-white/40">GAIN</span>
        </div>
        
        <div className="flex gap-2">
          <div className="px-2 py-1 border border-cyan/40 bg-cyan-low text-[8px] font-pixel text-cyan">SHFL</div>
          <div className="px-2 py-1 border border-magenta bg-magenta-low text-[8px] font-pixel text-magenta">LOOP</div>
          <button className="p-1 border border-white/20 text-white/40 hover:text-white">
            <Settings size={14} />
          </button>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={skipForward}
        onLoadedMetadata={handleTimeUpdate}
      />
    </div>
  );
};
