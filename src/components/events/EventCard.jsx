import Image from "next/image";
import React from "react";
import { CURRENT_BOARD_YEAR, formatEventDate } from "@/data/eventData";

const EventCard = ({
  badgeText,
  imageSrc,
  altText = "Event Image",
  title,
  description,
  boardYear,
  date,
  imagePosition = "50% 50%",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}) => {
  const isCurrentBoard = boardYear === CURRENT_BOARD_YEAR;
  const badgeLabel = badgeText || formatEventDate(date);

  return (
    <div className="group rounded-xl overflow-hidden shadow-lg dark:shadow-2xl bg-white dark:bg-gray-800/40 border border-slate-300/50 dark:border-gray-700/50 transition-all duration-300 hover:scale-[1.02] hover:bg-slate-50 dark:hover:bg-gray-800 hover:border-blue-400 dark:hover:border-blue-500/30 flex flex-col h-full backdrop-blur-sm">
      {/* Image Container */}
      <div className="relative aspect-video overflow-hidden">
        {imageSrc && (
          <Image
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src={imageSrc}
            alt={altText}
            fill
            sizes={sizes}
            loading="lazy"
            style={{ objectPosition: imagePosition }}
          />
        )}
        {/* Badge */}
        {badgeLabel && (
          <div
            className={`absolute top-4 right-4 ${isCurrentBoard ? "bg-blue-600" : "bg-gray-600"} text-white px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-lg backdrop-blur-md`}
          >
            {date && !badgeText ? (
              <time dateTime={date}>{badgeLabel}</time>
            ) : (
              badgeLabel
            )}
          </div>
        )}
        {/* Year Overly for Past Events */}
        {boardYear && !isCurrentBoard && (
          <div className="absolute bottom-4 left-4 bg-black/60 text-white px-2 py-1 rounded text-xs font-mono backdrop-blur-sm">
            Board {boardYear}
          </div>
        )}
      </div>

      <div className="p-6 flex flex-col flex-grow">
        {/* Title */}
        <h2 className="text-xl font-bold mb-3 text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300 line-clamp-2">
          {title}
        </h2>

        {/* Description */}
        <p className="text-slate-600 dark:text-gray-400 text-sm leading-relaxed mb-4 flex-grow line-clamp-3">
          {description}
        </p>

        {/* Visual Decoration */}
        <div className="mt-auto pt-4 border-t border-slate-300/50 dark:border-gray-700/30 flex justify-between items-center">
          <span className="text-[10px] uppercase tracking-widest text-slate-500 dark:text-gray-500 font-bold">
            {isCurrentBoard ? "Current Board" : "Legacy Archive"}
          </span>
          <div
            className={`h-1 w-12 ${isCurrentBoard ? "bg-blue-600 dark:bg-blue-500" : "bg-slate-400 dark:bg-gray-500"} rounded-full transition-all duration-300 group-hover:w-20`}
          />
        </div>
      </div>
    </div>
  );
};

export default EventCard;
