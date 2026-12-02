import { OCCASION_MAP } from './occasions.js'

/**
 * Template catalogue. Metadata lives here (safe to import anywhere);
 * the actual React components live in `src/templates/index.js`.
 */
const TEMPLATE_CATALOGUE = [
  {
    id: 'elegant-celebration',
    name: 'Elegant Celebration',
    blurb: 'Ivory paper, gold foil and quiet ceremony.',
    vibe: 'Timeless',
    tags: ['birthday', 'wedding', 'anniversary', 'best-wishes', 'congratulations', 'custom', 'diwali', 'durga-puja', 'christmas', 'gurpurab', 'independence-day', 'republic-day', 'gudi-padwa', 'eid-al-fitr', 'mahavir-jayanti', 'ram-navami'],
    groups: ['everyday', 'hindu', 'christian', 'sikh', 'jain', 'islamic', 'national', 'regional'],
    accent: '#C99A3F',
    cover: {
      bg: 'linear-gradient(150deg, #FDFAF3 0%, #F5E9D4 55%, #EAD9BA 100%)',
      ink: '#2F261B',
      muted: '#7C6A4C',
      accent: '#A9822F',
      button: '#241C18',
      buttonText: '#FBF3E2',
    },
  },
  {
    id: 'romantic-hearts',
    name: 'Romantic Hearts',
    blurb: 'Deep rose, handwritten script and floating hearts.',
    vibe: 'Romantic',
    tags: ['love', 'anniversary', 'wedding', 'custom', 'good-night', 'karwa-chauth'],
    groups: ['everyday', 'hindu'],
    accent: '#E8607A',
    cover: {
      bg: 'linear-gradient(150deg, #4A1730 0%, #6D2244 50%, #43122B 100%)',
      ink: '#FFF1F3',
      muted: '#E7B8C4',
      accent: '#F6A6B2',
      button: '#F6C6CC',
      buttonText: '#4A1730',
    },
  },
  {
    id: 'floral-garden',
    name: 'Floral Garden',
    blurb: 'Pressed botanicals, sage green and morning light.',
    vibe: 'Botanical',
    tags: ['wedding', 'birthday', 'thank-you', 'best-wishes', 'anniversary', 'good-morning', 'easter', 'onam', 'milad-un-nabi'],
    groups: ['everyday', 'christian', 'hindu', 'regional', 'islamic'],
    accent: '#7E9A83',
    cover: {
      bg: 'linear-gradient(150deg, #F5F7EC 0%, #E4EDDC 50%, #D6E3CF 100%)',
      ink: '#26382B',
      muted: '#5C735F',
      accent: '#557A5C',
      button: '#2C4633',
      buttonText: '#F4F8EC',
    },
  },
  {
    id: 'minimal-luxury',
    name: 'Minimal Luxury',
    blurb: 'Charcoal, hairline gold and editorial space.',
    vibe: 'Modern',
    tags: ['congratulations', 'best-wishes', 'wedding', 'custom', 'birthday', 'thank-you', 'good-friday', 'islamic-new-year', 'paryushan'],
    groups: ['everyday', 'islamic', 'jain', 'buddhist', 'christian'],
    accent: '#C9A45C',
    cover: {
      bg: 'linear-gradient(160deg, #151311 0%, #211D19 55%, #151311 100%)',
      ink: '#F6F1E6',
      muted: '#A79B88',
      accent: '#C9A45C',
      button: '#F6F1E6',
      buttonText: '#141210',
    },
  },
  {
    id: 'golden-memories',
    name: 'Golden Memories',
    blurb: 'Warm film grain, a keepsake frame, sepia glow.',
    vibe: 'Nostalgic',
    tags: ['anniversary', 'festival', 'thank-you', 'best-wishes', 'birthday', 'wedding', 'diwali', 'dussehra', 'ganesh-chaturthi', 'durga-puja', 'gurpurab', 'pongal', 'chhath-puja', 'jain-diwali'],
    groups: ['everyday', 'hindu', 'sikh', 'jain', 'regional', 'islamic', 'christian'],
    accent: '#B98A46',
    cover: {
      bg: 'linear-gradient(150deg, #3A2A1C 0%, #57402A 52%, #2C2015 100%)',
      ink: '#F8E9CE',
      muted: '#CBAA7C',
      accent: '#E1B873',
      button: '#F4E1C2',
      buttonText: '#332416',
    },
  },
  {
    id: 'magical-night-sky',
    name: 'Magical Night Sky',
    blurb: 'A quiet sky, a paper moon and one shooting star.',
    vibe: 'Dreamy',
    tags: ['good-night', 'birthday', 'love', 'festival', 'custom', 'janmashtami', 'maha-shivratri', 'ramadan', 'vesak', 'bandi-chhor-divas', 'lohri'],
    groups: ['everyday', 'hindu', 'islamic', 'buddhist', 'sikh', 'regional'],
    accent: '#8C9EE8',
    cover: {
      bg: 'linear-gradient(160deg, #0B1026 0%, #18214A 55%, #0A0E20 100%)',
      ink: '#EEF1FF',
      muted: '#9AA7D8',
      accent: '#D8C98A',
      button: '#EEF1FF',
      buttonText: '#101634',
    },
  },
  {
    id: 'colorful-confetti',
    name: 'Colorful Confetti',
    blurb: 'Bold gradients, paper ribbons, party energy.',
    vibe: 'Joyful',
    tags: ['birthday', 'congratulations', 'festival', 'friendship', 'custom', 'raksha-bandhan', 'holi', 'navratri', 'vaisakhi', 'bihu', 'independence-day'],
    groups: ['everyday', 'hindu', 'sikh', 'regional', 'national'],
    accent: '#E85D75',
    cover: {
      bg: 'linear-gradient(150deg, #FFF9F4 0%, #FFE9E2 48%, #FDE2EC 100%)',
      ink: '#2B2020',
      muted: '#7A5E5E',
      accent: '#D14A66',
      button: '#2B2020',
      buttonText: '#FFF6F1',
    },
  },
  {
    id: 'paper-card',
    name: 'Paper Greeting Card',
    blurb: 'Notebook paper, washi tape and real handwriting.',
    vibe: 'Handmade',
    tags: ['thank-you', 'friendship', 'good-morning', 'custom', 'birthday', 'thanksgiving'],
    groups: ['everyday', 'christian', 'regional'],
    accent: '#B06A4A',
    cover: {
      bg: 'linear-gradient(150deg, #F7F0E2 0%, #EFE4CE 55%, #E3D3B7 100%)',
      ink: '#3B2E22',
      muted: '#806A55',
      accent: '#A96B4B',
      button: '#3B2E22',
      buttonText: '#FBF3E4',
    },
  },
  {
    id: 'soft-pastel',
    name: 'Soft Pastel Dreams',
    blurb: 'Blush clouds, lilac light and a gentle whisper.',
    vibe: 'Airy',
    tags: ['good-morning', 'love', 'birthday', 'friendship', 'custom', 'anniversary', 'easter', 'buddha-purnima', 'ramadan-mubarak', 'gudi-padwa'],
    groups: ['everyday', 'christian', 'buddhist', 'islamic', 'hindu', 'regional'],
    accent: '#B79BD8',
    cover: {
      bg: 'linear-gradient(150deg, #FDF3F7 0%, #F2E9FA 50%, #E5F1F0 100%)',
      ink: '#3E3044',
      muted: '#8A7792',
      accent: '#8C6FB0',
      button: '#3E3044',
      buttonText: '#FBF4FA',
    },
  },
  {
    id: 'sunset-bloom',
    name: 'Sunset Bloom',
    blurb: 'Terracotta arches, a low sun and slow golden light.',
    vibe: 'Boho',
    tags: ['birthday', 'anniversary', 'thank-you', 'best-wishes', 'love', 'custom', 'diwali', 'pongal', 'onam', 'bihu', 'gudi-padwa'],
    groups: ['everyday', 'hindu', 'regional'],
    accent: '#C86A3E',
    cover: {
      bg: 'linear-gradient(150deg, #FFF8EE 0%, #FBE3C8 50%, #E3A57C 100%)',
      ink: '#5E2E1C',
      muted: '#8A5136',
      accent: '#B45F3D',
      button: '#5E2E1C',
      buttonText: '#FFF4E6',
    },
  },
  {
    id: 'ocean-calm',
    name: 'Ocean Calm',
    blurb: 'Sea glass, soft waves and one long, quiet breath.',
    vibe: 'Coastal',
    tags: ['birthday', 'thank-you', 'good-morning', 'friendship', 'best-wishes', 'custom', 'onam', 'easter', 'buddha-purnima', 'vesak'],
    groups: ['everyday', 'christian', 'buddhist', 'regional'],
    accent: '#3E8C8A',
    cover: {
      bg: 'linear-gradient(150deg, #F4FBFA 0%, #DDF0EE 50%, #A6D2CF 100%)',
      ink: '#163A3A',
      muted: '#4C7C78',
      accent: '#2F7F7B',
      button: '#163A3A',
      buttonText: '#EAF7F5',
    },
  },
  {
    id: 'art-deco-gala',
    name: 'Art Deco Gala',
    blurb: 'Emerald velvet, gold geometry and old-Hollywood glamour.',
    vibe: 'Glamorous',
    tags: ['new-year', 'congratulations', 'wedding', 'anniversary', 'birthday', 'custom', 'christmas', 'diwali', 'independence-day', 'republic-day'],
    groups: ['everyday', 'christian', 'hindu', 'national'],
    accent: '#D4AF6A',
    cover: {
      bg: 'linear-gradient(150deg, #17453B 0%, #0E3029 55%, #061A16 100%)',
      ink: '#F5EAD2',
      muted: '#A8BFAF',
      accent: '#D4AF6A',
      button: '#D4AF6A',
      buttonText: '#08231E',
    },
  },
  {
    id: 'kraft-twine',
    name: 'Kraft & Twine',
    blurb: 'Brown paper, garden twine and a pressed-flower stamp.',
    vibe: 'Rustic',
    tags: ['thank-you', 'friendship', 'wedding', 'birthday', 'best-wishes', 'custom', 'thanksgiving', 'christmas', 'onam', 'pongal'],
    groups: ['everyday', 'christian', 'regional'],
    accent: '#A9784E',
    cover: {
      bg: 'linear-gradient(150deg, #F1E4CD 0%, #E4D3B6 55%, #CDB691 100%)',
      ink: '#3A2B1B',
      muted: '#8A7054',
      accent: '#9C7B4F',
      button: '#3A2B1B',
      buttonText: '#F7EFDD',
    },
  },
  {
    id: 'sakura-note',
    name: 'Sakura Note',
    blurb: 'Cherry blossom, rice paper and a brushstroke of ink.',
    vibe: 'Serene',
    tags: ['birthday', 'love', 'friendship', 'thank-you', 'good-morning', 'wedding', 'custom', 'easter', 'buddha-purnima', 'vesak', 'eid-al-fitr', 'ramadan'],
    groups: ['everyday', 'christian', 'buddhist', 'islamic'],
    accent: '#C2607C',
    cover: {
      bg: 'linear-gradient(150deg, #FFFCFA 0%, #F9E9EA 55%, #F2D8DD 100%)',
      ink: '#3A2630',
      muted: '#8A5E6C',
      accent: '#C2607C',
      button: '#3A2630',
      buttonText: '#FDF5F4',
    },
  },
  {
    id: 'retro-postcard',
    name: 'Retro Postcard',
    blurb: 'Airmail stripes, a vintage stamp and a faraway hello.',
    vibe: 'Vintage',
    tags: ['good-morning', 'friendship', 'thank-you', 'birthday', 'best-wishes', 'custom', 'new-year', 'christmas', 'independence-day', 'republic-day'],
    groups: ['everyday', 'christian', 'national'],
    accent: '#C95A3E',
    cover: {
      bg: 'linear-gradient(150deg, #FBF2DF 0%, #F1E2C6 55%, #E2CCA6 100%)',
      ink: '#2E3A44',
      muted: '#8A7A62',
      accent: '#2E4E6B',
      button: '#2E3A44',
      buttonText: '#FCF4E2',
    },
  },
  {
    id: 'cherry-gingham',
    name: 'Cherry Gingham',
    blurb: 'Red gingham, cream lace and a pair of hand-drawn cherries.',
    vibe: 'Picnic',
    tags: ['birthday', 'love', 'anniversary', 'friendship', 'thank-you', 'good-morning', 'custom', 'easter'],
    groups: ['everyday', 'christian'],
    accent: '#B23A4B',
    cover: {
      bg: 'linear-gradient(150deg, #FFF8F2 0%, #FBE4E2 55%, #F3C9C9 100%)',
      ink: '#3E2430',
      muted: '#8A5E6B',
      accent: '#B23A4B',
      button: '#B23A4B',
      buttonText: '#FFF8F2',
    },
  },
  {
    id: 'blue-willow',
    name: 'Blue Willow',
    blurb: 'Blue-and-white porcelain, willow branches and fine gold light.',
    vibe: 'Porcelain',
    tags: ['wedding', 'anniversary', 'birthday', 'thank-you', 'best-wishes', 'good-morning', 'custom', 'easter', 'buddha-purnima', 'vesak', 'onam'],
    groups: ['everyday', 'christian', 'buddhist', 'regional'],
    accent: '#1F4E79',
    cover: {
      bg: 'linear-gradient(150deg, #FFFEFC 0%, #F1F8FA 50%, #DDEBF0 100%)',
      ink: '#153A57',
      muted: '#55788D',
      accent: '#1F4E79',
      button: '#1F4E79',
      buttonText: '#F8FCFD',
    },
  },
  {
    id: 'terrazzo-studio',
    name: 'Terrazzo Studio',
    blurb: 'Colourful stone chips, a chunky ink frame and poster type.',
    vibe: 'Graphic',
    tags: ['birthday', 'friendship', 'congratulations', 'thank-you', 'custom', 'holi', 'navratri', 'new-year', 'independence-day'],
    groups: ['everyday', 'hindu', 'national'],
    accent: '#E8607A',
    cover: {
      bg: 'linear-gradient(150deg, #FBF6EE 0%, #F3EBDD 55%, #E8DDCB 100%)',
      ink: '#211E1D',
      muted: '#8A7B6B',
      accent: '#E8607A',
      button: '#211E1D',
      buttonText: '#FFFCF5',
    },
  },
  {
    id: 'pressed-indigo',
    name: 'Pressed Indigo',
    blurb: 'Cyanotype paper, white ferns and a keepsake of quiet light.',
    vibe: 'Botanical',
    tags: ['good-night', 'love', 'thank-you', 'best-wishes', 'custom', 'anniversary', 'good-morning', 'buddha-purnima', 'vesak', 'mahavir-jayanti'],
    groups: ['everyday', 'buddhist', 'jain'],
    accent: '#8FB2D4',
    cover: {
      bg: 'linear-gradient(150deg, #244477 0%, #172F59 50%, #0A1733 100%)',
      ink: '#EAF1F7',
      muted: '#A8C1D8',
      accent: '#C9DDEB',
      button: '#EAF1F7',
      buttonText: '#102145',
    },
  },
  {
    id: 'rose-window',
    name: 'Rose Window',
    blurb: 'Jewel glass, gold tracery and a cathedral of colour.',
    vibe: 'Luminous',
    tags: ['wedding', 'anniversary', 'love', 'christmas', 'new-year', 'congratulations', 'birthday', 'custom', 'diwali', 'easter', 'good-friday'],
    groups: ['everyday', 'christian', 'hindu'],
    accent: '#D9B26A',
    cover: {
      bg: 'linear-gradient(150deg, #1D2440 0%, #0C1125 55%, #070A16 100%)',
      ink: '#F5E8D0',
      muted: '#B9A77E',
      accent: '#D9B26A',
      button: '#D9B26A',
      buttonText: '#0B1124',
    },
  },
]

