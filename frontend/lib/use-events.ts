import { useState, useEffect, useCallback } from "react";
import type { EventType } from "./types";
import { mockEvents } from "@/data/mockEvents";

export function useEvents(source: string = "all") {
  const [events, setEvents] = useState<EventType[]>(mockEvents);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`/api/scrape/${source}`);

      if (!response.ok) {
        throw new Error(`Failed to fetch events: ${response.statusText}`);
      }

      const data = await response.json();

      if (data.status === "success" && data.events) {
        setEvents(data.events);
      } else {
        throw new Error(data.message || "Invalid response format");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unknown error";
      console.warn(
        `Failed to fetch live events (${source}), using mock data:`,
        message,
      );
      setError(message);
      // Fallback to mock events if we don't have data yet
      if (events.length === 0 || events === mockEvents) {
        setEvents(mockEvents);
      }
    } finally {
      setLoading(false);
    }
  }, [source]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  return { events, loading, error, refresh: fetchEvents };
}
