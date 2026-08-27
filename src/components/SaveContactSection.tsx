import React from 'react';
import { motion } from 'motion/react';
import { UserCheck, Download, Sparkles } from 'lucide-react';
import { ProfileData } from '../types';
import { downloadVCard } from '../utils/vcard';
import { BackToMenuButton } from './BackToMenuButton';

interface SaveContactSectionProps {
  profile: ProfileData;
  onSuccessToast: (msg: string, subtext?: string) => void;
}

export const SaveContactSection: React.FC<SaveContactSectionProps> = ({ 
  profile, 
  onSuccessToast 
}) => {
  const [isSaving, setIsSaving] = React.useState(false);

  const handleSaveContact = () => {
    setIsSaving(true);
    const success = downloadVCard(profile);
    if (success) {
      onSuccessToast(
        'Contato salvo com sucesso!',
        'Arquivo .vcf gerado. Abra para adicionar à sua agenda.'
      );
    } else {
      onSuccessToast('Erro ao baixar contato', 'Tente novamente.');
    }
    setTimeout(() => setIsSaving(false), 1200);
  };

  return (
    <section id="salvar-contato" className="py-3 px-4 max-w-md mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-5 rounded-[24px] bg-white/[0.04] border border-white/10 backdrop-blur-md transition-all shadow-sm flex flex-col gap-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 text-cyan-400">
            <UserCheck size={20} />
          </div>
          <div>
            <h3 className="text-xs font-bold text-white font-heading uppercase tracking-wider">
              Salvar Meu Contato
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Adicione à sua agenda telefônica em 1 toque (.vcf).
            </p>
          </div>
        </div>

        <motion.button
          id="btn-salvar-contato-vcf"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={handleSaveContact}
          disabled={isSaving}
          className="w-full py-3.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer"
        >
          {isSaving ? (
            <>
              <Sparkles size={15} className="text-cyan-400 animate-spin" />
              <span>GERANDO CARTÃO VCF...</span>
            </>
          ) : (
            <>
              <Download size={15} className="text-cyan-400" />
              <span>SALVAR CONTATO</span>
            </>
          )}
        </motion.button>
      </motion.div>

      {/* Back to main page button */}
      <BackToMenuButton id="save-contact-bottom-btn" label="Voltar para a Página Principal" variant="banner" />
    </section>
  );
};
