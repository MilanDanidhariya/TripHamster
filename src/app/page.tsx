import HeroCinematic from '@/components/HeroCinematic'
import SearchBarInline from '@/components/SearchBarInline'
import FeatureCardsBrokenGrid from '@/components/FeatureCardsBrokenGrid'
import TestimonialsCarousel from '@/components/TestimonialsCarousel'

export default function HomePage() {
  return (
    <>
      <HeroCinematic />
      <SearchBarInline />
      <FeatureCardsBrokenGrid />
      <TestimonialsCarousel />
    </>
  )
}
