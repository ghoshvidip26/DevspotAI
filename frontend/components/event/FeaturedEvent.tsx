import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { RankedEvent } from "@/lib/scoring"
import { ExternalLink, Calendar, MapPin, Zap, ArrowRight } from "lucide-react"

interface FeaturedEventProps {
  event: RankedEvent
}

export function FeaturedEvent({ event }: FeaturedEventProps) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[2.5rem] border border-zinc-800/50 bg-zinc-950/50 shadow-2xl transition-all duration-500 hover:border-cyan-500/30 hover:shadow-cyan-500/5">
      {/* Image Section */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80";
          }}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
        
        <div className="absolute left-6 top-6">
          <Badge className="bg-cyan-500 text-black border-none font-bold tracking-wider">
            FEATURED
          </Badge>
        </div>

        <div className="absolute right-6 top-6">
          <div className="flex items-center gap-1.5 rounded-full bg-black/40 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md border border-white/10">
            <Zap className="h-3 w-3 text-yellow-400 fill-yellow-400" />
            AI MATCH: {((event.networkingScore + event.technicalScore) / 2).toFixed(1)}
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col p-8">
        <div className="mb-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-cyan-400">
          <Calendar className="h-3.5 w-3.5" />
          <span>{event.date}</span>
          <span className="h-1 w-1 rounded-full bg-zinc-700" />
          <span>{event.time}</span>
        </div>

        <h3 className="mb-4 text-2xl font-bold leading-tight text-white group-hover:text-cyan-400 transition-colors line-clamp-2">
          {event.title}
        </h3>

        <div className="mb-6 flex items-center gap-2 text-sm text-zinc-400">
          <MapPin className="h-4 w-4 text-zinc-500" />
          <span className="line-clamp-1">{event.venue}</span>
        </div>

        <p className="mb-8 line-clamp-2 text-sm leading-relaxed text-zinc-500">
          {event.description}
        </p>

        <div className="mt-auto flex items-center justify-between gap-4">
          <div className="flex gap-2">
            {event.category.slice(0, 2).map(cat => (
              <span key={cat} className="rounded-lg bg-zinc-900 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-zinc-500 border border-white/5">
                {cat}
              </span>
            ))}
          </div>

          <Button asChild className="rounded-full bg-white text-black hover:bg-cyan-400 transition-all group/btn">
            <a href={event.url} target="_blank" rel="noopener noreferrer">
              Explore
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover/btn:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>

      {/* Subtle border glow on hover */}
      <div className="absolute inset-0 pointer-events-none rounded-[2.5rem] border border-transparent transition-colors group-hover:border-cyan-500/20" />
    </article>
  )
}
