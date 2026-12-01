// Title and description for every public page that has a fixed address.
//
// Used in two places, so they always match:
//   - the pages themselves, through usePageMeta(), while the site runs
//   - scripts/prerender-meta.mjs, which writes these into a separate HTML file
//     per page at build time, so search engines and link previews (WhatsApp,
//     LinkedIn) see the right title even before any JavaScript runs.
//
// Titles get " · LifeLink" added automatically. Keep descriptions under
// about 160 characters - search results cut off anything longer.

export const PAGE_META = {
  '/near-me': {
    title: 'Find care near me',
    description: 'Find the nearest blood banks and hospitals, what they have in stock, and the doctors who can help. No account needed.',
  },
  '/availability': {
    title: 'Blood availability',
    description: 'Search blood banks and hospitals by state, district, blood group and component to see available blood stock. No account needed.',
  },
  '/camps': {
    title: 'Blood donation camps',
    description: 'Find blood donation camps near you and register for a slot, or apply to run a camp at your workplace or college.',
  },
  '/stories': {
    title: 'Donor stories',
    description: 'Stories from blood donors and recipients about what one donation can do.',
  },
  '/guides': {
    title: 'Blood donation guides',
    description: 'Short guides on blood donation: who can donate, how to prepare, what happens on the day and how to recover.',
  },
  '/leaderboard': {
    title: 'Donor leaderboard',
    description: 'The LifeLink donor leaderboard: recorded blood donations, donor tiers and the people helped.',
  },
  '/blogs': {
    title: 'Health blog',
    description: 'Articles on blood donation, first aid and staying well.',
  },
  '/login': {
    title: 'Sign in',
    description: 'Sign in to LifeLink to search donors, answer blood requests and manage your emergency QR profile.',
  },
  '/register': {
    title: 'Create your account',
    description: 'Join LifeLink to get an emergency QR profile, join the blood donor register and book doctor appointments.',
  },
  '/about': {
    title: 'About LifeLink',
    description: 'LifeLink is a health emergency and blood donor platform that connects donors, patients, hospitals and blood banks.',
  },
  '/privacy': {
    title: 'Privacy policy',
    description: 'What information LifeLink collects, who can see it, and how it is protected.',
  },
};
