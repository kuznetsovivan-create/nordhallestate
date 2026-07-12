const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''
const localImage = (path: string) => `${basePath}${path}`

export const siteImages = {
  aboutTeam:
    'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=82',
  studio:
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=82',
  materials:
    'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1800&q=82',
  facadeDetail:
    'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1800&q=82',
  processHero:
    'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=82',
  processSite:
    'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=82',
  contacts:
    'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=82',
  og:
    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2048&q=82',
} as const

export const projectImages = {
  holte: {
    exterior: localImage('/images/projects/holte-exterior.jpg'),
    interior: localImage('/images/projects/holte-interior.jpg'),
    garden: localImage('/images/projects/holte-garden-v2.png'),
    living: localImage('/images/projects/holte-living-v2.png'),
  },
  laine: {
    exterior: localImage('/images/projects/laine-exterior.jpg'),
    interior: localImage('/images/projects/laine-interior.jpg'),
    terrace: localImage('/images/projects/laine-terrace-v2.png'),
    living: localImage('/images/projects/laine-living-v2.png'),
  },
  mere: {
    exterior: localImage('/images/projects/mere-exterior-v2.png'),
    interior: localImage('/images/projects/mere-interior-v2.png'),
    terrace: localImage('/images/projects/mere-terrace-v3.png'),
    bedroom: localImage('/images/projects/mere-bedroom-v3.png'),
  },
  aster: {
    exterior: localImage('/images/projects/aster-exterior.jpg'),
    interior: localImage('/images/projects/aster-interior.jpg'),
    garden: localImage('/images/projects/aster-garden-v2.png'),
    dining: localImage('/images/projects/aster-dining-v2.png'),
  },
  aqua: {
    exterior: localImage('/images/projects/aqua-exterior-v2.png'),
    spa: localImage('/images/projects/aqua-spa-v2.png'),
    winter: localImage('/images/projects/aqua-winter-v3.png'),
    wellness: localImage('/images/projects/aqua-wellness-v3.png'),
  },
  hof: {
    exterior: localImage('/images/projects/hof-exterior.jpg'),
    bedroom: localImage('/images/projects/hof-bedroom.jpg'),
    courtyard: localImage('/images/projects/hof-courtyard-v2.png'),
    study: localImage('/images/projects/hof-study-v2.png'),
  },
} as const
