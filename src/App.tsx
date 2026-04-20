import { useState, useEffect } from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer, TRACKS } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Activity, Eye, HardDrive, Database, Cpu, Lock } from 'lucide-react';

export default function App() {
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    // Random error simulation for cryptic vibe
    const interval = setInterval(() => {
      if (Math.random() > 0.95) {
        setIsError(true);
        setTimeout(() => setIsError(false), 200);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleScoreUpdate = (newScore: number) => {
    setScore(newScore);
    if (newScore > highScore) {
      setHighScore(newScore);
    }
  };

  return (
    <div className={`w-full min-h-screen bg-glitch-bg text-cyan font-sans overflow-hidden flex flex-col p-4 static-noise scanlines ${isError ? 'opacity-50' : ''}`}>
      
      {/* Top Banner: Cryptic Stats */}
      <header className="relative z-10 flex justify-between items-center border-b-2 border-magenta pb-4 mb-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 border-2 border-cyan flex items-center justify-center bg-cyan-low">
            <Terminal size={24} className="animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-pixel glitch-text tracking-tighter uppercase leading-none" data-text="NEURAL_VOID.exe">NEURAL_VOID.exe</h1>
            <p className="text-[10px] text-magenta font-mono tracking-[0.4em] mt-1 ml-1">K-PROTOCOL: ACTIVE</p>
          </div>
        </div>
        
        <div className="flex gap-10">
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1 font-pixel">MAX_DATA</p>
            <p className="text-2xl font-pixel text-magenta leading-none">{highScore.toString().padStart(6, '0')}</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/40 mb-1 font-pixel">LVE_DATA</p>
            <p className="text-2xl font-pixel text-white leading-none">{score.toString().padStart(6, '0')}</p>
          </div>
        </div>
      </header>

      {/* Main Grid: Raw Machine Layout */}
      <main className="relative z-10 flex-1 grid grid-cols-12 gap-4 items-stretch overflow-hidden">
        
        {/* Left: Terminal Log / Track Selection */}
        <section className="col-span-3 flex flex-col gap-4 border-r-2 border-magenta/20 pr-4">
          <div className="flex flex-col h-full">
            <div className="flex items-center gap-2 mb-4">
              <Database size={14} className="text-magenta" />
              <h2 className="text-[12px] font-pixel uppercase tracking-widest text-magenta">DATA_CLUSTERS</h2>
            </div>
            
            <div className="flex flex-col gap-2 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {TRACKS.map((track, i) => (
                <button
                  key={track.id}
                  onClick={() => {
                    setCurrentTrackIndex(i);
                    setIsPlaying(true);
                  }}
                  className={`group p-3 border-2 transition-all duration-100 flex items-center gap-3 cursor-pointer ${
                    currentTrackIndex === i 
                      ? 'bg-cyan text-black border-white shadow-[2px_2px_0_var(--color-magenta)]' 
                      : 'bg-transparent border-cyan/30 text-cyan/60 hover:border-cyan hover:text-cyan'
                  }`}
                >
                  <div className="text-[10px] font-pixel">{i.toString().padStart(2, '0')}</div>
                  <div className="text-left flex-1 min-w-0">
                    <p className="text-sm font-pixel truncate uppercase">{track.title}</p>
                    <p className="text-[10px] opacity-70 truncate mt-1">S_ID: {track.artist}</p>
                  </div>
                  {currentTrackIndex === i && isPlaying && (
                    <Activity size={14} className="animate-bounce" />
                  )}
                </button>
              ))}
            </div>

            <div className="mt-4 p-3 bg-cyan-low border-t-2 border-cyan">
              <div className="flex justify-between items-center mb-2">
                <p className="text-[10px] font-pixel text-cyan">WAVE_SYNC</p>
              </div>
              <div className="flex items-end gap-[2px] h-10 w-full overflow-hidden">
                {Array.from({ length: 40 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      height: isPlaying ? [
                        Math.random() * 20 + 20 + '%',
                        Math.random() * 80 + 10 + '%',
                        Math.random() * 20 + 20 + '%'
                      ] : '5%'
                    }}
                    transition={{ repeat: Infinity, duration: 0.2, delay: i * 0.01 }}
                    className="flex-1 bg-magenta/40"
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Center: System Stage */}
        <section className="col-span-6 flex flex-col items-center justify-center relative bg-black/40 border-x-2 border-magenta/10">
          <div className="absolute top-2 left-2 flex gap-1">
            <div className="w-1 h-1 bg-magenta animate-pulse"></div>
            <div className="w-1 h-1 bg-cyan animate-pulse delay-75"></div>
            <div className="w-1 h-1 bg-white animate-pulse delay-150"></div>
          </div>
          <div className="w-full max-w-md aspect-square">
            <SnakeGame onScoreUpdate={handleScoreUpdate} />
          </div>
          <div className="absolute bottom-2 right-2 flex items-center gap-2 text-[8px] text-white/30 font-pixel">
            <Lock size={8} /> SECURE_BOOT_v2.4
          </div>
        </section>

        {/* Right: Core Telemetry */}
        <section className="col-span-3 flex flex-col gap-4 border-l-2 border-magenta/20 pl-4">
          <div className="p-4 bg-magenta-low border-2 border-magenta shadow-[4px_4px_0_rgba(255,0,255,0.2)]">
            <div className="flex items-center gap-2 mb-4">
               <Cpu size={14} className="text-magenta" />
               <h3 className="text-[10px] font-pixel uppercase text-white">CORE_LOAD</h3>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-[8px] font-pixel text-magenta">VELOCITY</span>
                  <span className="text-[8px] font-pixel text-white">{(1 + score/100).toFixed(1)}</span>
                </div>
                <div className="w-full h-2 bg-black border border-magenta overflow-hidden">
                  <motion.div 
                    animate={{ width: `${Math.min(100, 20 + score/5)}%` }}
                    className="h-full bg-magenta shadow-[0_0_10px_magenta]"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between">
                  <span className="text-[8px] font-pixel text-cyan">OS_SYNC</span>
                  <span className="text-[8px] font-pixel text-white">79%</span>
                </div>
                <div className="w-full h-2 bg-black border border-cyan overflow-hidden">
                  <motion.div 
                    animate={{ width: '79%' }}
                    className="h-full bg-cyan shadow-[0_0_10px_cyan]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 pt-2">
                 <div className="p-2 bg-black border border-white/5 flex justify-between items-center">
                    <p className="text-[8px] font-pixel text-white/40">PTR_BIT</p>
                    <p className="text-[8px] font-pixel text-green-400">OK</p>
                 </div>
                 <div className="p-2 bg-black border border-white/5 flex justify-between items-center">
                    <p className="text-[8px] font-pixel text-white/40">MEM_LAK</p>
                    <p className="text-[8px] font-pixel text-cyan">NULL</p>
                 </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-cyan-low border-2 border-cyan flex-1">
            <h3 className="text-[10px] font-pixel text-white mb-4 flex items-center gap-2">
              <HardDrive size={12} /> STORAGE_MAP
            </h3>
            <div className="grid grid-cols-4 gap-2">
              {Array.from({ length: 16 }).map((_, i) => (
                <div 
                  key={i} 
                  className={`aspect-square border border-cyan/20 ${i < (score / 10) ? 'bg-cyan animate-pulse' : 'bg-transparent'}`}
                />
              ))}
            </div>
            
            <div className="mt-6 p-2 border-2 border-white/10 flex items-center gap-2">
               <Eye size={12} className="text-white/20" />
               <span className="text-[8px] text-white/20 font-pixel uppercase">Observation_Link_Closed</span>
            </div>
          </div>
        </section>
      </main>

      {/* Interface Controls: Glitchy Footer */}
      <footer className="relative z-10 mt-4">
        <MusicPlayer 
          currentTrackIndex={currentTrackIndex}
          setCurrentTrackIndex={setCurrentTrackIndex}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
        />
      </footer>
    </div>
  );
}
