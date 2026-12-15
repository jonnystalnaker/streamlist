export const pages = {
  '/': {
    title: 'StreamList | EZTechMovie',
    description: 'Enter a movie or show title and explore classic film noir posters in StreamList by EZTechMovie.',
  },
  '/movies': {
    title: 'Movies | StreamList',
    description: 'Movie search is coming soon to StreamList by EZTechMovie.',
  },
  '/cart': {
    title: 'Cart | StreamList',
    description: 'View the current state of your cart in StreamList by EZTechMovie.',
  },
  '/about': {
    title: 'About | StreamList',
    description: 'More about StreamList and EZTechMovie is coming soon.',
  },
  '/404': {
    title: 'Page not found | StreamList',
    description: 'This page does not exist. Return to your StreamList watchlist.',
  },
};

export function metadata(pathname) {
  return pages[pathname.toLowerCase().replace(/\/$/, '') || '/'] ?? pages['/404'];
}
