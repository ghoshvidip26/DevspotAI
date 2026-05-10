import { NextResponse } from "next/server";
import { runAnakinScrape, filterEvents } from "@/lib/scrape-utils";
import { parseLumaEvents } from "@/lib/parseLumaEvents";
import { parseMeetupEvents } from "@/lib/parseMeetupEvents";
import { parseEventbriteEvents } from "@/lib/parseEventbriteEvents";
import { normalizeEvent } from "@/lib/normalizer";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const location = searchParams.get("location") || undefined;
    const category = searchParams.get("category") || undefined;

    const results = await Promise.allSettled([
      runAnakinScrape("https://lu.ma/bengaluru", 20000),
      runAnakinScrape(
        "https://www.meetup.com/find/?location=in--Bangalore&source=EVENTS",
        20000,
      ),
      runAnakinScrape(
        "https://www.eventbrite.com/d/india--bangalore/science-and-tech--events/",
        20000,
      ),
    ]);

    const lumaEvents =
      results[0].status === "fulfilled"
        ? parseLumaEvents(results[0].value.html).map((e: any) =>
            normalizeEvent(e, "Luma"),
          )
        : [];
    const meetupEvents =
      results[1].status === "fulfilled"
        ? parseMeetupEvents(results[1].value.html).map((e: any) =>
            normalizeEvent(e, "Meetup"),
          )
        : [];
    const ebEvents =
      results[2].status === "fulfilled"
        ? parseEventbriteEvents(results[2].value.html).map((e: any) =>
            normalizeEvent(e, "Eventbrite"),
          )
        : [];

    let allEvents = [...lumaEvents, ...meetupEvents, ...ebEvents];
    allEvents = filterEvents(allEvents, { location, category });

    if (
      allEvents.length === 0 &&
      results.some((r) => r.status === "rejected")
    ) {
      const errors = results
        .filter((r) => r.status === "rejected")
        .map((r) => (r as PromiseRejectedResult).reason.message)
        .join(", ");
      throw new Error(`Scraping failed: ${errors}`);
    }

    return NextResponse.json({
      status: "success",
      total: allEvents.length,
      events: allEvents,
      sources: {
        luma: results[0].status,
        meetup: results[1].status,
        eventbrite: results[2].status,
      },
    });
  } catch (error: any) {
    console.error("[Scrape API Error]", error.message);
    return NextResponse.json(
      { status: "error", message: error.message },
      { status: 500 },
    );
  }
}
