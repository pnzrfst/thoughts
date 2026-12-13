export const SITE_TITLE = 'th**ghts';

// rodapé da sidebar
export const SIDEBAR_NOTE = 'um pequeno espaço para pensar em voz alta.';
export const SIDEBAR_SIGNATURE = 'luiz carlos';

export const NAV_LINKS = [
  { label: 'blog', href: '/' },
  { label: 'about', href: '/about/' },
  { label: 'archive', href: '/archive/' },
  { label: 'notes', href: '/notes/' },
] as const;

// Ícones do Simple Icons: https://simpleicons.org (slug com o prefixo "simple-icons:")
export const SOCIAL_LINKS = [
  { label: 'x', icon: 'simple-icons:x', href: 'https://x.com/seu-usuario' },
  { label: 'github', icon: 'simple-icons:github', href: 'https://github.com/seu-usuario' },
  { label: 'youtube', icon: 'simple-icons:youtube', href: 'https://youtube.com/@seu-canal' },
] as const;
