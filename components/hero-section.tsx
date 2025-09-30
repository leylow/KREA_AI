import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ChevronLeft, ChevronRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="px-4 sm:px-6 py-8">
      <div className="flex flex-col lg:flex-row gap-6 max-w-7xl mx-auto">
        {/* WAN 2.2 Card */}
        <Card className="flex-1 relative overflow-hidden bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-0 min-h-[320px]">
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 z-10" />
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{
              backgroundImage: "url('/futuristic-ai-neural-network-digital-art.jpg')",
            }}
          />
          <div className="relative z-20 p-6 sm:p-8 h-full flex flex-col justify-between">
            <div className="text-xs text-blue-300 font-medium mb-2 uppercase tracking-wide">GENERATIVE MODEL</div>
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">WAN 2.2</h2>
              <h3 className="text-xl sm:text-2xl text-white/90 mb-4 font-medium">WAN 2.2 Image generation</h3>
              <p className="text-white/80 text-sm sm:text-base mb-6 max-w-md leading-relaxed">
                Generate complex images with the latest new and powerful WAN 2.2 model. Exceptional prompt adherence and
                ultra-high quality.
              </p>
              <Button className="bg-white text-black hover:bg-white/90 font-medium px-6">Try WAN 2.2</Button>
            </div>
          </div>
        </Card>

        {/* FLUX.1 Krea Card */}
        <Card className="flex-1 relative overflow-hidden bg-gradient-to-br from-amber-600/20 to-orange-600/20 border-0 min-h-[320px]">
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30 z-10" />
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{
              backgroundImage: "url('/elegant-whiskey-bottle-luxury-dark-background.jpg')",
            }}
          />
          <div className="relative z-20 p-6 sm:p-8 h-full flex flex-col justify-between">
            <div className="text-xs text-blue-300 font-medium mb-2 uppercase tracking-wide">OPEN SOURCE</div>
            <div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">Open Sour</h2>
              <h3 className="text-xl sm:text-2xl text-white/90 mb-4 font-medium">FLUX.1 Krea</h3>
              <p className="text-white/80 text-sm sm:text-base mb-6 max-w-md leading-relaxed">
                We're happy to put weights of our FLUX.1 Krea model under Apache license. Download it from our model
                explorer and use it for commercial purposes.
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Navigation dots */}
      <div className="flex justify-center items-center gap-4 mt-6">
        <Button variant="ghost" size="sm" className="p-2 hover:bg-muted/50">
          <ChevronLeft className="w-4 h-4" />
        </Button>
        <div className="flex gap-2">
          <div className="w-2 h-2 bg-primary rounded-full" />
          <div className="w-2 h-2 bg-muted rounded-full" />
        </div>
        <Button variant="ghost" size="sm" className="p-2 hover:bg-muted/50">
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </section>
  )
}
