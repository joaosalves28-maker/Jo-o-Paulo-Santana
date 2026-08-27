import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, MessageCircle } from 'lucide-react';
import { ProfileData } from '../types';
import { BackToMenuButton } from './BackToMenuButton';

interface FinalCTAProps {
  profile: ProfileData;
  onOpenWhatsApp: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ profile, onOpenWhatsApp }) => {
  const { cta } = profile;

  return (
    <section id="cta-final" className="py-6 px-4 max-w-md mx-auto w-full text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-6 sm:p-8 rounded-[32px] bg-gradient-to-br from-cyan-950/40 to-slate-950 border border-cyan-500/20 backdrop-blur-xl shadow-sm flex flex-col items-center"
      >
        {/* Floating Chat Icon */}
        <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-3 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
          <MessageSquare size={22} className="text-cyan-400" />
        </div>

        {/* Title */}
        <h2 className="text-xl font-bold text-white uppercase tracking-wider font-heading mb-2">
          Vamos Conversar?
        </h2>

        {/* Description */}
        <p className="text-xs text-slate-300 max-w-xs leading-relaxed mb-6 font-normal">
          {cta.description}
        </p>

        {/* Big WhatsApp Button */}
        <motion.button
          id="final-whatsapp-cta-btn"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={onOpenWhatsApp}
          className="w-full py-4 px-6 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs tracking-wider uppercase shadow-[0_4px_15px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2.5 transition-all cursor-pointer min-h-[50px]"
        >
          <MessageCircle size={18} className="text-slate-950 fill-slate-950/20" />
          <span className="font-bold">{cta.buttonText}</span>
        </motion.button>
      </motion.div>

      {/* Back to main page button */}
      <BackToMenuButton id="final-cta-bottom-btn" label="Voltar para a Página Principal" variant="banner" />
    </section>
  );
};
