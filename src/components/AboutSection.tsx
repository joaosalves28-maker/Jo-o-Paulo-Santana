import React from 'react';
import { motion } from 'motion/react';
import { Briefcase, Cpu, TrendingUp, Rocket, Users, Star } from 'lucide-react';
import { ProfileData } from '../types';
import { BackToMenuButton } from './BackToMenuButton';

interface AboutSectionProps {
  profile: ProfileData;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ profile }) => {
  const { personal, metrics, aboutHighlights } = profile;

  const getHighlightIcon = (iconName: string) => {
    switch (iconName) {
      case 'Briefcase':
        return <Briefcase size={16} className="text-cyan-400" />;
      case 'Cpu':
        return <Cpu size={16} className="text-blue-400" />;
      case 'TrendingUp':
        return <TrendingUp size={16} className="text-emerald-400" />;
      default:
        return <Briefcase size={16} className="text-cyan-400" />;
    }
  };

  const getMetricIcon = (iconName: string) => {
    switch (iconName) {
      case 'Rocket':
        return <Rocket size={18} className="text-cyan-400" />;
      case 'Users':
        return <Users size={18} className="text-blue-400" />;
      case 'Star':
        return <Star size={18} className="text-amber-400 fill-amber-400/20" />;
      default:
        return <Rocket size={18} className="text-cyan-400" />;
    }
  };

  return (
    <section id="sobre-mim" className="py-6 px-4 max-w-md mx-auto w-full">
      {/* Section Header with Back to Menu Pill */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-black text-cyan-400 uppercase tracking-[0.2em] font-heading">
          Sobre Mim
        </h2>
        <div className="flex items-center gap-2">
          <BackToMenuButton variant="subtle" id="about-btn-menu-header" label="Menu" />
          <div className="h-[1px] w-12 bg-white/10" />
        </div>
      </div>

      {/* Main Bio Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-5 rounded-[28px] bg-white/[0.04] border border-white/10 backdrop-blur-md mb-4 shadow-sm"
      >
        <div className="flex items-start gap-4">
          <div className="relative shrink-0">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-cyan-400/60 shadow-md">
              <img
                src={personal.avatarUrl}
                alt={personal.firstName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-cyan-500 flex items-center justify-center text-[10px] text-slate-950 font-black">
              ✓
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed font-normal">
              {personal.bioShort}
            </p>
          </div>
        </div>

        {/* Highlight Bullets */}
        <div className="mt-4 pt-4 border-t border-white/10 flex flex-col gap-2">
          {aboutHighlights.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * idx, duration: 0.4 }}
              className="flex items-center gap-3 p-2.5 rounded-xl bg-black/40 border border-white/5"
            >
              <div className="w-7 h-7 rounded-lg bg-cyan-500/10 flex items-center justify-center shrink-0 border border-cyan-500/20">
                {getHighlightIcon(item.iconName)}
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-200 truncate">{item.title}</p>
                <p className="text-[11px] text-slate-400 truncate">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 3 Metric Cards */}
      <div className="grid grid-cols-3 gap-2.5">
        {metrics.map((stat, i) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className="flex flex-col items-center justify-center p-3 rounded-2xl bg-black/40 border border-white/5 text-center shadow-sm"
          >
            <div className="mb-1">{getMetricIcon(stat.iconName)}</div>
            <span className="text-lg font-bold text-cyan-400 tracking-tight">
              {stat.value}
            </span>
            <span className="text-[9px] uppercase tracking-wider text-slate-400 opacity-70 leading-tight mt-0.5">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Back to main page button */}
      <BackToMenuButton id="about-section-bottom-btn" label="Voltar para a Página Principal" variant="banner" />
    </section>
  );
};
