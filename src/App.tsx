import React, { useState } from 'react';
import { defaultProfile } from './data/profileData';
import { ProfileData, PortfolioProject, ServiceItem } from './types';
import { Header } from './components/Header';
import { HeroProfile } from './components/HeroProfile';
import { ContactGrid } from './components/ContactGrid';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { VideoSection } from './components/VideoSection';
import { FinalCTA } from './components/FinalCTA';
import { SaveContactSection } from './components/SaveContactSection';
import { ShareSection } from './components/ShareSection';
import { QRCodeSection } from './components/QRCodeSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { ServiceModal } from './components/ServiceModal';
import { VideoModal } from './components/VideoModal';
import { ShareModal } from './components/ShareModal';
import { ClientSwitcherModal } from './components/ClientSwitcherModal';
import { FloatingNav } from './components/FloatingNav';
import { Toast, ToastMessage } from './components/Toast';

export default function App() {
  const [profile, setProfile] = useState<ProfileData>(() => {
    try {
      const savedCustomAvatar = localStorage.getItem('aj_custom_avatar');
      if (savedCustomAvatar) {
        return {
          ...defaultProfile,
          personal: {
            ...defaultProfile.personal,
            avatarUrl: savedCustomAvatar
          }
        };
      }
    } catch {
      // ignore
    }
    return defaultProfile;
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const handleUpdateAvatar = (newAvatarUrl: string) => {
    try {
      localStorage.setItem('aj_custom_avatar', newAvatarUrl);
    } catch {
      // ignore storage quota error if image is very large
    }
    setProfile((prev) => ({
      ...prev,
      personal: {
        ...prev.personal,
        avatarUrl: newAvatarUrl
      }
    }));
    addToast('Foto do perfil atualizada!', 'A foto foi aplicada ao cartão.', 'success');
  };
  
  // Modals state
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);

  // Add toast notification helper
  const addToast = (text: string, subtext?: string, type: 'success' | 'info' | 'error' = 'success') => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastMessage = { id, text, subtext, type };
    setToasts((prev) => [...prev, newToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // WhatsApp open helper
  const handleOpenWhatsApp = (customMessage?: string) => {
    const cleanNumber = profile.contact.whatsappNumber.replace(/[^\d]/g, '');
    const message = customMessage || profile.contact.whatsappMessage;
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${cleanNumber}&text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  // Scroll to portfolio
  const handleScrollToPortfolio = () => {
    const elem = document.getElementById('portfolio');
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#020617] text-slate-100 flex flex-col items-center justify-start overflow-x-hidden selection:bg-cyan-500 selection:text-slate-950 font-sans">
      {/* Cinematic Background Light Effects */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Top ambient electric glow */}
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[550px] h-[550px] bg-cyan-600/10 rounded-full blur-[140px]" />
        
        {/* Mid-section ambient deep blue glow */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[160px]" />
        
        {/* Bottom ambient teal-cyan glow */}
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px]" />

        {/* Subtle grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.4) 1px, transparent 0)`,
            backgroundSize: '28px 28px'
          }}
        />
      </div>

      {/* Main Container framed for smartphone view and responsive desktop */}
      <div className="w-full max-w-md mx-auto min-h-screen flex flex-col relative sm:border-x sm:border-white/10 sm:shadow-[0_0_80px_rgba(0,0,0,0.9)] bg-[#020617]/95 backdrop-blur-md">
        {/* Header */}
        <Header
          profile={profile}
          onOpenShare={() => setIsShareModalOpen(true)}
          onOpenProfilePicker={() => setIsSwitcherOpen(true)}
        />

        {/* 1. Primeira Tela (Hero Profile) */}
        <HeroProfile
          profile={profile}
          onOpenWhatsApp={() => handleOpenWhatsApp()}
          onUpdateAvatar={handleUpdateAvatar}
        />

        {/* 2. Conecte-se (Contact Buttons Grid) */}
        <ContactGrid
          profile={profile}
          onOpenWhatsApp={() => handleOpenWhatsApp()}
          onOpenPortfolio={handleScrollToPortfolio}
        />

        {/* 3. Sobre Mim */}
        <AboutSection
          profile={profile}
        />

        {/* 4. Serviços */}
        <ServicesSection
          services={profile.services}
          onSelectService={(service) => setSelectedService(service)}
        />

        {/* 5. Portfólio */}
        <PortfolioSection
          projects={profile.portfolio}
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenAllProjects={() => {
            if (profile.portfolio.length > 0) {
              setSelectedProject(profile.portfolio[0]);
            }
          }}
        />

        {/* 6. Conheça Meu Trabalho (Vídeo) */}
        <VideoSection
          profile={profile}
          onOpenVideoModal={() => setIsVideoModalOpen(true)}
        />

        {/* 7. CTA Final (Vamos Conversar?) */}
        <FinalCTA
          profile={profile}
          onOpenWhatsApp={() => handleOpenWhatsApp()}
        />

        {/* 8. Salvar Meu Contato (.vcf) */}
        <SaveContactSection
          profile={profile}
          onSuccessToast={(msg, sub) => addToast(msg, sub, 'success')}
        />

        {/* 9. Compartilhar Cartão */}
        <ShareSection
          profile={profile}
          onOpenShareModal={() => setIsShareModalOpen(true)}
          onSuccessToast={(msg, sub) => addToast(msg, sub, 'info')}
        />

        {/* 10. QR Code */}
        <QRCodeSection
          profile={profile}
          onSuccessToast={(msg, sub) => addToast(msg, sub, 'info')}
        />

        {/* 11. Rodapé */}
        <Footer
          profile={profile}
        />
      </div>

      {/* Interactive Modals */}
      <ProjectModal
        project={selectedProject}
        profile={profile}
        onClose={() => setSelectedProject(null)}
        onOpenWhatsApp={(msg) => {
          setSelectedProject(null);
          handleOpenWhatsApp(msg);
        }}
      />

      <ServiceModal
        service={selectedService}
        profile={profile}
        onClose={() => setSelectedService(null)}
        onOpenWhatsApp={(msg) => {
          setSelectedService(null);
          handleOpenWhatsApp(msg);
        }}
      />

      <VideoModal
        isOpen={isVideoModalOpen}
        profile={profile}
        onClose={() => setIsVideoModalOpen(false)}
        onOpenWhatsApp={(msg) => {
          setIsVideoModalOpen(false);
          handleOpenWhatsApp(msg);
        }}
      />

      <ShareModal
        isOpen={isShareModalOpen}
        profile={profile}
        onClose={() => setIsShareModalOpen(false)}
        onSuccessToast={(msg, sub) => addToast(msg, sub, 'info')}
      />

      <ClientSwitcherModal
        isOpen={isSwitcherOpen}
        currentProfile={profile}
        onSelectProfile={(newProf) => {
          setProfile(newProf);
          addToast(`Perfil carregado: ${newProf.personal.firstName} ${newProf.personal.lastName}`, 'Modelo de cliente ativo');
        }}
        onUpdateProfile={(updatedProf) => {
          setProfile(updatedProf);
          addToast('Dados do cartão atualizados com sucesso!');
        }}
        onClose={() => setIsSwitcherOpen(false)}
      />

      {/* Floating Bottom Quick Nav / Return to Menu Bar */}
      <FloatingNav onOpenWhatsApp={() => handleOpenWhatsApp()} />

      {/* Floating Global Toasts */}
      <Toast toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
