// Public address of the site, used for canonical, hreflang and the sitemap.
export const SITE = 'https://jegor-off.github.io/portfolio';
export const LANGS = ['en', 'ru'];

// Pages that exist. Links to a case are only rendered once its page is listed here.
export const PAGES = [
  { id: 'home', slug: '' },
  { id: 'studio', slug: 'studio/' },
  { id: 'ai', slug: 'ai/' },
  // Work cases share one template; their order here is the reading order (each links to the next).
  { id: 'trainee', slug: 'trainee-programme/', tpl: 'case' },
  { id: 'kb', slug: 'knowledge-base/', tpl: 'case' },
  { id: 'tools', slug: 'support-tools/', tpl: 'case' },
  { id: 'kpi', slug: 'kpi/', tpl: 'case' },
  { id: 'about', slug: 'about/' },
];

export const CASES = ['trainee', 'kb', 'tools', 'kpi'];

export const CONTACTS = {
  email: 'your.own.egor@gmail.com',
  telegram: 'jegor_off',
  linkedin: 'egor-dziuban',
};

// Studio's public source code.
export const STUDIO_REPO = 'https://github.com/DzyubanE/studio';
