"use client"

import type React from "react"
import { useState, useEffect, Suspense } from "react"
import { Search, History, Monitor, Info, Globe, Layers, Zap, Smartphone, Cpu } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { cn } from "@/lib/utils"

const ERAS = [
  {
    id: 1995,
    year: "1995",
    name: "Early HTML",
    description: "The dawn of the public web. Purely document-based with basic tags and gray backgrounds.",
    traits: ["Gray backgrounds", "Blue hyperlinks", "Basic tables", "No CSS"],
    stack: ["HTML 2.0", "CGI", "Perl", "Netscape"],
    icon: Globe,
    color: "bg-blue-500",
  },
  {
    id: 2000,
    year: "2000",
    name: "Table Layouts",
    description: "Complex layouts achieved through nested tables and transparent spacer GIFs.",
    traits: ["Image slices", "Nested tables", "Custom scrollbars", "Marquees"],
    stack: ["HTML 3.2", "Classic CSS", "PHP", "ASP"],
    icon: Layers,
    color: "bg-emerald-500",
  },
  {
    id: 2005,
    year: "2005",
    name: "Flash & Skeuomorphism",
    description: "Rich interactive experiences and UI designed to look like real-world materials.",
    traits: ["Flash animations", "Bevels & Emboss", "Glossy buttons", "Drop shadows"],
    stack: ["Adobe Flash", "ActionScript", "jQuery", "MooTools"],
    icon: Zap,
    color: "bg-orange-500",
  },
  {
    id: 2010,
    year: "2010",
    name: "Web 2.0",
    description: "The social web. User-generated content, gradients, and rounded corners.",
    traits: ["Linear gradients", "Glass reflection", "Ajax loading", "Web fonts"],
    stack: ["HTML5", "CSS3", "Ruby on Rails", "AngularJS"],
    icon: History,
    color: "bg-cyan-500",
  },
  {
    id: 2015,
    year: "2015",
    name: "Flat Design",
    description: "Removing realism in favor of minimalism, typography, and vibrant colors.",
    traits: ["Long shadows", "Ghost buttons", "Solid colors", "Icon fonts"],
    stack: ["Sass", "Bootstrap", "React", "Vue"],
    icon: Monitor,
    color: "bg-rose-500",
  },
  {
    id: 2020,
    year: "2020",
    name: "Mobile-First",
    description: "Responsive layouts optimized for handheld devices and touch interactions.",
    traits: ["Dark mode", "CSS Grid", "Lottie animations", "Custom hooks"],
    stack: ["Next.js", "Tailwind CSS", "TypeScript", "Vite"],
    icon: Smartphone,
    color: "bg-indigo-500",
  },
  {
    id: 2025,
    year: "2025",
    name: "AI-Driven UI",
    description: "Generative interfaces that adapt in real-time to user intent and context.",
    traits: ["Fluid layouts", "Voice-first", "Auto-generated assets", "Intent prediction"],
    stack: ["AI SDK", "Edge Functions", "Vector DBs", "Wasm"],
    icon: Cpu,
    color: "bg-amber-500",
  },
]

