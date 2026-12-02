import ElegantCelebration from './ElegantCelebration.jsx'
import RomanticHearts from './RomanticHearts.jsx'
import FloralGarden from './FloralGarden.jsx'
import MinimalLuxury from './MinimalLuxury.jsx'
import GoldenMemories from './GoldenMemories.jsx'
import MagicalNightSky from './MagicalNightSky.jsx'
import ColorfulConfetti from './ColorfulConfetti.jsx'
import PaperCard from './PaperCard.jsx'
import SoftPastelDreams from './SoftPastelDreams.jsx'
import SunsetBloom from './SunsetBloom.jsx'
import OceanCalm from './OceanCalm.jsx'
import ArtDecoGala from './ArtDecoGala.jsx'
import KraftTwine from './KraftTwine.jsx'
import SakuraNote from './SakuraNote.jsx'
import RetroPostcard from './RetroPostcard.jsx'
import CherryGingham from './CherryGingham.jsx'
import BlueWillow from './BlueWillow.jsx'
import TerrazzoStudio from './TerrazzoStudio.jsx'
import PressedIndigo from './PressedIndigo.jsx'
import RoseWindow from './RoseWindow.jsx'
import { DEFAULT_TEMPLATE_ID } from '../lib/templates.js'

export const TEMPLATE_COMPONENTS = {
  'elegant-celebration': ElegantCelebration,
  'romantic-hearts': RomanticHearts,
  'floral-garden': FloralGarden,
  'minimal-luxury': MinimalLuxury,
  'golden-memories': GoldenMemories,
  'magical-night-sky': MagicalNightSky,
  'colorful-confetti': ColorfulConfetti,
  'paper-card': PaperCard,
  'soft-pastel': SoftPastelDreams,
  'sunset-bloom': SunsetBloom,
  'ocean-calm': OceanCalm,
  'art-deco-gala': ArtDecoGala,
  'kraft-twine': KraftTwine,
  'sakura-note': SakuraNote,
  'retro-postcard': RetroPostcard,
  'cherry-gingham': CherryGingham,
  'blue-willow': BlueWillow,
  'terrazzo-studio': TerrazzoStudio,
  'pressed-indigo': PressedIndigo,
  'rose-window': RoseWindow,
}

export function getTemplateComponent(templateId) {
  return TEMPLATE_COMPONENTS[templateId] || TEMPLATE_COMPONENTS[DEFAULT_TEMPLATE_ID]
}
