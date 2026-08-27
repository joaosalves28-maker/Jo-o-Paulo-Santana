import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import QRCode from 'qrcode';
import { Copy, Check, QrCode as QrIcon, Download } from 'lucide-react';
import { ProfileData } from '../types';
import { BackToMenuButton } from './BackToMenuButton';

interface QRCodeSectionProps {
  profile: ProfileData;
  onSuccessToast: (msg: string, subtext?: string) => void;
}

export const QRCodeSection: React.FC<QRCodeSectionProps> = ({ 
  profile, 
  onSuccessToast 
}) => {
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const displayUrl = `ajdigital.com.br/${profile.slug}`;
  const actualTargetUrl = typeof window !== 'undefined' ? window.location.href : `https://${displayUrl}`;

  useEffect(() => {
    // Generate QR Code with high quality and dark border
    QRCode.toDataURL(
      actualTargetUrl,
      {
        width: 320,
        margin: 2,
        color: {
          dark: '#030712',
          light: '#FFFFFF'
        },
        errorCorrectionLevel: 'H'
      },
      (err, url) => {
        if (!err && url) {
          setQrDataUrl(url);
        }
      }
    );
  }, [actualTargetUrl, profile.slug]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(actualTargetUrl);
      setCopied(true);
      onSuccessToast('Link copiado!', displayUrl);
      setTimeout(() => setCopied(false), 2500);
    } catch (e) {
      onSuccessToast('Link para copiar:', displayUrl);
    }
  };

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `qrcode_${profile.slug}_ajdigital.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onSuccessToast('QR Code baixado!', 'Salvo como imagem PNG');
  };

  return (
    <section id="secao-qrcode" className="py-6 px-4 max-w-md mx-auto w-full text-center">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs font-black text-cyan-400 uppercase tracking-[0.2em] font-heading">
          Acesso Instantâneo
        </h2>
        <div className="flex items-center gap-2">
          <BackToMenuButton variant="subtle" id="qrcode-btn-menu-header" label="Menu" />
          <div className="h-[1px] w-12 bg-white/10" />
        </div>
      </div>

      {/* QR Code Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="p-6 rounded-[28px] bg-white/[0.04] border border-white/10 backdrop-blur-md shadow-sm flex flex-col items-center"
      >
        <p className="text-xs text-slate-300 mb-4 max-w-xs">
          Aponte a câmera do seu smartphone para escanear e salvar este perfil instantaneamente.
        </p>

        {/* Glowing QR Frame */}
        <div className="relative p-3 rounded-2xl bg-white shadow-[0_0_25px_rgba(6,182,212,0.35)] border-2 border-cyan-400 mb-4 group">
          {qrDataUrl ? (
            <img
              src={qrDataUrl}
              alt={`QR Code para ${displayUrl}`}
              className="w-44 h-44 sm:w-52 sm:h-52 rounded-lg object-contain"
            />
          ) : (
            <div className="w-44 h-44 sm:w-52 sm:h-52 bg-slate-100 flex items-center justify-center text-slate-800">
              <QrIcon size={44} className="animate-pulse" />
            </div>
          )}

          {/* AJ logo watermark in QR Center */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-lg bg-slate-950 border border-cyan-400 flex items-center justify-center shadow-lg pointer-events-none">
            <span className="font-brand font-black text-xs text-cyan-400">
              {profile.brand.logoInitials}
            </span>
          </div>
        </div>

        {/* URL Pill with Copy Icon */}
        <div className="w-full flex items-center justify-between gap-2 p-2.5 px-4 rounded-xl bg-black/40 border border-white/10 text-slate-300 shadow-inner">
          <span className="text-xs font-mono text-cyan-300 truncate select-all">
            {displayUrl}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              id="btn-copy-qrcode-url"
              onClick={handleCopyLink}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 border border-white/10 transition-colors"
              title="Copiar URL"
              aria-label="Copiar URL do cartão"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
            </button>
            <button
              id="btn-download-qrcode-img"
              onClick={handleDownloadQR}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-300 border border-white/10 transition-colors"
              title="Baixar imagem do QR Code"
              aria-label="Baixar imagem do QR Code"
            >
              <Download size={14} />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Back to main page button */}
      <BackToMenuButton id="qrcode-section-bottom-btn" label="Voltar para a Página Principal" variant="banner" />
    </section>
  );
};
