import React from 'react';
import { motion } from 'motion/react';
import { 
  Brain, 
  Cog, 
  Layout, 
  BarChart3, 
  Bot, 
  Users, 
  ChevronRight 
} from 'lucide-react';
import { ServiceItem } from '../types';
import { BackToMenuButton } from './BackToMenuButton';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (service: ServiceItem) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ 
  services, 
  onSelectService 
}) => {
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Brain':
        return <Brain size={22} className="text-cyan-400" />;
      case 'Cog':
        return <Cog size={22} className="text-sky-400" />;
      case 'Layout':
        return <Layout size={22} className="text-blue-400" />;
      case 'BarChart3':
        return <BarChart3 size={22} className="text-teal-400" />;
      case 'Bot':
        return <Bot size={22} className="text-cyan-300" />;
      case 'Users':
        return <Users size={22} className="text-indigo-400" />;
      default:
        return <Brain size={22} className="text-cyan-400" />;
    }
  };

  return (
    <section id="servicos" className="py-6 px-4 max-w-md mx-auto w-full">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-black text-cyan-400 uppercase tracking-[0.2em] font-heading">
          Serviços Especializados
        </h2>
        <div className="flex items-center gap-2">
          <BackToMenuButton variant="subtle" id="services-btn-menu-header" label="Menu" />
          <div className="h-[1px] w-12 bg-white/10" />
        </div>
      </div>

      {/* Services Grid (2-columns in mobile and compact view) */}
      <div className="grid grid-cols-2 gap-2.5">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectService(service)}
            id={`service-card-${service.id}`}
            className="group p-3.5 rounded-2xl bg-slate-900/80 hover:bg-cyan-950/30 border border-white/5 hover:border-cyan-500/30 backdrop-blur-md transition-all cursor-pointer shadow-sm flex flex-col justify-between"
          >
            <div>
              <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 mb-2 group-hover:scale-105 transition-transform">
                {getServiceIcon(service.iconName)}
              </div>
              <h3 className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors font-heading truncate mb-1">
                {service.title}
              </h3>
              <p className="text-[10px] text-slate-400 leading-snug line-clamp-2">
                {service.shortDesc}
              </p>
            </div>

            <div className="mt-3 pt-2 border-t border-white/5 flex items-center justify-between text-[10px] font-semibold text-cyan-400 group-hover:text-cyan-300">
              <span>Detalhes</span>
              <ChevronRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Back to main page button */}
      <BackToMenuButton id="services-section-bottom-btn" label="Voltar para a Página Principal" variant="banner" />
    </section>
  );
};

