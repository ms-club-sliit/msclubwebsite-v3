import Image from "next/image";
import React from "react";
import { formatEventDate } from "@/data/eventData";

const EventCard = ({
  imageSrc,
  altText = "Event photo",
  title,
  description,
  boardYear,
  date,
  imagePosition = "50% 50%",
  featured = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}) => {
  const dateLabel = formatEventDate(date);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card transition-colors hover:border-line-strong">
      <div
        className={`relative overflow-hidden bg-raised ${
          featured
            ? "aspect-[16/10] lg:aspect-auto lg:flex-1"
            : "aspect-[16/10]"
        }`}
      >
        {imageSrc && (
          <Image
            className="object-cover"
            src={imageSrc}
            alt={altText}
            fill
            sizes={featured ? "(min-width: 1024px) 66vw, 100vw" : sizes}
            loading="lazy"
            style={{ objectPosition: imagePosition }}
          />
        )}
      </div>

      <div
        className={`flex flex-col ${featured ? "p-6 md:p-8" : "flex-1 p-5"}`}
      >
        {/* Signature stamp: date and board year */}
        <p className="stamp">
          {dateLabel && <time dateTime={date}>{dateLabel}</time>}
          {dateLabel && boardYear && <span aria-hidden="true"> · </span>}
          {boardYear && <span>Board {boardYear}</span>}
        </p>

        <h3
          className={`mt-2 font-medium text-fg line-clamp-2 ${
            featured
              ? "text-2xl leading-tight tracking-[-0.01em] md:text-[28px]"
              : "text-[17px] leading-snug"
          }`}
        >
          {title}
        </h3>

        {description && (
          <p
            className={`mt-2 text-sm leading-relaxed text-fg-2 ${
              featured ? "max-w-xl md:text-[15px]" : "line-clamp-3"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </article>
  );
};

export default EventCard;
