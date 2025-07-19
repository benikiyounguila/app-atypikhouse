import { Hero } from "@/components/home/Hero"
import FeaturedProperties from "@/components/home/FeaturedProperties"
import { HowItWorks } from "@/components/home/HowItWorks"
import { Testimonials } from "@/components/home/Testimonials"
import { Footer } from "@/components/layout/Footer"

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProperties />
      <HowItWorks />
      <Testimonials />
      <Footer />
        </>
  )
}
