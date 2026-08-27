import React from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles } from 'lucide-react';
import { ProfileData } from '../types';
import { BackToMenuButton } from './BackToMenuButton';

interface VideoSectionProps {
  profile: ProfileData;
  onOpenVideoModal: () => void;
}

export const VideoSection: React.FC<VideoSectionProps> = ({ profile, onOpenVideoModal }) => {
  const { video } = profile;

  return (
    <section id="video-showcase" className="py-6 px-4 max-w-md mx-auto w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-black text-cyan-400 uppercase tracking-[0.2em] font-heading">
          Conheça Meu Trabalho
        </h2>
        <div className="flex items-center gap-2">
          <BackToMenuButton variant="subtle" id="video-btn-menu-header" label="Menu" />
          <div className="h-[1px] w-12 bg-white/10" />
        </div>
      </div>

      {/* Video Container Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="rounded-[28px] bg-white/[0.04] border border-white/10 overflow-hidden backdrop-blur-md shadow-sm"
      >
        {/* Interactive Video Thumbnail */}
        <div
          onClick={onOpenVideoModal}
          className="relative h-52 sm:h-60 w-full cursor-pointer group overflow-hidden bg-slate-950 flex items-center justify-center"
          id="video-player-thumbnail"
        >
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
          />
          <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />

          {/* Glowing Play Button */}
          <div className="relative z-10">
            <div className="absolute -inset-3 rounded-full bg-cyan-500/30 blur-md group-hover:bg-cyan-400/50 group-hover:blur-lg animate-pulse transition-all" />
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.92 }}
              className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center shadow-[0_4px_20px_rgba(6,182,212,0.6)]"
            >
              <Play size={22} className="text-slate-950 fill-slate-950 ml-0.5" />
            </motion.div>
          </div>

          {/* Duration Badge */}
          <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-lg bg-slate-950/90 border border-white/10 text-[10px] font-mono text-slate-300 backdrop-blur-sm">
            {video.duration}
          </div>

          {/* Quick presentation indicator */}
          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/90 border border-white/10 text-[10px] font-semibold text-cyan-300 backdrop-blur-md flex items-center gap-1.5 shadow-md">
            <Sparkles size={11} className="text-cyan-400" />
            <span>Apresentação Rápida</span>
          </div>
        </div>

        {/* Video Bottom Playback Simulation Bar */}
        <div className="p-3.5 bg-black/40 border-t border-white/5 flex flex-col gap-2">
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>00:00</span>
            <span className="text-[11px] font-sans font-medium text-slate-200 truncate px-2">
              {video.title}
            </span>
            <span>{video.duration}</span>
          </div>

          {/* Interactive progress track */}
          <div
            onClick={onOpenVideoModal}
            className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden cursor-pointer relative group"
          >
            <div className="h-full w-2/5 bg-cyan-400 rounded-full relative">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2.5 bg-white rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Back to main page button */}
      <BackToMenuButton id="video-section-bottom-btn" label="Voltar para a Página Principal" variant="banner" />
    </section>
  );
};
