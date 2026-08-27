import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, Check, MessageCircle, Linkedin, Send, Mail, Globe, Home } from 'lucide-react';
import { ProfileData } from '../types';

interface ShareModalProps {
  isOpen: boolean;
  profile: ProfileData;
  onClose: () => void;
  onSuccessToast: (msg: string, subtext?: string) => void;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  profile,
  onClose,
  onSuccessToast
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : `https://ajdigital.com.br/${profile.slug}`;
  const shareText = `Conheça o cartão digital de ${profile.personal.firstName} ${profile.personal.lastName} (${profile.personal.role}) da ${profile.brand.name}:`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      onSuccessToast('Link copiado para a área de transferência!');
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      onSuccessToast('Link copiado!');
    }
  };

  const shareOptions = [
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10 hover:bg-emerald-500/20 border-emerald-500/30',
      url: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${currentUrl}`)}`
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      color: 'text-sky-400',
      bg: 'bg-sky-500/10 hover:bg-sky-500/20 border-sky-500/30',
      url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}`
    },
    {
      name: 'Telegram',
      icon: Send,
      color: 'text-blue-400',
      bg: 'bg-blue-500/10 hover:bg-blue-500/20 border-blue-500/30',
      url: `https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`
    },
    {
      name: 'E-mail',
      icon: Mail,
      color: 'text-cyan-400',
      bg: 'bg-cyan-500/10 hover:bg-cyan-500/20 border-cyan-500/30',
      url: `mailto:?subject=${encodeURIComponent(`Cartão Digital: ${profile.personal.firstName} ${profile.personal.lastName}`)}&body=${encodeURIComponent(`${shareText}\n\n${currentUrl}`)}`
    }
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-sm rounded-[28px] bg-[#0f172a] border border-white/10 p-5 sm:p-6 shadow-2xl text-slate-100"
        >
          {/* Close */}
          <button
            id="btn-close-share-modal"
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-white/10"
            aria-label="Fechar"
          >
            <X size={16} />
          </button>

          <h3 className="text-base font-bold text-white font-heading mb-1">
            Compartilhar Cartão
          </h3>
          <p className="text-xs text-slate-400 mb-5">
            Envie este cartão digital para clientes ou contatos.
          </p>

          {/* Social Share grid */}
          <div className="grid grid-cols-4 gap-2.5 mb-5">
            {shareOptions.map((opt, i) => {
              const Icon = opt.icon;
              return (
                <a
                  key={i}
                  href={opt.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center p-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/40 transition-all group"
                >
                  <Icon size={20} className="text-cyan-400 mb-1 group-hover:scale-110 transition-transform" />
                  <span className="text-[10px] font-medium text-slate-300">{opt.name}</span>
                </a>
              );
            })}
          </div>

          {/* Copy URL field */}
          <div className="flex items-center gap-2 p-2 rounded-xl bg-black/40 border border-white/10 mb-4">
            <input
              type="text"
              readOnly
              value={currentUrl}
              className="bg-transparent text-xs text-slate-300 flex-1 px-2 focus:outline-none font-mono truncate"
            />
            <button
              id="btn-modal-copy-url"
              onClick={handleCopyLink}
              className="py-1.5 px-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            >
              {copied ? (
                <>
                  <Check size={13} />
                  <span>Copiado</span>
                </>
              ) : (
                <>
                  <Copy size={13} />
                  <span>Copiar</span>
                </>
              )}
            </button>
          </div>

          {/* Return to home button */}
          <button
            id="btn-modal-share-back-to-home"
            onClick={() => {
              onClose();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            <Home size={14} className="text-cyan-400" />
            <span>Voltar para a Página Principal</span>
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
