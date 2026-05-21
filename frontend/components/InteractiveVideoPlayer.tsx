import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, RotateCcw, Maximize, CheckCircle2, Sparkles } from 'lucide-react';

interface VideoChapter {
  time: number;
  title: string;
}

interface InteractiveVideoPlayerProps {
  title: string;
  chapters?: VideoChapter[];
  onComplete?: () => void;
}

const InteractiveVideoPlayer: React.FC<InteractiveVideoPlayerProps> = ({
  title,
  chapters = [
    { time: 0, title: 'Introdução' },
    { time: 15, title: 'Nossa História' },
    { time: 35, title: 'Cultura & Valores' },
    { time: 55, title: 'Próximos Passos' }
  ],
  onComplete
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration] = useState(75); // 1 minute 15 seconds simulated video
  const [isMuted, setIsMuted] = useState(false);
  const [currentSubtitle, setCurrentSubtitle] = useState('');
  const progressInterval = useRef<number | null>(null);

  // Simulated subtitles based on time
  const subtitles = [
    { start: 0, end: 5, text: 'Olá! Seja muito bem-vindo à Brasil TecPar.' },
    { start: 5, end: 10, text: 'Estamos muito felizes em ter você no nosso time de talentos.' },
    { start: 10, end: 15, text: 'Neste vídeo, vamos apresentar um pouco da nossa jornada.' },
    { start: 15, end: 22, text: 'Nascemos com o propósito de conectar pessoas e viabilizar o futuro.' },
    { start: 22, end: 30, text: 'Hoje, somos um dos maiores players de telecomunicações do país.' },
    { start: 30, end: 35, text: 'Nossa operação é dividida de forma inteligente em Clusters e Regionais.' },
    { start: 35, end: 42, text: 'Nossa cultura é baseada em autonomia, simplicidade e foco no cliente.' },
    { start: 42, end: 48, text: 'Aqui, cada colaborador tem voz ativa para inovar e crescer.' },
    { start: 48, end: 55, text: 'Acreditamos que a tecnologia humanizada transforma realidades.' },
    { start: 55, end: 62, text: 'Antes do seu primeiro dia, explore os conteúdos deste portal.' },
    { start: 62, end: 68, text: 'E lembre-se: nosso assistente virtual está sempre pronto para ajudar.' },
    { start: 68, end: 75, text: 'Nos vemos em breve! Prepare-se para uma jornada incrível.' }
  ];

  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = window.setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            setIsPlaying(false);
            if (progressInterval.current) clearInterval(progressInterval.current);
            if (onComplete) onComplete();
            return duration;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (progressInterval.current) {
        clearInterval(progressInterval.current);
      }
    }

    return () => {
      if (progressInterval.current) clearInterval(progressInterval.current);
    };
  }, [isPlaying, duration, onComplete]);

  // Update subtitles based on current time
  useEffect(() => {
    const activeSubtitle = subtitles.find(
      (sub) => currentTime >= msgStart(sub.start) && currentTime <= sub.end
    );
    setCurrentSubtitle(activeSubtitle ? activeSubtitle.text : '');
  }, [currentTime]);

  // Helper to avoid strict equality issues
  const msgStart = (start: number) => start;

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleRestart = () => {
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newTime = Math.min(duration, Math.max(0, Math.round((clickX / width) * duration)));
    setCurrentTime(newTime);
  };

  const formatTime = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const activeChapter = [...chapters]
    .reverse()
    .find((ch) => currentTime >= ch.time) || chapters[0];

  return (
    <div className="w-full bg-brand-dark rounded-2xl overflow-hidden shadow-xl border border-brand-slate-800 relative flex flex-col">
      {/* Video Screen Area */}
      <div className="aspect-video w-full bg-gradient-to-br from-brand-dark via-brand-slate-900 to-brand-dark relative flex flex-col items-center justify-center overflow-hidden group">
        {/* Animated Background Grid when playing */}
        <div className={`absolute inset-0 bg-[linear-gradient(to_right,#002F6C_1px,transparent_1px),linear-gradient(to_bottom,#002F6C_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 ${isPlaying ? 'animate-pulse' : ''}`}></div>

        {/* Simulated Video Content */}
        <div className="z-10 text-center px-6 flex flex-col items-center space-y-4">
          <div className="w-20 h-20 rounded-full bg-brand-accent/10 border-2 border-brand-accent flex items-center justify-center shadow-lg shadow-brand-accent/20 animate-pulse">
            <Sparkles className="text-brand-accent w-10 h-10" />
          </div>
          <div className="space-y-1">
            <h4 className="text-white font-extrabold text-lg sm:text-xl tracking-tight">{title}</h4>
            <p className="text-brand-light text-xs sm:text-sm font-medium">Capítulo Atual: <span className="text-brand-accent font-bold">{activeChapter?.title}</span></p>
          </div>
        </div>

        {/* Subtitles Overlay */}
        {currentSubtitle && (
          <div className="absolute bottom-16 left-4 right-4 z-20 text-center">
            <span className="bg-black/80 text-white text-xs sm:text-sm font-medium px-4 py-2 rounded-xl border border-brand-slate-800 inline-block max-w-[90%] shadow-md">
              {currentSubtitle}
            </span>
          </div>
        )}

        {/* Big Play Overlay on Pause */}
        {!isPlaying && (
          <button
            onClick={handlePlayPause}
            className="absolute inset-0 bg-black/40 flex items-center justify-center z-20 transition-opacity duration-200"
          >
            <div className="w-16 h-16 rounded-full bg-brand-accent text-brand-dark flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <Play size={32} className="fill-current ml-1" />
            </div>
          </button>
        )}
      </div>

      {/* Custom Controls Bar */}
      <div className="bg-brand-slate-900 p-4 border-t border-brand-slate-800 flex flex-col space-y-3">
        {/* Progress Bar */}
        <div 
          onClick={handleProgressBarClick}
          className="w-full h-2 bg-brand-slate-800 rounded-full cursor-pointer relative group"
        >
          <div 
            className="bg-brand-accent h-full rounded-full transition-all duration-100"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          ></div>
          {/* Chapter Markers */}
          {chapters.map((ch, i) => (
            <div
              key={i}
              className="absolute top-0 w-1 h-2 bg-white/40"
              style={{ left: `${(ch.time / duration) * 100}%` }}
              title={ch.title}
            ></div>
          ))}
        </div>

        {/* Controls Row */}
        <div className="flex items-center justify-between text-white">
          <div className="flex items-center space-x-4">
            <button
              onClick={handlePlayPause}
              className="p-1.5 hover:text-brand-accent transition-colors"
              title={isPlaying ? 'Pausar' : 'Reproduzir'}
            >
              {isPlaying ? <Pause size={20} /> : <Play size={20} />}
            </button>

            <button
              onClick={handleRestart}
              className="p-1.5 hover:text-brand-accent transition-colors"
              title="Reiniciar"
            >
              <RotateCcw size={18} />
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className="p-1.5 hover:text-brand-accent transition-colors"
              title={isMuted ? 'Ativar Áudio' : 'Mudar para Mudo'}
            >
              {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>

            <span className="text-xs font-mono text-brand-slate-400">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {currentTime === duration && (
              <span className="flex items-center space-x-1 text-xs text-green-400 font-bold bg-green-950/50 px-2.5 py-1 rounded-full border border-green-900">
                <CheckCircle2 size={14} />
                <span>Concluído</span>
              </span>
            )}
            <button className="p-1.5 hover:text-brand-accent transition-colors">
              <Maximize size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveVideoPlayer;