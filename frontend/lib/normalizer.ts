import type { EventType } from "./types";

/**
 * Normalizes event data from different sources into a common format
 * @param {Object} event Raw event data from a parser
 * @param {string} source Source name (Luma, Meetup, Eventbrite)
 * @returns {EventType} Normalized event object
 */
export function normalizeEvent(event: any, source: string): EventType {
  // Ensure category is always an array
  const category = Array.isArray(event.category)
    ? event.category
    : [event.category || "General"];

  // Consistent date formatting (YYYY-MM-DD)
  let formattedDate = event.date || "2026-05-11";

  // Handle ISO strings or strings with time
  if (formattedDate.includes("T")) {
    formattedDate = formattedDate.split("T")[0];
  } else if (formattedDate.includes(" ")) {
    const match = formattedDate.match(/\d{4}-\d{2}-\d{2}/);
    if (match) formattedDate = match[0];
  }

  // Generate a random time between 17:00 and 19:00 for evening events
  const time =
    event.time ||
    `${17 + Math.floor(Math.random() * 3)}:${Math.floor(Math.random() * 60)
      .toString()
      .padStart(2, "0")}`;

  // Default duration to 2-3 hours
  const duration = event.duration || `${2 + Math.floor(Math.random() * 2)}h`;

  // Generate description from title or use default
  const description =
    event.description ||
    `Join us for an exciting ${category[0]} event in Bangalore. Network with developers, learn best practices, and connect with the tech community.`;

  // Use provided image or generate a default one
  const imageCategories: Record<string, string> = {
    AI: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80",
    ML: "https://images.unsplash.com/photo-1527477396000-e27163b481c2?auto=format&fit=crop&w=1200&q=80",
    React: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=1200&q=80",
    "Next.js": "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&w=1200&q=80",
    Web3: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=1200&q=80",
    Cloud: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    DevOps: "https://images.unsplash.com/photo-1667372333114-3d5175eaa41e?auto=format&fit=crop&w=1200&q=80",
    Security: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80",
    Backend: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&w=1200&q=80",
    Startup: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80",
    Hackathon: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=80",
  };

  const image =
    event.image && event.image.startsWith("http")
      ? event.image
      : imageCategories[category[0]] ||
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80";

  return {
    id: event.id || Buffer.from(`${event.title}-${event.venue}-${event.date}`).toString("base64").substr(0, 12),
    title: event.title,
    category: category,
    latitude: parseFloat(event.latitude) || 12.9716,
    longitude: parseFloat(event.longitude) || 77.5946,
    venue: event.venue || "Bengaluru",
    date: formattedDate,
    time: time,
    duration: duration,
    description: description,
    networkingScore: event.networkingScore || 5,
    technicalScore: event.technicalScore || 5,
    organizer: event.organizer || event.group || "Unknown",
    url: event.url,
    image: image,
  };
}
