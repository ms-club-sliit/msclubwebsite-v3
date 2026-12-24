"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  workshopData,
  sortEventsNewestFirst,
  CURRENT_BOARD_YEAR,
} from "@/data/eventData";
import EventCard from "./EventCard";
import BackgroundContainer from "@/components/common/BackgroundContainer";

const EASE = [0.22, 1, 0.36, 1];

const TABS = [
  { id: "current", label: "Current board" },
  { id: "past", label: "Past boards" },
];

const EventSection = () => {
  const [activeTab, setActiveTab] = useState("current"); // 'current' or 'past'

  const sortedEvents = sortEventsNewestFirst(workshopData);
  const currentEvents = sortedEvents.filter(
    (event) => event.boardYear === CURRENT_BOARD_YEAR,
  );
  const pastEvents = sortedEvents.filter(
    (event) => event.boardYear !== CURRENT_BOARD_YEAR,
  );
  const events = activeTab === "current" ? currentEvents : pastEvents;
  const counts = { current: currentEvents.length, past: pastEvents.length };

  // Horizontal swipe switches tabs on touch screens
  const swipeConfidenceThreshold = 10000;
  const onDragEnd = (_e, { offset, velocity }) => {
    const swipe = Math.abs(offset.x) * velocity.x;
    if (swipe < -swipeConfidenceThreshold && activeTab === "current") {
      setActiveTab("past");
    } else if (swipe > swipeConfidenceThreshold && activeTab === "past") {
      setActiveTab("current");
    }
  };

  return (
    <BackgroundContainer>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Events by board"
          className="inline-flex self-start rounded-xl border border-line bg-raised p-1"
        >
          {TABS.map(({ id, label }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(id)}
                className={`flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-card text-fg shadow-[0_1px_2px_rgba(0,0,0,0.06)] ring-1 ring-line"
                    : "text-fg-2 hover:text-fg"
                }`}
              >
                {label}
                <span className="font-mono text-xs tabular-nums text-fg-3">
                  {counts[id]}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-sm text-fg-3">
          {activeTab === "current"
            ? `Events run by board ${CURRENT_BOARD_YEAR}`
            : "Events from earlier boards"}
        </p>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: EASE }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          onDragEnd={onDragEnd}
          style={{ touchAction: "pan-y" }}
        >
          {events.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  imageSrc={event.imageSrc}
                  altText={event.altText || event.title}
                  title={event.title}
                  description={event.description}
                  boardYear={event.boardYear}
                  date={event.date}
                  imagePosition={event.imagePosition}
                />
              ))}
            </div>
          ) : (
            <p className="py-16 text-center text-fg-3">No events to show yet</p>
          )}
        </motion.div>
      </AnimatePresence>

      <p className="mt-8 text-center text-[13px] text-fg-3 sm:hidden">
        Swipe left or right to switch boards
      </p>
    </BackgroundContainer>
  );
};

export default EventSection;
