import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Check, UserPlus, RefreshCw, Camera, Home } from 'lucide-react';
import { ProfileData } from '../types';
import { alternativeProfiles } from '../data/profileData';

interface ClientSwitcherModalProps {
  isOpen: boolean;
  currentProfile: ProfileData;
  onSelectProfile: (profile: ProfileData) => void;
  onUpdateProfile: (updated: ProfileData) => void;
  onClose: () => void;
}

export const ClientSwitcherModal: React.FC<ClientSwitcherModalProps> = ({
  isOpen,
  currentProfile,
  onSelectProfile,
  onUpdateProfile,
  onClose
}) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'edit'>('presets');
  const [editable, setEditable] = useState<ProfileData>(currentProfile);
  const modalFileInputRef = useRef<HTMLInputElement>(null);

  const handleModalPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setEditable({
            ...editable,
            personal: {
              ...editable.personal,
              avatarUrl: event.target.result as string
            }
          });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isOpen) return null;

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(editable);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-lg rounded-[32px] bg-[#0f172a] border border-white/10 p-5 sm:p-6 shadow-2xl text-slate-100 my-8"
        >
          {/* Close */}
          <button
            id="btn-close-switcher-modal"
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer border border-white/10"
            aria-label="Fechar"
          >
            <X size={16} />
          </button>

          {/* Header */}
          <div className="flex items-center gap-2 mb-1">
            <Sparkles size={18} className="text-cyan-400" />
            <h3 className="text-base font-bold text-white font-heading">
              Motor Replicável de Cartões Digitais
            </h3>
          </div>
          <p className="text-xs text-slate-400 mb-4 leading-relaxed">
            Estrutura centralizada para publicar URLs comerciais personalizadas (ex: <span className="font-mono text-cyan-300">ajdigital.com.br/cliente</span>).
          </p>

          {/* Tabs */}
          <div className="flex rounded-xl bg-black/40 p-1 mb-5 border border-white/10">
            <button
              onClick={() => setActiveTab('presets')}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'presets'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Modelos Prontos
            </button>
            <button
              onClick={() => setActiveTab('edit')}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'edit'
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Editor Rápido de Dados
            </button>
          </div>

          {activeTab === 'presets' ? (
            <div className="flex flex-col gap-3">
              {Object.entries(alternativeProfiles).map(([key, prof]) => {
                const isSelected = currentProfile.id === prof.id;
                return (
                  <div
                    key={key}
                    onClick={() => {
                      onSelectProfile(prof);
                      onClose();
                    }}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-cyan-500/10 border-cyan-400/60 shadow-[0_0_15px_rgba(6,182,212,0.15)]'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10 shrink-0">
                        <img
                          src={prof.personal.avatarUrl}
                          alt={prof.personal.firstName}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white truncate">
                            {prof.personal.firstName} {prof.personal.lastName}
                          </h4>
                          <span className="text-[10px] font-mono text-cyan-400 bg-white/5 px-1.5 py-0.5 rounded border border-white/10">
                            /{prof.slug}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 truncate">
                          {prof.personal.role}
                        </p>
                      </div>
                    </div>

                    {isSelected ? (
                      <div className="w-6 h-6 rounded-full bg-cyan-500 text-slate-950 flex items-center justify-center shrink-0">
                        <Check size={14} className="stroke-[3]" />
                      </div>
                    ) : (
                      <span className="text-xs font-semibold text-cyan-400 hover:underline shrink-0">
                        Ativar
                      </span>
                    )}
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  onClose();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="w-full mt-2 py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Home size={14} className="text-cyan-400" />
                <span>Voltar para a Página Principal</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSaveEdit} className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto pr-1">
              {/* Photo Upload & Preview */}
              <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-900/60 border border-white/10">
                <div className="w-14 h-14 rounded-full border-2 border-cyan-400 p-0.5 overflow-hidden shrink-0">
                  <img
                    src={editable.personal.avatarUrl}
                    alt={editable.personal.firstName}
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-bold text-white mb-1">Foto do Perfil</div>
                  <button
                    type="button"
                    onClick={() => modalFileInputRef.current?.click()}
                    className="px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 text-[11px] font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Camera size={13} />
                    <span>Carregar arquivo da foto</span>
                  </button>
                  <input
                    ref={modalFileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleModalPhotoUpload}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] text-slate-400 font-semibold uppercase block mb-1">
                    Primeiro Nome
                  </label>
                  <input
                    type="text"
                    value={editable.personal.firstName}
                    onChange={(e) =>
                      setEditable({
                        ...editable,
                        personal: { ...editable.personal, firstName: e.target.value }
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 font-semibold uppercase block mb-1">
                    Sobrenome (Destaque)
                  </label>
                  <input
                    type="text"
                    value={editable.personal.lastName}
                    onChange={(e) =>
                      setEditable({
                        ...editable,
                        personal: { ...editable.personal, lastName: e.target.value }
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-semibold uppercase block mb-1">
                  Cargo / Especialidade
                </label>
                <input
                  type="text"
                  value={editable.personal.role}
                  onChange={(e) =>
                    setEditable({
                      ...editable,
                      personal: { ...editable.personal, role: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-semibold uppercase block mb-1">
                  Frase de Impacto (Tagline)
                </label>
                <input
                  type="text"
                  value={editable.personal.tagline}
                  onChange={(e) =>
                    setEditable({
                      ...editable,
                      personal: { ...editable.personal, tagline: e.target.value }
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-cyan-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] text-slate-400 font-semibold uppercase block mb-1">
                    WhatsApp (Número com DDI/DDD)
                  </label>
                  <input
                    type="text"
                    value={editable.contact.whatsappNumber}
                    onChange={(e) =>
                      setEditable({
                        ...editable,
                        contact: { ...editable.contact, whatsappNumber: e.target.value }
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-cyan-400 focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-400 font-semibold uppercase block mb-1">
                    E-mail
                  </label>
                  <input
                    type="email"
                    value={editable.contact.email}
                    onChange={(e) =>
                      setEditable({
                        ...editable,
                        contact: { ...editable.contact, email: e.target.value }
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-white focus:border-cyan-400 focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] text-slate-400 font-semibold uppercase block mb-1">
                  Slug URL (ex: joaosantana)
                </label>
                <input
                  type="text"
                  value={editable.slug}
                  onChange={(e) =>
                    setEditable({
                      ...editable,
                      slug: e.target.value
                    })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/10 text-xs text-cyan-300 focus:border-cyan-400 focus:outline-none font-mono"
                />
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-[0_4px_15px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
                >
                  Aplicar Alterações ao Cartão
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/[0.04] hover:bg-white/10 border border-white/10 text-slate-300 hover:text-cyan-300 text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  <Home size={14} className="text-cyan-400" />
                  <span>Voltar para a Página Principal</span>
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
