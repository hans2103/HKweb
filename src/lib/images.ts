// Widths of the variants scripts/generate-images.mjs writes; keep in sync.
export const WERK_WIDTHS = [480, 960];

// Photo in the homepage hero: the whole landscape photo beside the text, a square
// crop above the text on narrow screens.
export const PORTRAIT = {
    wide: { src: '/images/portret/hans-2020-breed', widths: [960, 1440, 1920] },
    square: { src: '/images/portret/hans-2020-vierkant', widths: [480, 750, 960] }
} as const;

// Before/after screenshots (images/werk/screens/): widths and the intrinsic size
// of the largest variant, for width/height on the <img>.
export const SCREENS = {
    desktop: { widths: [480, 960], width: 960, height: 600 },
    mobiel: { widths: [240, 480], width: 480, height: 1040 }
} as const;

export const werkImage = (name: string) => `/images/werk/${name}`;
export const screenImage = (name: string) => `/images/werk/screens/${name}`;

// Screenshots of open-source projects: one size, see scripts/generate-images.mjs.
export const projectImage = (name: string, ext: 'avif' | 'webp' | 'png') =>
    `/images/projecten/${name}.${ext}`;
