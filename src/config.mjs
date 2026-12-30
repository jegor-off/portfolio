// Public address of the site, used for canonical addresses and the sitemap.
export const SITE = 'https://egor.fyi';
export const LANGS = ['en'];
// The Russian version is gone; its old addresses under /ru/ lead to the English pages.

// Pages that exist. Links to a case are only rendered once its page is listed here.
export const PAGES = [
  { id: 'home', slug: '' },
  { id: 'studio', slug: 'studio/' },
  { id: 'studioapp', slug: 'studio/app/' }, // the app's own front page; the app is in studio-app/
  { id: 'ai', slug: 'ai/' },
  // Work cases share one template; their order here is the reading order (each links to the next).
  { id: 'trainee', slug: 'trainee-programme/', tpl: 'case' },
  { id: 'writing', slug: 'writing-standard/', tpl: 'case' },
  { id: 'kb', slug: 'knowledge-base/', tpl: 'case' },
  { id: 'tools', slug: 'support-tools/', tpl: 'case' },
  { id: 'kpi', slug: 'kpi/', tpl: 'case' },
  { id: 'pulse', slug: 'one-to-ones/', tpl: 'case' },
  { id: 'mvp', slug: 'mvp-holiday-issue/' }, // a case with a template of its own
  { id: 'about', slug: 'about/' },
];

export const CASES = ['trainee', 'writing', 'kb', 'tools', 'kpi', 'pulse', 'mvp'];

export const CONTACTS = {
  email: 'your.own.egor@gmail.com',
  telegram: 'jegor_off',
  linkedin: 'egor-dziuban',
};

