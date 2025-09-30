"use client"

import { Button } from "@/components/ui/button"
import { Home, Square, Pen, Triangle, User, HelpCircle, Settings, Sun, Moon } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

export function Navigation() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return (
    <nav className="flex items-center justify-between px-4 py-3 bg-background border-b border-border">
      {/* Left side - Logo */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-sm">#</span>
        </div>
        <span className="text-muted-foreground text-sm hidden sm:inline">businesscontentcreator</span>
      </div>

      {/* Center - Navigation icons */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="sm" className="p-2">
          <Home className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="p-2">
          <Square className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="p-2">
          <Pen className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="p-2">
          <Triangle className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="p-2">
          <User className="w-4 h-4" />
        </Button>
      </div>

      {/* Right side - User actions */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground hidden sm:inline">Gallery</span>
        <Button variant="ghost" size="sm" className="p-2">
          <HelpCircle className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="sm" className="p-2" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
          {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </Button>
        <Button variant="ghost" size="sm" className="p-2">
          <Settings className="w-4 h-4" />
        </Button>
        <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
          <span className="text-primary-foreground text-xs">U</span>
        </div>
      </div>
    </nav>
  )
}
