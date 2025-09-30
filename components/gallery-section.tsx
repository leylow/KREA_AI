import { Button } from "@/components/ui/button"
import { Upload, Printer } from "lucide-react"

export function GallerySection() {
  return (
    <section className="px-4 sm:px-6 py-8 border-t border-border bg-card/30">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
          <h2 className="text-2xl font-semibold">Gallery</h2>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="hover:bg-muted/50 bg-transparent">
              <Upload className="w-4 h-4 mr-2" />
              Legal
            </Button>
            <Button variant="outline" size="sm" className="hover:bg-muted/50 bg-transparent">
              <Printer className="w-4 h-4 mr-2" />
              Pricing
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-8 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-sm">
              <span className="text-primary-foreground font-bold text-sm">#</span>
            </div>
            <span className="text-xl font-semibold">Krea AI</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <span className="text-sm">curated by</span>
            <div className="flex items-center gap-1">
              <div className="w-6 h-6 bg-white rounded flex items-center justify-center shadow-sm">
                <span className="text-black font-bold text-xs">M</span>
              </div>
              <span className="font-semibold text-foreground">Mobbin</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
