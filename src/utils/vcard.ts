import confetti from 'canvas-confetti';
import { ProfileData } from '../types';

/**
 * Generates an RFC 6350 compliant vCard 3.0 string
 */
export function generateVCardString(profile: ProfileData): string {
  const { personal, contact, brand } = profile;
  const fullName = `${personal.firstName} ${personal.lastName}`;

  // Clean phone numbers for TEL field
  const cleanPhone = contact.phone.replace(/[^\d+]/g, '');
  const cleanWhatsApp = contact.whatsappNumber.replace(/[^\d+]/g, '');

  const vcardLines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${personal.lastName};${personal.firstName};;;`,
    `FN:${fullName}`,
    `ORG:${brand.name}`,
    `TITLE:${personal.role}`,
    `TEL;TYPE=CELL,VOICE:${cleanWhatsApp || cleanPhone}`,
    `TEL;TYPE=WORK,VOICE:${cleanPhone || cleanWhatsApp}`,
    `EMAIL;TYPE=WORK,INTERNET:${contact.email}`,
    `URL;TYPE=WORK:${contact.websiteUrl}`,
    `URL;TYPE=INSTAGRAM:${contact.instagramUrl}`,
    `URL;TYPE=LINKEDIN:${contact.linkedinUrl}`,
    `ADR;TYPE=WORK:;;${contact.address};;;;`,
    `NOTE:${personal.tagline} - ${brand.name} | ${brand.tagline}`,
    `REV:${new Date().toISOString()}`,
    'END:VCARD'
  ];

  return vcardLines.join('\r\n');
}

/**
 * Initiates the download of a .vcf file in the browser
 */
export function downloadVCard(profile: ProfileData): boolean {
  try {
    const vcardData = generateVCardString(profile);
    const blob = new Blob([vcardData], { type: 'text/vcard;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    const sanitizedFileName = `${profile.personal.firstName}_${profile.personal.lastName}_AJ_Digital.vcf`
      .toLowerCase()
      .replace(/\s+/g, '_');
    link.setAttribute('download', sanitizedFileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    // Trigger celebration confetti
    triggerCelebrationConfetti();
    return true;
  } catch (error) {
    console.error('Erro ao gerar vCard:', error);
    return false;
  }
}

/**
 * Triggers interactive celebratory confetti on contact save / major action
 */
export function triggerCelebrationConfetti() {
  try {
    // Left burst
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ['#00D2FF', '#0070F3', '#38BDF8', '#FFFFFF', '#60A5FA']
    });
    // Right burst
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ['#00D2FF', '#0070F3', '#38BDF8', '#FFFFFF', '#60A5FA']
    });
  } catch (err) {
    // Ignore if canvas is not supported
  }
}
