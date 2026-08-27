import React from 'react';
import { motion } from 'motion/react';
import { ChevronUp, Home, ArrowUp, Menu } from 'lucide-react';

interface BackToMenuButtonProps {
  label?: string;
  variant?: 'subtle' | 'pill' | 'banner' | 'inline' | 'floating';
  className?: string;
  id?: string;
}

export const BackToMenuButton: React.FC<BackToMenuButtonProps> = ({
  label = 'Voltar para a Página Principal',
  variant = 'banner',
  className = '',
  id
}) => {
  const handleScrollToMenu = () => {
    const header = document.getElementById('primeira-tela') || document.querySelector('header');
    if (header) {
      header.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (variant === 'subtle') {
    return (
      <motion.button
        id={id}
        whileHover={{ scale: 1.05, y: -1 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleScrollToMenu}
        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold text-slate-300 hover:text-cyan-300 bg-cyan-950/40 hover:bg-cyan-900/60 border border-cyan-500/30 transition-all cursor-pointer shadow-sm ${className}`}
        title="Voltar para a página principal"
      >
        <Home size={12} className="text-cyan-400" />
        <span>{label}</span>
      </motion.button>
    );
  }

  if (variant === 'pill') {
    return (
      <motion.button
        id={id}
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleScrollToMenu}
        className={`py-2 px-4 rounded-full bg-white/[0.05] hover:bg-cyan-500/10 border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm ${className}`}
      >
        <Home size={14} className="text-cyan-400" />
        <span>{label}</span>
        <ChevronUp size={14} className="text-slate-400" />
      </motion.button>
    );
  }

  if (variant === 'inline') {
    return (
      <motion.button
        id={id}
        whileHover={{ scale: 1.03, x: -2 }}
        whileTap={{ scale: 0.96 }}
        onClick={handleScrollToMenu}
        className={`flex items-center justify-center gap-2 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition-colors py-2 cursor-pointer ${className}`}
      >
        <ArrowUp size={14} className="text-cyan-400" />
        <span>{label}</span>
      </motion.button>
    );
  }

  // Default: 'banner' - high-visibility, elegant full-width button
  return (
    <div className={`pt-4 pb-2 w-full flex justify-center ${className}`}>
      <motion.button
        id={id}
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleScrollToMenu}
        className="w-full max-w-sm py-2.5 px-4 rounded-2xl bg-gradient-to-r from-cyan-950/30 via-slate-900 to-cyan-950/30 hover:from-cyan-900/50 hover:via-slate-800 hover:to-cyan-900/50 border border-cyan-500/30 hover:border-cyan-400/60 text-slate-200 hover:text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-md group"
      >
        <div className="w-6 h-6 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center group-hover:scale-110 transition-transform">
          <Home size={13} className="text-cyan-400" />
        </div>
        <span className="tracking-wide">{label}</span>
        <ChevronUp size={14} className="text-cyan-400 group-hover:-translate-y-0.5 transition-transform" />
      </motion.button>
    </div>
  );
};