/**
 * Display order: blush and pink first, deepest black last.
 * Kept separate from the metadata so the palette can be tuned without moving
 * whole template objects around.
 */
const PALETTE_ORDER = [
  // blush, pink and picnic red
  'romantic-hearts',
  'soft-pastel',
  'sakura-note',
  'colorful-confetti',
  'cherry-gingham',
  // light, botanical and handmade
  'elegant-celebration',
  'floral-garden',
  'blue-willow',
  'paper-card',
  'ocean-calm',
  'terrazzo-studio',
  // warm, earthy and nostalgic
  'sunset-bloom',
  'kraft-twine',
  'retro-postcard',
  'golden-memories',
  // deep and dark, ending in black
  'art-deco-gala',
  'rose-window',
  'magical-night-sky',
  'pressed-indigo',
  'minimal-luxury',
]

const PALETTE_RANK = new Map(PALETTE_ORDER.map((id, index) => [id, index]))

const paletteSort = (templates) =>
  [...templates].sort((a, b) => {
    const aRank = PALETTE_RANK.get(a.id) ?? Number.MAX_SAFE_INTEGER
    const bRank = PALETTE_RANK.get(b.id) ?? Number.MAX_SAFE_INTEGER
    return aRank - bRank
  })

export const TEMPLATES = paletteSort(TEMPLATE_CATALOGUE)

