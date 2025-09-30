import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ImageIcon, Video, Zap, Sparkles, Edit3, PenTool, ArrowRightLeft, GraduationCap } from "lucide-react"

const tools = [
  {
    name: "Image",
    description: "Create images with text prompts",
    icon: ImageIcon,
    color: "bg-blue-600",
    isNew: true,
  },
  {
    name: "Video",
    description: "Generate videos with Kling, Luma, and more",
    icon: Video,
    color: "bg-amber-500",
    isNew: false,
  },
  {
    name: "Realtime",
    description: "Real-time rendering as a camera",
    icon: Zap,
    color: "bg-teal-500",
    isNew: false,
  },
  {
    name: "Enhancer",
    description: "Enhance and upscale images and videos",
    icon: Sparkles,
    color: "bg-violet-500",
    isNew: true,
  },
  {
    name: "Edit",
    description: "Edit images with AI or manual tools",
    icon: Edit3,
    color: "bg-emerald-500",
    isNew: true,
  },
  {
    name: "Motion Lineart",
    description: "AI-powered line art animation",
    icon: PenTool,
    color: "bg-pink-500",
    isNew: true,
  },
  {
    name: "Motion Transfer",
    description: "Transfer motion between videos",
    icon: ArrowRightLeft,
    color: "bg-orange-500",
    isNew: true,
  },
  {
    name: "Train",
    description: "Train your own AI models",
    icon: GraduationCap,
    color: "bg-red-500",
    isNew: false,
  },
]

export function ToolsGrid() {
  return (
    <section className="px-4 sm:px-6 py-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Generate</h2>
          <Button variant="link" className="text-primary hover:text-primary/80">
            View all
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tools.map((tool) => (
            <Card
              key={tool.name}
              className="p-4 hover:bg-card/80 transition-all duration-200 cursor-pointer border border-border/50 hover:border-border"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 ${tool.color} rounded-lg flex items-center justify-center shadow-sm`}>
                  <tool.icon className="w-5 h-5 text-white" />
                </div>
                {tool.isNew && (
                  <Badge variant="secondary" className="bg-accent text-accent-foreground text-xs font-medium">
                    New
                  </Badge>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-medium text-sm mb-1">{tool.name}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{tool.description}</p>
                </div>
                <Button variant="outline" size="sm" className="w-full bg-transparent hover:bg-muted/50">
                  Open
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
