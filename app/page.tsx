import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { ToolsGrid } from "@/components/tools-grid"
import { GallerySection } from "@/components/gallery-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <ToolsGrid />
      <GallerySection />
    </div>
  )
}
