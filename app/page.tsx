import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { FeaturedCourses } from "@/components/featured-courses"
import { Testimonials } from "@/components/testimonials"
import { ChessMoveOfTheDay } from "@/components/ChessMoveOfTheDay"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <FeaturedCourses />
      <Testimonials />
      <ChessMoveOfTheDay />
      <Footer />
    </main>
  )
}
