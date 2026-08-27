import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, MessageCircle, CheckCircle2, Home } from 'lucide-react';
import { ProfileData } from '../types';

interface VideoModalProps {
  isOpen: boolean;
  profile: ProfileData;
  onClose: () => void;
  onOpenWhatsApp: (customMsg?: string) => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  profile,
  onClose,
  onOpenWhatsApp
}) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(25);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    let timer: any;
    if (isOpen && isPlaying) {
      timer = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return prev + 1;
        });
      }, 500);
    }
    return () => clearInterval(timer);
  }, [isOpen, isPlaying]);

  if (!isOpen) return null;

  const handleRestart = () => {
    setProgress(0);
    setIsPlaying(true);
  };

  const handleWhatsAppFromVideo = () => {
    const msg = `Olá ${profile.personal.firstName}! Assisti ao seu vídeo de apresentação na AJ Soluções Digitais e gostaria de agendar uma conversa.`;
    onOpenWhatsApp(msg);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-lg rounded-[32px] bg-[#0f172a] border border-white/10 overflow-hidden shadow-2xl text-slate-100 my-8"
        >
          {/* Close Button */}
          <button
            id="btn-close-video-modal"
            onClick={onClose}
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/60 hover:bg-black/80 border border-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors shadow-md z-20 cursor-pointer"
            aria-label="Fechar modal"
          >
            <X size={18} />
          </button>

          {/* Video Player Display */}
          <div className="relative h-64 sm:h-72 w-full bg-slate-950 overflow-hidden">
            <img
              src={profile.video.thumbnailUrl}
              alt="Apresentação de Trabalho"
              className={`w-full h-full object-cover transition-all duration-700 ${isPlaying ? 'scale-105 filter brightness-105' : 'filter brightness-75'}`}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/40 pointer-events-none" />

            {/* Simulated interactive live speaking animation badge */}
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1 rounded-full bg-slate-950/85 border border-white/10 backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-[11px] font-semibold text-cyan-300 font-mono">
                {isPlaying ? 'Reproduzindo 1080p' : 'Pausado'}
              </span>
            </div>

            {/* Center Play/Pause Overlay */}
            <div
              onClick={() => setIsPlaying(!isPlaying)}
              className="absolute inset-0 flex items-center justify-center cursor-pointer"
            >
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 backdrop-blur-md border border-cyan-400/50 flex items-center justify-center text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:scale-110 transition-transform">
                {isPlaying ? (
                  <Pause size={24} className="text-white fill-white" />
                ) : (
                  <Play size={24} className="text-white fill-white ml-1" />
                )}
              </div>
            </div>

            {/* Bottom Controls Bar */}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-slate-950 via-slate-950/90 to-transparent flex flex-col gap-2">
              {/* Progress Slider */}
              <div
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const newProgress = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
                  setProgress(newProgress);
                }}
                className="w-full h-2 bg-white/10 rounded-full overflow-hidden cursor-pointer relative"
              >
                <div
                  className="h-full bg-cyan-500 rounded-full transition-all"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-300 font-mono">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="hover:text-cyan-400 transition-colors"
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  </button>
                  <button
                    onClick={handleRestart}
                    className="hover:text-cyan-400 transition-colors"
                    title="Reiniciar"
                  >
                    <RotateCcw size={14} />
                  </button>
                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="hover:text-cyan-400 transition-colors"
                    title={isMuted ? 'Desmutar' : 'Mutar'}
                  >
                    {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                  </button>
                  <span className="text-[11px] text-slate-400">
                    {Math.floor((progress / 100) * 90)}s / 90s
                  </span>
                </div>
                <span className="text-[11px] text-cyan-400">AJ Vídeo Pitch</span>
              </div>
            </div>
          </div>

          {/* Modal Text Content */}
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div>
              <h3 className="text-lg font-bold text-white font-heading">
                {profile.video.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                {profile.video.description}
              </p>
            </div>

            {/* Key Topics in the Video */}
            <div className="p-3.5 rounded-2xl bg-black/40 border border-white/5">
              <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-2 font-heading flex items-center gap-1.5">
                <Sparkles size={13} className="text-cyan-400" />
                <span>Tópicos Abordados no Vídeo</span>
              </h4>
              <div className="flex flex-col gap-2">
                {profile.video.bulletPoints.map((point, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 size={15} className="text-cyan-400 shrink-0 mt-0.5" />
                    <span className="text-xs text-slate-300">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA button */}
            <div className="flex flex-col gap-2">
              <button
                id="btn-video-modal-whatsapp"
                onClick={handleWhatsAppFromVideo}
                className="w-full py-3.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2.5 shadow-[0_4px_15px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
              >
                <MessageCircle size={17} className="text-slate-950 fill-slate-950/20" />
                <span>CONVERSAR SOBRE MEU PROJETO</span>
              </button>

              <button
                id="btn-video-modal-back-to-home"
                onClick={() => {
                  onClose();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Home size={14} className="text-cyan-400" />
                <span>Voltar para a Página Principal</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
