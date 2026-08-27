import React from 'react';
import { motion } from 'motion/react';
import { Share2, Sparkles } from 'lucide-react';
import { ProfileData } from '../types';
import { BackToMenuButton } from './BackToMenuButton';

interface ShareSectionProps {
  profile: ProfileData;
  onOpenShareModal: () => void;
  onSuccessToast: (msg: string, subtext?: string) => void;
}

export const ShareSection: React.FC<ShareSectionProps> = ({ 
  profile, 
  onOpenShareModal,
  onSuccessToast 
}) => {
  const handleShare = async () => {
    const shareData = {
      title: `${profile.personal.firstName} ${profile.personal.lastName} | ${profile.brand.name}`,
      text: `${profile.personal.firstName} ${profile.personal.lastName} - ${profile.personal.role}. Acesse meu cartão digital:`,
      url: window.location.href
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        onSuccessToast('Cartão compartilhado!', 'Obrigado por compartilhar.');
      } catch (err: any) {
        if (err.name !== 'AbortError') {
          onOpenShareModal();
        }
      }
    } else {
      // Fallback modal
      onOpenShareModal();
    }
  };

  return (
    <section id="compartilhar" className="py-3 px-4 max-w-md mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-5 rounded-[24px] bg-white/[0.04] border border-white/10 backdrop-blur-md transition-all shadow-sm flex flex-col gap-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 text-cyan-400">
            <Share2 size={20} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white font-heading uppercase tracking-wider">
              Compartilhar Cartão
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Envie este cartão digital diretamente aos seus contatos.
            </p>
          </div>
        </div>

        <motion.button
          id="btn-compartilhar-cartao"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleShare}
          className="w-full py-3.5 px-4 rounded-xl border border-cyan-400/30 hover:bg-cyan-500/10 text-cyan-400 font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          <Share2 size={15} className="text-cyan-400" />
          <span>COMPARTILHAR</span>
        </motion.button>
      </motion.div>

      {/* Back to main page button */}
      <BackToMenuButton id="share-section-bottom-btn" label="Voltar para a Página Principal" variant="banner" />
    </section>
  );
};
