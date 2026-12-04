// Keep recipient-only metadata small; full editor catalogues stay on editor routes.
const OCCASION_DISPLAY = [
  ['birthday', 'Birthday', 'Happy Birthday', '/images/occasions/birthday.jpg'],
  ['anniversary', 'Anniversary', 'Happy Anniversary', '/images/occasions/anniversary.jpg'],
  ['love', 'Love & Romance', 'With All My Love', '/images/occasions/love.jpg'],
  ['friendship', 'Friendship', 'To My Favourite Human', '/images/occasions/friendship.jpg'],
  ['wedding', 'Wedding', 'Congratulations', '/images/occasions/wedding.jpg'],
  ['congratulations', 'Congratulations', 'Congratulations!', '/images/occasions/congratulations.jpg'],
  ['good-morning', 'Good Morning', 'Good Morning', '/images/occasions/good-morning.jpg'],
  ['good-night', 'Good Night', 'Good Night', '/images/occasions/good-night.jpg'],
  ['thank-you', 'Thank You', 'Thank You', '/images/occasions/thank-you.jpg'],
  ['best-wishes', 'Best Wishes', 'Best Wishes', '/images/occasions/best-wishes.jpg'],
  ['festival', 'Festival Wishes', 'Happy Festivities', '/images/occasions/festival.jpg'],
  ['custom', 'Custom Wishes', 'A Little Something For You', '/images/occasions/custom.jpg'],
  ['diwali', 'Diwali', 'Happy Diwali', '/images/occasions/diwali.jpg'],
  ['holi', 'Holi', 'Happy Holi', '/images/occasions/holi.jpg'],
  ['raksha-bandhan', 'Raksha Bandhan', 'Happy Raksha Bandhan', '/images/occasions/raksha-bandhan.jpg'],
  ['janmashtami', 'Janmashtami', 'Happy Janmashtami', '/images/occasions/janmashtami.jpg'],
  ['ganesh-chaturthi', 'Ganesh Chaturthi', 'Happy Ganesh Chaturthi', '/images/occasions/ganesh-chaturthi.jpg'],
  ['navratri', 'Navratri', 'Happy Navratri', '/images/occasions/navratri.jpg'],
  ['durga-puja', 'Durga Puja', 'Shubho Durga Puja', '/images/occasions/durga-puja.jpg'],
  ['ram-navami', 'Ram Navami', 'Happy Ram Navami', '/images/occasions/ram-navami.jpg'],
  ['makar-sankranti', 'Makar Sankranti', 'Happy Makar Sankranti', '/images/occasions/makar-sankranti.jpg'],
  ['maha-shivratri', 'Maha Shivratri', 'Happy Maha Shivratri', '/images/occasions/maha-shivratri.jpg'],
  ['karwa-chauth', 'Karwa Chauth', 'Happy Karwa Chauth', '/images/occasions/karwa-chauth.jpg'],
  ['dussehra', 'Dussehra', 'Happy Dussehra', '/images/occasions/dussehra.jpg'],
  ['eid-al-fitr', 'Eid al-Fitr', 'Eid Mubarak', '/images/occasions/eid-al-fitr.jpg'],
  ['eid-al-adha', 'Eid al-Adha', 'Eid Mubarak', '/images/occasions/eid-al-adha.jpg'],
  ['ramadan', 'Ramadan', 'Ramadan Mubarak', '/images/occasions/ramadan.jpg'],
  ['ramadan-mubarak', 'Ramadan Mubarak', 'Ramadan Mubarak', '/images/occasions/ramadan-mubarak.jpg'],
  ['islamic-new-year', 'Islamic New Year', 'Happy Islamic New Year', '/images/occasions/islamic-new-year.jpg'],
  ['milad-un-nabi', 'Milad-un-Nabi', 'Milad Mubarak', '/images/occasions/milad-un-nabi.jpg'],
  ['christmas', 'Christmas', 'Merry Christmas', '/images/occasions/christmas.jpg'],
  ['easter', 'Easter', 'Happy Easter', '/images/occasions/easter.jpg'],
  ['good-friday', 'Good Friday', 'Peace on Good Friday', '/images/occasions/good-friday.jpg'],
  ['new-year', 'New Year', 'Happy New Year', '/images/occasions/new-year.jpg'],
  ['thanksgiving', 'Thanksgiving', 'Happy Thanksgiving', '/images/occasions/thanksgiving.jpg'],
  ['gurpurab', 'Gurpurab', 'Happy Gurpurab', '/images/occasions/gurpurab.jpg'],
  ['vaisakhi', 'Vaisakhi', 'Happy Vaisakhi', '/images/occasions/vaisakhi.jpg'],
  ['bandi-chhor-divas', 'Bandi Chhor Divas', 'Bandi Chhor Divas diyan lakh lakh vadhaiyan', '/images/occasions/bandi-chhor-divas.jpg'],
  ['buddha-purnima', 'Buddha Purnima', 'Happy Buddha Purnima', '/images/occasions/buddha-purnima.jpg'],
  ['vesak', 'Vesak', 'Happy Vesak', '/images/occasions/vesak.jpg'],
  ['mahavir-jayanti', 'Mahavir Jayanti', 'Happy Mahavir Jayanti', '/images/occasions/mahavir-jayanti.jpg'],
  ['paryushan', 'Paryushan', 'Happy Paryushan', '/images/occasions/paryushan.jpg'],
  ['jain-diwali', 'Jain Diwali', 'Happy Jain Diwali', '/images/occasions/jain-diwali.jpg'],
  ['independence-day', 'Independence Day', 'Happy Independence Day', '/images/occasions/independence-day.jpg'],
  ['republic-day', 'Republic Day', 'Happy Republic Day', '/images/occasions/republic-day.jpg'],
  ['onam', 'Onam', 'Happy Onam', '/images/occasions/onam.jpg'],
  ['pongal', 'Pongal', 'Happy Pongal', '/images/occasions/pongal.jpg'],
  ['bihu', 'Bihu', 'Happy Bihu', '/images/occasions/bihu.jpg'],
  ['lohri', 'Lohri', 'Happy Lohri', '/images/occasions/lohri.jpg'],
  ['chhath-puja', 'Chhath Puja', 'Happy Chhath Puja', '/images/occasions/chhath-puja.jpg'],
  ['gudi-padwa', 'Gudi Padwa', 'Happy Gudi Padwa', '/images/occasions/gudi-padwa.jpg'],
]

