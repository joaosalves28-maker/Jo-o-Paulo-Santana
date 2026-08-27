import React from 'react';
import { motion } from 'motion/react';
import { 
  MessageCircle, 
  Instagram, 
  Linkedin, 
  Phone, 
  Mail, 
  Globe, 
  Briefcase, 
  MapPin 
} from 'lucide-react';
import { ProfileData } from '../types';
import { BackToMenuButton } from './BackToMenuButton';

interface ContactGridProps {
  profile: ProfileData;
  onOpenWhatsApp: () => void;
  onOpenPortfolio: () => void;
}

export const ContactGrid: React.FC<ContactGridProps> = ({ 
  profile, 
  onOpenWhatsApp, 
  onOpenPortfolio 
}) => {
  const { contact } = profile;

  const contactButtons = [
    {
      id: 'btn-whatsapp',
      label: 'WhatsApp',
      icon: MessageCircle,
      action: onOpenWhatsApp,
      color: 'text-emerald-400',
      glow: 'group-hover:border-emerald-500/50 group-hover:shadow-[0_0_15px_rgba(16,185,129,0.25)]',
      bgGlow: 'bg-emerald-500/10'
    },
    {
      id: 'btn-instagram',
      label: 'Instagram',
      icon: Instagram,
      url: contact.instagramUrl,
      color: 'text-pink-400',
      glow: 'group-hover:border-pink-500/50 group-hover:shadow-[0_0_15px_rgba(244,114,182,0.25)]',
      bgGlow: 'bg-pink-500/10'
    },
    {
      id: 'btn-linkedin',
      label: 'LinkedIn',
      icon: Linkedin,
      url: contact.linkedinUrl,
      color: 'text-sky-400',
      glow: 'group-hover:border-sky-500/50 group-hover:shadow-[0_0_15px_rgba(56,189,248,0.25)]',
      bgGlow: 'bg-sky-500/10'
    },
    {
      id: 'btn-phone',
      label: 'Telefone',
      icon: Phone,
      url: `tel:${contact.phone.replace(/[^\d+]/g, '')}`,
      color: 'text-cyan-400',
      glow: 'group-hover:border-cyan-500/50 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.25)]',
      bgGlow: 'bg-cyan-500/10'
    },
    {
      id: 'btn-email',
      label: 'E-mail',
      icon: Mail,
      url: `mailto:${contact.email}?subject=Contato%20via%20Cart%C3%A3o%20Digital%20AJ`,
      color: 'text-blue-400',
      glow: 'group-hover:border-blue-500/50 group-hover:shadow-[0_0_15px_rgba(59,130,246,0.25)]',
      bgGlow: 'bg-blue-500/10'
    },
    {
      id: 'btn-site',
      label: 'Site',
      icon: Globe,
      url: contact.websiteUrl,
      color: 'text-indigo-400',
      glow: 'group-hover:border-indigo-500/50 group-hover:shadow-[0_0_15px_rgba(99,102,241,0.25)]',
      bgGlow: 'bg-indigo-500/10'
    },
    {
      id: 'btn-portfolio',
      label: 'Portfólio',
      icon: Briefcase,
      action: onOpenPortfolio,
      color: 'text-cyan-300',
      glow: 'group-hover:border-cyan-400/50 group-hover:shadow-[0_0_15px_rgba(6,182,212,0.3)]',
      bgGlow: 'bg-cyan-500/10'
    },
    {
      id: 'btn-location',
      label: 'Localização',
      icon: MapPin,
      url: contact.googleMapsUrl,
      color: 'text-teal-400',
      glow: 'group-hover:border-teal-500/50 group-hover:shadow-[0_0_15px_rgba(20,184,166,0.25)]',
      bgGlow: 'bg-teal-500/10'
    }
  ];

  return (
    <section id="conecte-se" className="py-6 px-4 max-w-md mx-auto w-full">
      {/* Section Divider / Title */}
      <div className="flex items-center justify-center gap-3 mb-5">
        <div className="h-[1px] w-12 bg-gradient-to-r from-transparent to-cyan-500/60" />
        <h3 className="text-xs font-bold tracking-[0.25em] text-cyan-400 uppercase font-heading">
          CONECTE-SE
        </h3>
        <div className="h-[1px] w-12 bg-gradient-to-l from-transparent to-cyan-500/60" />
      </div>

      {/* Grid of 8 Quick Action Buttons */}
      <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
        {contactButtons.map((btn, index) => {
          const IconComponent = btn.icon;
          const isButton = !!btn.action;

          const content = (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="group flex flex-col items-center justify-center p-3 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-cyan-400/40 backdrop-blur-md transition-all cursor-pointer min-h-[78px] shadow-sm"
            >
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-1.5 transition-transform group-hover:scale-110">
                <IconComponent size={18} className="text-cyan-400" />
              </div>
              <span className="text-[9px] uppercase tracking-wider text-slate-300 group-hover:text-white transition-colors text-center truncate max-w-full font-medium">
                {btn.label}
              </span>
            </motion.div>
          );

          if (isButton) {
            return (
              <button
                key={btn.id}
                id={btn.id}
                onClick={btn.action}
                className="w-full text-left focus:outline-none"
                aria-label={btn.label}
              >
                {content}
              </button>
            );
          }

          return (
            <a
              key={btn.id}
              id={btn.id}
              href={btn.url}
              target={btn.url?.startsWith('http') ? '_blank' : undefined}
              rel={btn.url?.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="w-full text-left focus:outline-none block"
              aria-label={btn.label}
            >
              {content}
            </a>
          );
        })}
      </div>

      {/* Back to main page button */}
      <BackToMenuButton id="contact-grid-back-to-menu-btn" label="Voltar para a Página Principal" variant="banner" />
    </section>
  );
};
