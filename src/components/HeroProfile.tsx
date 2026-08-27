import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { MessageCircle, ChevronDown, Camera } from 'lucide-react';
import { ProfileData } from '../types';

interface HeroProfileProps {
  profile: ProfileData;
  onOpenWhatsApp: () => void;
  onUpdateAvatar?: (url: string) => void;
}

export const HeroProfile: React.FC<HeroProfileProps> = ({ profile, onOpenWhatsApp, onUpdateAvatar }) => {
  const { personal, brand } = profile;
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && onUpdateAvatar) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          onUpdateAvatar(event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const scrollToNext = () => {
    const elem = document.getElementById('conecte-se');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="primeira-tela"
      className="relative pt-6 pb-10 px-4 flex flex-col items-center text-center overflow-hidden"
    >
      {/* Background ambient radial lighting */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-44 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* 1 & 2. Logo AJ with fade + scale */}
      <motion.div
        initial={{ opacity: 0, scale: 0.75 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mb-6 flex flex-col items-center"
      >
        <div className="relative flex flex-col items-center">
          <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center font-bold text-3xl text-slate-950 font-brand shadow-[0_0_20px_rgba(6,182,212,0.5)] mb-1">
            {brand.logoInitials}
          </div>
          <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase">
            {brand.logoSubtext}
          </span>
        </div>
      </motion.div>

      {/* 3. Avatar with fade-in + smooth zoom & glowing cyan orbital ring */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative mb-5"
      >
        {/* Outer Glow & Orbital Ring */}
        <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full border-2 border-cyan-400 p-1 shadow-[0_0_20px_rgba(34,211,238,0.35)] relative group">
          <div className="w-full h-full rounded-full bg-slate-800 overflow-hidden relative">
            <img
              src={personal.avatarUrl}
              alt={`${personal.firstName} ${personal.lastName}`}
              className="w-full h-full object-cover filter brightness-105 contrast-105"
              loading="eager"
            />
            {onUpdateAvatar && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-[10px] font-semibold cursor-pointer"
                title="Clique para carregar a sua foto do computador"
              >
                <Camera size={18} className="mb-0.5 text-cyan-300" />
                <span>Trocar foto</span>
              </button>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />

          {/* Quick upload camera button */}
          {onUpdateAvatar && (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="absolute top-0 right-0 w-7 h-7 rounded-full bg-[#0f172a] hover:bg-cyan-500 hover:text-slate-950 text-cyan-400 border border-cyan-500/40 flex items-center justify-center transition-all shadow-md cursor-pointer"
              title="Carregar foto personalizada"
              aria-label="Carregar foto personalizada"
            >
              <Camera size={13} />
            </button>
          )}

          {/* Online / Active status badge */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.7, type: 'spring' }}
            className="absolute bottom-0 right-1 flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-950 border border-cyan-500/50 shadow-md backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-[9px] font-semibold text-slate-200 tracking-wide">Online</span>
          </motion.div>
        </div>
      </motion.div>

      {/* 4. Name with slide up */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="mb-1.5"
      >
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          {personal.firstName} {personal.lastName}
        </h1>
      </motion.div>

      {/* 5. Role / Profession */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mb-2 max-w-xs sm:max-w-sm"
      >
        <p className="text-cyan-400 font-medium text-sm tracking-wide">
          {personal.role}
        </p>
      </motion.div>

      {/* 6. Professional Phrase / Tagline */}
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.65 }}
        className="text-slate-400 text-center text-xs mt-1 px-4 italic leading-relaxed max-w-xs mb-6"
      >
        "{personal.tagline}"
      </motion.p>

      {/* 7. Main CTA Button (Falar no WhatsApp) */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-xs"
      >
        <motion.button
          id="hero-whatsapp-main-cta"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpenWhatsApp}
          className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2.5 transition-all shadow-[0_4px_15px_rgba(6,182,212,0.4)] cursor-pointer group"
        >
          <MessageCircle size={18} className="text-slate-950 fill-slate-950/20" />
          <span>FALAR NO WHATSAPP</span>
        </motion.button>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.6 }}
        onClick={scrollToNext}
        className="mt-8 flex flex-col items-center gap-1 cursor-pointer group"
      >
        <span className="text-[11px] text-slate-500 group-hover:text-cyan-400 transition-colors uppercase tracking-widest font-medium">
          Role para conhecer mais
        </span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="text-cyan-400/70 group-hover:text-cyan-300"
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
};
