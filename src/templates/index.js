import { lazy } from 'react'
import { DEFAULT_TEMPLATE_ID } from '../lib/wish-metadata.js'

/**
 * Templates are code-split: a shared link only downloads the one design it
 * needs instead of all twenty. The cover screen gives the chunk time to load,
 * and the Wish page prefetches it as soon as the link is parsed.
 */
const TEMPLATE_LOADERS = {
  'elegant-celebration': () => import('./ElegantCelebration.jsx'),
  'romantic-hearts': () => import('./RomanticHearts.jsx'),
  'floral-garden': () => import('./FloralGarden.jsx'),
  'minimal-luxury': () => import('./MinimalLuxury.jsx'),
  'golden-memories': () => import('./GoldenMemories.jsx'),
  'magical-night-sky': () => import('./MagicalNightSky.jsx'),
  'colorful-confetti': () => import('./ColorfulConfetti.jsx'),
  'paper-card': () => import('./PaperCard.jsx'),
  'soft-pastel': () => import('./SoftPastelDreams.jsx'),
  'sunset-bloom': () => import('./SunsetBloom.jsx'),
  'ocean-calm': () => import('./OceanCalm.jsx'),
  'art-deco-gala': () => import('./ArtDecoGala.jsx'),
  'kraft-twine': () => import('./KraftTwine.jsx'),
  'sakura-note': () => import('./SakuraNote.jsx'),
  'retro-postcard': () => import('./RetroPostcard.jsx'),
  'cherry-gingham': () => import('./CherryGingham.jsx'),
  'blue-willow': () => import('./BlueWillow.jsx'),
  'terrazzo-studio': () => import('./TerrazzoStudio.jsx'),
  'pressed-indigo': () => import('./PressedIndigo.jsx'),
  'rose-window': () => import('./RoseWindow.jsx'),
}

export const TEMPLATE_COMPONENTS = Object.fromEntries(
  Object.entries(TEMPLATE_LOADERS).map(([id, load]) => [id, lazy(load)]),
)

export function getTemplateComponent(templateId) {
  return TEMPLATE_COMPONENTS[templateId] || TEMPLATE_COMPONENTS[DEFAULT_TEMPLATE_ID]
}

/** Warm the selected design's chunk before the greeting is revealed. */
export function preloadTemplate(templateId) {
  const load = TEMPLATE_LOADERS[templateId] || TEMPLATE_LOADERS[DEFAULT_TEMPLATE_ID]
  return load()
}
