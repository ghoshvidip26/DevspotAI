import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { RankedEvent } from "@/lib/scoring"
import { ExternalLink, MapPin, Calendar, Zap, ArrowRight } from "lucide-react"

interface EventCardProps {
  event: RankedEvent
  actionLabel?: string
}

export function EventCard({ event, actionLabel = "Register Now" }: EventCardProps) {
  // Determine source color
  const sourceColor = event.url.includes("lu.ma") ? "text-pink-400" : 
                     event.url.includes("meetup.com") ? "text-red-400" : 
                     "text-orange-400";

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[2rem] border border-zinc-800/50 bg-zinc-950/40 backdrop-blur-md transition-all duration-500 hover:border-cyan-500/40 hover:shadow-[0_0_50px_rgba(34,211,238,0.1)]">
      {/* Top Image Section */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.src = "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80";
          }}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
        
        {/* Match Score Badge */}
        <div className="absolute right-4 top-4">
          <div className="flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md border border-white/10">
            <Zap className="h-3 w-3 text-yellow-400 fill-yellow-400" />
            {((event.networkingScore + event.technicalScore) / 2).toFixed(1)} Match
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
            <Calendar className="h-3.5 w-3.5 text-cyan-500/70" />
            <span>{event.date}</span>
          </div>
          <span className={`text-[10px] font-black uppercase tracking-widest ${sourceColor}`}>
            {event.url.includes("lu.ma") ? "Luma" : event.url.includes("meetup") ? "Meetup" : "Eventbrite"}
          </span>
        </div>

        <h3 className="mb-3 text-xl font-bold leading-snug text-white group-hover:text-cyan-400 transition-colors line-clamp-2">
          {event.title}
        </h3>

        <div className="mb-4 flex items-center gap-2 text-xs text-zinc-400">
          <MapPin className="h-3.5 w-3.5 text-zinc-600" />
          <span className="line-clamp-1">{event.venue}</span>
        </div>

        <p className="mb-6 line-clamp-2 text-xs leading-relaxed text-zinc-500">
          {event.description}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-center justify-between gap-4">
          <div className="flex gap-1.5">
            {event.category.slice(0, 2).map((cat) => (
              <Badge key={cat} variant="outline" className="rounded-md border-zinc-800 bg-transparent px-2 py-0.5 text-[9px] font-medium text-zinc-400">
                {cat}
              </Badge>
            ))}
          </div>
          
          <Button 
            asChild 
            variant="ghost" 
            className="h-9 rounded-full px-4 text-xs font-bold text-white hover:bg-white hover:text-black transition-all group/btn"
          >
            <a href={event.url} target="_blank" rel="noopener noreferrer">
              {actionLabel}
              <ArrowRight className="ml-2 h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
            </a>
          </Button>
        </div>
      </div>
    </article>
  )
}
