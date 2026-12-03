import usePageMeta from '../lib/usePageMeta.js'
import Hero from '../components/home/Hero.jsx'
import HowItWorks from '../components/home/HowItWorks.jsx'
import Occasions from '../components/home/Occasions.jsx'
import CulturalOccasions from '../components/home/CulturalOccasions.jsx'
import SampleWishes from '../components/home/SampleWishes.jsx'
import AdSlot from '../components/ads/AdSlot.jsx'

export default function Home() {
  usePageMeta(
    'Personalized Wish Cards & Greeting Links',
    'Create a beautiful personalized wish for birthdays, anniversaries and festivals. Choose from 20 designs, write your message, and share one private link — free, with no sign-up.',
  )

  return (
    <>
      <Hero />
      <HowItWorks />
      <Occasions />
      <CulturalOccasions />
      <AdSlot placement="home" className="py-8" />
      <SampleWishes />
    </>
  )
}