const TEMPLATE_COVERS = [
  ['romantic-hearts', 'linear-gradient(150deg, #4A1730 0%, #6D2244 50%, #43122B 100%)', '#FFF1F3', '#E7B8C4', '#F6A6B2', '#F6C6CC', '#4A1730'],
  ['soft-pastel', 'linear-gradient(150deg, #FDF3F7 0%, #F2E9FA 50%, #E5F1F0 100%)', '#3E3044', '#8A7792', '#8C6FB0', '#3E3044', '#FBF4FA'],
  ['sakura-note', 'linear-gradient(150deg, #FFFCFA 0%, #F9E9EA 55%, #F2D8DD 100%)', '#3A2630', '#8A5E6C', '#C2607C', '#3A2630', '#FDF5F4'],
  ['colorful-confetti', 'linear-gradient(150deg, #FFF9F4 0%, #FFE9E2 48%, #FDE2EC 100%)', '#2B2020', '#7A5E5E', '#D14A66', '#2B2020', '#FFF6F1'],
  ['cherry-gingham', 'linear-gradient(150deg, #FFF8F2 0%, #FBE4E2 55%, #F3C9C9 100%)', '#3E2430', '#8A5E6B', '#B23A4B', '#B23A4B', '#FFF8F2'],
  ['elegant-celebration', 'linear-gradient(150deg, #FDFAF3 0%, #F5E9D4 55%, #EAD9BA 100%)', '#2F261B', '#7C6A4C', '#A9822F', '#241C18', '#FBF3E2'],
  ['floral-garden', 'linear-gradient(150deg, #F5F7EC 0%, #E4EDDC 50%, #D6E3CF 100%)', '#26382B', '#5C735F', '#557A5C', '#2C4633', '#F4F8EC'],
  ['blue-willow', 'linear-gradient(150deg, #FFFEFC 0%, #F1F8FA 50%, #DDEBF0 100%)', '#153A57', '#55788D', '#1F4E79', '#1F4E79', '#F8FCFD'],
  ['paper-card', 'linear-gradient(150deg, #F7F0E2 0%, #EFE4CE 55%, #E3D3B7 100%)', '#3B2E22', '#806A55', '#A96B4B', '#3B2E22', '#FBF3E4'],
  ['ocean-calm', 'linear-gradient(150deg, #F4FBFA 0%, #DDF0EE 50%, #A6D2CF 100%)', '#163A3A', '#4C7C78', '#2F7F7B', '#163A3A', '#EAF7F5'],
  ['terrazzo-studio', 'linear-gradient(150deg, #FBF6EE 0%, #F3EBDD 55%, #E8DDCB 100%)', '#211E1D', '#8A7B6B', '#E8607A', '#211E1D', '#FFFCF5'],
  ['sunset-bloom', 'linear-gradient(150deg, #FFF8EE 0%, #FBE3C8 50%, #E3A57C 100%)', '#5E2E1C', '#8A5136', '#B45F3D', '#5E2E1C', '#FFF4E6'],
  ['kraft-twine', 'linear-gradient(150deg, #F1E4CD 0%, #E4D3B6 55%, #CDB691 100%)', '#3A2B1B', '#8A7054', '#9C7B4F', '#3A2B1B', '#F7EFDD'],
  ['retro-postcard', 'linear-gradient(150deg, #FBF2DF 0%, #F1E2C6 55%, #E2CCA6 100%)', '#2E3A44', '#8A7A62', '#2E4E6B', '#2E3A44', '#FCF4E2'],
  ['golden-memories', 'linear-gradient(150deg, #3A2A1C 0%, #57402A 52%, #2C2015 100%)', '#F8E9CE', '#CBAA7C', '#E1B873', '#F4E1C2', '#332416'],
  ['art-deco-gala', 'linear-gradient(150deg, #17453B 0%, #0E3029 55%, #061A16 100%)', '#F5EAD2', '#A8BFAF', '#D4AF6A', '#D4AF6A', '#08231E'],
  ['rose-window', 'linear-gradient(150deg, #1D2440 0%, #0C1125 55%, #070A16 100%)', '#F5E8D0', '#B9A77E', '#D9B26A', '#D9B26A', '#0B1124'],
  ['magical-night-sky', 'linear-gradient(160deg, #0B1026 0%, #18214A 55%, #0A0E20 100%)', '#EEF1FF', '#9AA7D8', '#D8C98A', '#EEF1FF', '#101634'],
  ['pressed-indigo', 'linear-gradient(150deg, #244477 0%, #172F59 50%, #0A1733 100%)', '#EAF1F7', '#A8C1D8', '#C9DDEB', '#EAF1F7', '#102145'],
  ['minimal-luxury', 'linear-gradient(160deg, #151311 0%, #211D19 55%, #151311 100%)', '#F6F1E6', '#A79B88', '#C9A45C', '#F6F1E6', '#141210'],
]

export const OCCASION_IDS = OCCASION_DISPLAY.map(([id]) => id)
export const TEMPLATE_IDS = TEMPLATE_COVERS.map(([id]) => id)
export const DEFAULT_TEMPLATE_ID = 'elegant-celebration'

const OCCASIONS_BY_ID = Object.fromEntries(
  OCCASION_DISPLAY.map(([id, label, heading, image]) => [id, { label, heading, image }]),
)

const TEMPLATES_BY_ID = Object.fromEntries(
  TEMPLATE_COVERS.map(([id, bg, ink, muted, accent, button, buttonText]) => [
    id,
    { id, cover: { bg, ink, muted, accent, button, buttonText } },
  ]),
)

export function getWishOccasion(id) {
  return OCCASIONS_BY_ID[id] || null
}

export function getWishTemplate(id) {
  return TEMPLATES_BY_ID[id] || TEMPLATES_BY_ID[DEFAULT_TEMPLATE_ID]
}
