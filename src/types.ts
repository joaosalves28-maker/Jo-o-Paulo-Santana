export interface ContactLink {
  id: string;
  type: 'whatsapp' | 'instagram' | 'linkedin' | 'phone' | 'email' | 'website' | 'location' | 'portfolio';
  label: string;
  value: string;
  url: string;
  iconName: string;
  badge?: string;
  isPrimary?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  iconName: string;
  features: string[];
  deliverables?: string[];
  gradient?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  imageUrl: string;
  tags: string[];
  metrics?: { label: string; value: string }[];
  clientName?: string;
  deliverableHighlights?: string[];
  demoUrl?: string;
}

export interface MetricStat {
  id: string;
  value: string;
  label: string;
  sublabel?: string;
  iconName: string;
}

export interface AboutHighlight {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface ProfileData {
  id: string;
  slug: string;
  brand: {
    name: string;
    tagline: string;
    logoInitials: string;
    logoSubtext: string;
    slogan: string;
    copyrightText: string;
  };
  personal: {
    firstName: string;
    lastName: string;
    role: string;
    tagline: string;
    bioShort: string;
    bioFull: string;
    avatarUrl: string;
    coverBgGradient?: string;
    locationName: string;
    locationUrl: string;
    yearsOfExperience: string;
  };
  contact: {
    whatsappNumber: string;
    whatsappMessage: string;
    phone: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    linkedinProfile: string;
    linkedinUrl: string;
    websiteUrl: string;
    websiteDisplay: string;
    address: string;
    googleMapsUrl: string;
  };
  metrics: MetricStat[];
  aboutHighlights: AboutHighlight[];
  services: ServiceItem[];
  portfolio: PortfolioProject[];
  video: {
    title: string;
    sectionTitle: string;
    description: string;
    thumbnailUrl: string;
    videoEmbedUrl?: string;
    duration: string;
    bulletPoints: string[];
  };
  cta: {
    title: string;
    description: string;
    buttonText: string;
  };
}
