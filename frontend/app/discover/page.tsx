"use client"

import { useMemo, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select"
import { EventGrid } from "@/components/event/EventGrid"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { useEvents } from "@/lib/use-events"
import { rankEvents, type RankedEvent, type SortOption } from "@/lib/scoring"
import { LoadingState } from "@/components/ui/LoadingState"
import { Loader2, RefreshCw } from "lucide-react"

const categories = [
  "All",
  "AI",
  "ML",
  "React",
  "Next.js",
  "Web3",
  "Cloud",
  "DevOps",
  "Security",
  "Backend",
  "Startup",
  "Hackathon",
]

const sources = [
  { id: "all", label: "All Sources" },
  { id: "luma", label: "Luma" },
  { id: "meetup", label: "Meetup" },
  { id: "eventbrite", label: "Eventbrite" },
]

const origin = { latitude: 12.9716, longitude: 77.5946 }

export default function DiscoverPage() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [sortBy, setSortBy] = useState<SortOption>("recommended")
  const [source, setSource] = useState("all")

  const { events, loading, error, refresh } = useEvents(source)

  const rankedEvents = useMemo(() => {
    const matched = events.filter((event) => {
      const search = query.toLowerCase()
      const title = (event.title || "").toLowerCase()
      const venue = (event.venue || "").toLowerCase()
      const categoryMatch = category === "All" || (event.category && event.category.includes(category))
      const queryMatch = !search || title.includes(search) || venue.includes(search)
      return categoryMatch && queryMatch
    })

    return rankEvents(matched, category === "All" ? ["AI"] : [category], origin, sortBy)
  }, [events, category, query, sortBy])

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-zinc-800/70 bg-zinc-950/90 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.35)]">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.28em] text-cyan-300/80">Discover</p>
                <h1 className="mt-3 text-4xl font-semibold text-white">All Bangalore developer events</h1>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-400">
                  Filter by category, search for venues, and sort by AI-ranked relevance or commute distance.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                <Input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search events"
                />
                <Select value={source} onValueChange={setSource}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Source" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Event Source</SelectLabel>
                      {sources.map((s) => (
                        <SelectItem key={s.id} value={s.id}>{s.label}</SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortOption)}>
                  <SelectTrigger size="default" className="w-full">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Sort events</SelectLabel>
                      <SelectItem value="recommended">Recommended</SelectItem>
                      <SelectItem value="distance">Nearest</SelectItem>
                      <SelectItem value="networking">Networking first</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {categories.map((item) => (
                  <Button
                    key={item}
                    variant={category === item ? "default" : "outline"}
                    size="sm"
                    className="rounded-full text-xs uppercase tracking-[0.24em]"
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </Button>
                ))}
              </div>
              
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={() => refresh()} 
                disabled={loading}
                className="text-zinc-500 hover:text-white"
              >
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
                Refresh
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-800/70 bg-zinc-950/90 p-8 shadow-[0_30px_80px_rgba(15,23,42,0.35)]">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <p className="text-sm text-zinc-400">{rankedEvents.length} events found</p>
                {error && (
                  <p className="text-sm text-red-400 bg-red-400/10 px-3 py-1 rounded-full border border-red-400/20">
                    Live fetch failed: {error}
                  </p>
                )}
              </div>
            </div>

            {loading ? (
              <LoadingState />
            ) : events.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-zinc-500">No events found. Try a different source or category.</p>
                <Button variant="outline" className="mt-4" onClick={() => refresh()}>Retry</Button>
              </div>
            ) : (
              <EventGrid events={rankedEvents as RankedEvent[]} />
            )}
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}