function WebTimeMachineContent() {
  const [url, setUrl] = useState("")
  const [currentEraIndex, setCurrentEraIndex] = useState(5) // Default to 2020
  const [isLoading, setIsLoading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState("")

  const era = ERAS[currentEraIndex]

  const handleTravel = (e: React.FormEvent) => {
    e.preventDefault()
    if (!url) return
    setIsLoading(true)
    setTimeout(() => {
      setPreviewUrl(url.startsWith("http") ? url : `https://${url}`)
      setIsLoading(false)
    }, 1500)
  }

  // Effect to simulate loading when era changes
  useEffect(() => {
    if (previewUrl) {
      setIsLoading(true)
      const timer = setTimeout(() => setIsLoading(false), 800)
      return () => clearTimeout(timer)
    }
  }, [currentEraIndex, previewUrl])

  return (
    <div className="min-h-screen bg-background font-sans selection:bg-primary/20">
      {/* Background Glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div
          className={cn(
            "absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full blur-[120px] opacity-20 transition-all duration-1000",
            era.color,
          )}
        />
        <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,var(--color-primary)_0%,transparent_50%)] opacity-5" />
      </div>

      <main className="max-w-6xl mx-auto px-6 pt-16 pb-24">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-16 animate-in fade-in slide-in-from-top-4 duration-1000">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-pretty">
            Web Time <span className="text-primary">Machine</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Travel through the evolution of digital design. See how your favorite websites looked across the decades.
          </p>

          <form onSubmit={handleTravel} className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto mt-8">
            <div className="relative flex-1 group">
              <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-muted-foreground group-focus-within:text-primary transition-colors">
                <Search size={18} />
              </div>
              <Input
                type="text"
                placeholder="Enter a website URL (e.g. google.com)"
                className="pl-11 h-12 bg-card/50 backdrop-blur-sm border-border/50 focus:border-primary/50 transition-all"
                value={url}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setUrl(e.target.value)}
              />
            </div>
            <Button
              size="lg"
              className="h-12 px-8 font-medium shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all active:scale-95"
            >
              Travel Through Time
            </Button>
          </form>
        </div>

        {/* Timeline Section */}
        <div className="space-y-12 mb-16 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-200">
          <div className="relative px-2">
            <Slider
              value={[currentEraIndex]}
              min={0}
              max={ERAS.length - 1}
              step={1}
              onValueChange={([val]: number[]) => setCurrentEraIndex(val)}
              className="relative z-10"
            />
            <div className="flex justify-between mt-6">
              {ERAS.map((e, idx) => (
                <button
                  key={e.id}
                  onClick={() => setCurrentEraIndex(idx)}
                  className={cn(
                    "flex flex-col items-center gap-2 group transition-all",
                    currentEraIndex === idx ? "opacity-100 scale-110" : "opacity-40 hover:opacity-60",
                  )}
                >
                  <span
                    className={cn(
                      "text-sm font-bold",
                      currentEraIndex === idx ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {e.year}
                  </span>
                  <div
                    className={cn(
                      "w-1 h-1 rounded-full transition-all",
                      currentEraIndex === idx ? "h-4 bg-primary" : "bg-muted-foreground group-hover:h-2",
                    )}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Era Info Panel */}
          <div className="grid md:grid-cols-[1fr_2fr] gap-8 items-start">
            <Card className="border-none shadow-xl bg-card/40 backdrop-blur-md overflow-hidden animate-in zoom-in-95 duration-500">
              <div className={cn("h-2 w-full", era.color)} />
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center gap-4">
                  <div className={cn("p-3 rounded-2xl text-white shadow-lg", era.color)}>
                    <era.icon size={24} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">{era.year}</h3>
                    <h2 className="text-2xl font-bold leading-tight">{era.name}</h2>
                  </div>
                </div>

                <p className="text-muted-foreground leading-relaxed">{era.description}</p>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-2">
                      <Zap size={12} /> Key Visual Traits
                    </h4>
                    <ul className="grid grid-cols-1 gap-2">
                      {era.traits.map((trait) => (
                        <li key={trait} className="text-sm flex items-center gap-2 text-foreground/80">
                          <div className="w-1 h-1 rounded-full bg-border" />
                          {trait}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border/50">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      Tech Stack Highlights
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {era.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[10px] font-bold px-2 py-1 rounded bg-secondary text-secondary-foreground border border-border/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Browser Preview Area */}
            <div className="space-y-4">
              <div className="flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <Monitor size={16} className="text-muted-foreground" />
                  <span className="text-xs font-medium text-muted-foreground">
                    {previewUrl ? `Previewing ${url} — ${era.year} ${era.name}` : "Browser Preview"}
                  </span>
                </div>
                {previewUrl && (
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-tighter">
                      Live Sync
                    </span>
                  </div>
                )}
              </div>

              <div className="relative group">
                {/* Browser Frame */}
                <div className="rounded-2xl border border-border/50 bg-card shadow-2xl overflow-hidden min-h-[480px] flex flex-col transition-all duration-700">
                  {/* Browser Toolbar */}
                  <div className="h-10 bg-secondary/30 border-b border-border/50 flex items-center px-4 gap-3">
                    <div className="flex gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full bg-red-400/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-amber-400/50" />
                      <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/50" />
                    </div>
                    <div className="flex-1 max-w-sm h-6 bg-background/50 rounded-md border border-border/30 flex items-center px-3 gap-2">
                      <Globe size={10} className="text-muted-foreground" />
                      <span className="text-[10px] text-muted-foreground truncate font-mono">
                        {previewUrl || "about:blank"}
                      </span>
                    </div>
                  </div>

                  {/* Browser Content */}
                  <div className="flex-1 relative bg-white overflow-hidden">
                    {isLoading && (
                      <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-card/80 backdrop-blur-sm animate-in fade-in duration-300">
                        <div className="w-48 h-1 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary animate-progress origin-left" />
                        </div>
                        <p className="mt-4 text-xs font-bold text-muted-foreground uppercase tracking-widest animate-pulse">
                          Reconstructing {era.year}...
                        </p>
                      </div>
                    )}

                    {!previewUrl ? (
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12 space-y-6 animate-in fade-in duration-1000">
                        <div className="w-32 h-32 rounded-3xl bg-muted/30 flex items-center justify-center text-muted-foreground/30 relative overflow-hidden group">
                          <History size={64} className="group-hover:scale-110 transition-transform duration-700" />
                          <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="text-xl font-bold">Time Portal Locked</h3>
                          <p className="text-sm text-muted-foreground max-w-xs">
                            Enter a URL above and select a year to begin your journey through the history of the web.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div
                        className={cn(
                          "absolute inset-0 p-8 flex flex-col gap-6 overflow-auto transition-all duration-1000",
                          era.id < 2010 ? "font-serif text-[#0000ee]" : "font-sans",
                        )}
                        style={{
                          backgroundColor: era.id === 1995 ? "#c0c0c0" : "white",
                          backgroundImage: era.id === 2000 ? "radial-gradient(#ddd 1px, transparent 1px)" : "none",
                          backgroundSize: "20px 20px",
                        }}
                      >
                        {/* Mock Website Content based on Era */}
                        <div className="flex justify-between items-center pb-4 border-b border-black/10">
                          <div
                            className={cn(
                              "text-2xl font-black uppercase tracking-tighter",
                              era.id >= 2015 ? "text-primary" : "text-black",
                            )}
                          >
                            {url.split(".")[0]}
                          </div>
                          <nav className="flex gap-4 text-xs font-bold uppercase">
                            {["Home", "Archives", "Contact"].map((item) => (
                              <span
                                key={item}
                                className={cn(
                                  era.id < 2005
                                    ? "underline cursor-pointer"
                                    : "hover:text-primary cursor-pointer transition-colors",
                                )}
                              >
                                {item}
                              </span>
                            ))}
                          </nav>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8 items-center">
                          <div className="space-y-4">
                            <h2
                              className={cn(
                                "font-bold leading-tight",
                                era.id >= 2020 ? "text-4xl" : "text-3xl",
                                era.id === 2005 ? "drop-shadow-[2px_2px_0px_rgba(0,0,0,0.1)]" : "",
                              )}
                            >
                              Welcome to the <span className={era.id < 2010 ? "italic underline" : ""}>{era.year}</span>{" "}
                              Experience
                            </h2>
                            <p className="text-sm leading-relaxed opacity-70">
                              This is how your website might have looked using {era.stack[0]} and{" "}
                              {era.traits[0].toLowerCase()}. Notice the {era.traits[1].toLowerCase()} and the overall{" "}
                              {era.name.toLowerCase()} aesthetic.
                            </p>
                            <Button
                              variant={era.id < 2010 ? "outline" : "default"}
                              className={cn(
                                "rounded-none",
                                era.id >= 2015 ? "rounded-full px-8" : "",
                                era.id === 2005
                                  ? "shadow-[inset_-2px_-2px_4px_rgba(0,0,0,0.5),inset_2px_2px_4px_rgba(255,255,255,0.8)] bg-blue-500 border-none text-white"
                                  : "",
                              )}
                            >
                              Explore More
                            </Button>
                          </div>
                          <div
                            className={cn(
                              "aspect-video rounded-lg overflow-hidden flex items-center justify-center relative",
                              era.id === 2000 ? "border-4 border-double border-gray-400" : "bg-muted/10",
                              era.id === 2005 ? "bg-black" : "",
                            )}
                          >
                            {era.id === 2005 ? (
                              <div className="text-white text-center">
                                <Zap className="mx-auto mb-2 animate-pulse text-blue-400" />
                                <span className="text-[10px] font-mono">Loading Flash Player...</span>
                              </div>
                            ) : (
                              <Globe size={48} className="text-muted-foreground/20" />
                            )}
                            <div className="absolute top-2 right-2 flex gap-1">
                              {[1, 2, 3].map((i) => (
                                <div key={i} className="w-1 h-1 rounded-full bg-muted-foreground/30" />
                              ))}
                            </div>
                          </div>
                        </div>

                        {era.id === 2025 && (
                          <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/10 flex items-center gap-6 animate-in slide-in-from-bottom-2">
                            <div className="p-3 bg-primary/10 rounded-xl text-primary">
                              <Cpu size={20} />
                            </div>
                            <div>
                              <h4 className="text-sm font-bold">AI Assistant Active</h4>
                              <p className="text-xs text-muted-foreground">
                                Generative UI components have been synthesized for your current session.
                              </p>
                            </div>
                            <Button size="sm" variant="ghost" className="ml-auto text-primary">
                              Optimize
                            </Button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-primary/10 rounded-full blur-2xl -z-10 group-hover:scale-150 transition-transform duration-1000" />
              </div>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <section className="mt-32 pt-16 border-t border-border/30">
          <div className="grid md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-primary">
                <Info size={20} />
              </div>
              <h3 className="text-xl font-bold">How it worked back then</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Before modern browsers, the web was a wild frontier. Developers struggled with browser
                incompatibilities, limited bandwidth, and basic styling capabilities. Every era brought a new paradigm
                of design.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center text-accent-foreground">
                <History size={20} />
              </div>
              <h3 className="text-xl font-bold">Preserving Digital History</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                The Web Time Machine uses architectural markers to reconstruct the "feel" of each period. From the
                spacer GIFs of 2000 to the generative agents of 2025.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-xl bg-secondary flex items-center justify-center text-secondary-foreground">
                <Zap size={20} />
              </div>
              <h3 className="text-xl font-bold">The Future is Here</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                As we move into the AI-driven era, interfaces are becoming more personal and fluid. The next 30 years of
                web design will be written by intelligence and intent.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/30 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-black text-sm">
              W
            </div>
            <span className="font-bold tracking-tight">Web Time Machine</span>
          </div>
          <div className="flex gap-8 text-sm text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors">
              Documentation
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Archive
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Privacy
            </a>
          </div>
          <p className="text-xs text-muted-foreground">© 2025 Web History Project. All design rights reserved.</p>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes progress {
          0% { transform: scaleX(0); }
          50% { transform: scaleX(0.7); }
          100% { transform: scaleX(1); }
        }
        .animate-progress {
          animation: progress 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}

export default function WebTimeMachine() {
  return (
    <Suspense fallback={null}>
      <WebTimeMachineContent />
    </Suspense>
  )
}
