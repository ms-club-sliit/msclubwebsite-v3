import React from "react";
import Link from "next/link";
import EventCard from "@/components/events/EventCard";
import { ArrowRight } from "lucide-react";
import { workshopData, sortEventsNewestFirst } from "@/data/eventData";

// Number of event cards shown in the home page "Event Highlights" section.
const HIGHLIGHT_COUNT = 3;

const EventsSection = () => {
  // Latest events, newest first. The first one leads, the rest sit beside it.
  const [lead, ...rest] = sortEventsNewestFirst(workshopData).slice(
    0,
    HIGHLIGHT_COUNT,
  );

  const cardProps = (event) => ({
    imageSrc: event.imageSrc,
    altText: event.altText || event.title,
    title: event.title,
    description: event.description,
    boardYear: event.boardYear,
    date: event.date,
    imagePosition: event.imagePosition,
  });

  return (
    <section id="events" className="px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-site">
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-fg md:text-4xl">
              Event highlights
            </h2>
            <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-fg-2">
              Recent workshops and events organized by MS Club
            </p>
          </div>
          {lead && (
            <Link
              href="/events"
              className="group inline-flex items-center gap-2 text-[15px] font-medium text-accent-ink"
            >
              View all events
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          )}
        </div>

        {lead ? (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 lg:row-span-2">
              <EventCard {...cardProps(lead)} featured />
            </div>
            {rest.map((event) => (
              <EventCard key={event.id} {...cardProps(event)} />
            ))}
          </div>
        ) : (
          <p className="py-12 text-center text-fg-3">No events to show yet</p>
        )}
      </div>
    </section>
  );
};

export default EventsSection;
