// Ported from MyUILibrary (shaderCardsData) onto kit tokens.


export interface ShaderFeatureCardItem {
  id: string;
  iconName: 'Star' | 'Zap' | 'Wrench' | 'Sliders' | 'Smartphone' | 'CheckCircle';
  title: string;
  description: string;
  linkText?: string;
  linkHref?: string;
  themeGradient: {
    baseBg: string;
    glow1: string;
    glow2: string;
    borderGlow: string;
    ambientFilter?: string;
  };
}

export const SHADER_FEATURE_CARDS: ShaderFeatureCardItem[] = [
  {
    id: 'card-1',
    iconName: 'Star',
    title: 'Elegant Design',
    description:
      'Beautiful shader effects that enhance your content without overwhelming it. Perfect for modern web experiences.',
    linkText: 'Learn more',
    linkHref: '#',
    themeGradient: {
      baseBg: '#15030e',
      glow1: 'radial-gradient(ellipse 90% 80% at 85% 15%, rgba(225, 29, 72, 0.45) 0%, rgba(136, 19, 55, 0.25) 45%, transparent 75%)',
      glow2: 'radial-gradient(circle at 15% 85%, rgba(159, 18, 57, 0.35) 0%, transparent 60%)',
      borderGlow: 'rgba(244, 63, 94, 0.25)',
    },
  },
  {
    id: 'card-2',
    iconName: 'Zap',
    title: 'High Performance',
    description:
      'Optimized WebGL shaders that run smoothly on all devices while maintaining stunning visual quality.',
    linkText: 'Learn more',
    linkHref: '#',
    themeGradient: {
      baseBg: '#031915',
      glow1: 'radial-gradient(ellipse 90% 80% at 85% 15%, rgba(13, 148, 136, 0.45) 0%, rgba(15, 118, 110, 0.25) 45%, transparent 75%)',
      glow2: 'radial-gradient(circle at 15% 85%, rgba(20, 184, 166, 0.35) 0%, transparent 60%)',
      borderGlow: 'rgba(45, 212, 191, 0.25)',
    },
  },
  {
    id: 'card-3',
    iconName: 'Wrench',
    title: 'Easy Integration',
    description:
      'Simple React components that can be dropped into any project with minimal configuration required.',
    linkText: 'Learn more',
    linkHref: '#',
    themeGradient: {
      baseBg: '#031709',
      glow1: 'radial-gradient(ellipse 90% 80% at 85% 15%, rgba(22, 101, 52, 0.45) 0%, rgba(20, 83, 45, 0.25) 45%, transparent 75%)',
      glow2: 'radial-gradient(circle at 15% 85%, rgba(34, 197, 94, 0.35) 0%, transparent 60%)',
      borderGlow: 'rgba(74, 222, 128, 0.25)',
    },
  },
  {
    id: 'card-4',
    iconName: 'Star',
    title: 'Customizable',
    description:
      'Extensive customization options to match your brand colors, animations, and visual style perfectly.',
    linkText: 'Learn more',
    linkHref: '#',
    themeGradient: {
      baseBg: '#1a1303',
      glow1: 'radial-gradient(ellipse 90% 80% at 85% 15%, rgba(180, 83, 9, 0.45) 0%, rgba(120, 53, 15, 0.25) 45%, transparent 75%)',
      glow2: 'radial-gradient(circle at 15% 85%, rgba(245, 158, 11, 0.35) 0%, transparent 60%)',
      borderGlow: 'rgba(251, 191, 36, 0.25)',
    },
  },
  {
    id: 'card-5',
    iconName: 'Smartphone',
    title: 'Responsive',
    description:
      'Fully responsive design that looks great on desktop, tablet, and mobile devices of all sizes.',
    linkText: 'Learn more',
    linkHref: '#',
    themeGradient: {
      baseBg: '#10071e',
      glow1: 'radial-gradient(ellipse 90% 80% at 85% 15%, rgba(126, 34, 206, 0.45) 0%, rgba(88, 28, 135, 0.25) 45%, transparent 75%)',
      glow2: 'radial-gradient(circle at 15% 85%, rgba(168, 85, 247, 0.35) 0%, transparent 60%)',
      borderGlow: 'rgba(192, 132, 252, 0.25)',
    },
  },
  {
    id: 'card-6',
    iconName: 'CheckCircle',
    title: 'Modern Tech',
    description:
      'Built with the latest web technologies including WebGL, React, and TypeScript for reliability.',
    linkText: 'Learn more',
    linkHref: '#',
    themeGradient: {
      baseBg: '#1c0508',
      glow1: 'radial-gradient(ellipse 90% 80% at 85% 15%, rgba(190, 18, 60, 0.45) 0%, rgba(136, 19, 55, 0.25) 45%, transparent 75%)',
      glow2: 'radial-gradient(circle at 15% 85%, rgba(225, 29, 72, 0.35) 0%, transparent 60%)',
      borderGlow: 'rgba(251, 113, 133, 0.25)',
    },
  },
];