export const TEMPLATES_BY_ID = Object.fromEntries(TEMPLATES.map((t) => [t.id, t]))
export const TEMPLATE_IDS = TEMPLATES.map((t) => t.id)
export const DEFAULT_TEMPLATE_ID = 'elegant-celebration'

export function getTemplate(id) {
  return TEMPLATES_BY_ID[id] || TEMPLATES_BY_ID[DEFAULT_TEMPLATE_ID]
}

function getRelevantTemplates(occasionId) {
  const occasionGroup = OCCASION_MAP[occasionId]?.group
  const direct = TEMPLATES.filter((t) => t.tags.includes(occasionId))
  const byGroup = TEMPLATES.filter(
    (t) => !direct.includes(t) && occasionGroup && t.groups?.includes(occasionGroup),
  )
  const rest = TEMPLATES.filter((t) => !direct.includes(t) && !byGroup.includes(t))
  return [...direct, ...byGroup, ...rest]
}

export function getTemplatesForOccasion(occasionId) {
  if (!occasionId) return TEMPLATES
  return paletteSort(getRelevantTemplates(occasionId))
}

export function suggestedTemplates(occasionId) {
  return (occasionId ? getRelevantTemplates(occasionId) : TEMPLATES).slice(0, 4)
}

export function getTemplateTheme(templateId) {
  return TEMPLATES_BY_ID[templateId]?.cover || TEMPLATES_BY_ID[DEFAULT_TEMPLATE_ID].cover
}
