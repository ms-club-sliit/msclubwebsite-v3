"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import slidesData from "@/data/heroSlides.json";
import { JOIN_FORM_URL } from "@/constants/generalConstants";

const EASE = [0.22, 1, 0.36, 1];

const Hero = ({
  title = "MS Club of SLIIT",
  paragraph = "A volunteer-run student community at SLIIT, bridging the skill gap between undergraduates and industry professionals since 2018.",
  stamp,
  button1Text = "Join the Club",
  button1Link = JOIN_FORM_URL,
  button1Target,
  button2Text = "Explore Events",
  button2Link = "/events",
  showSecondButton = true,
  button2Target,
  compact = false,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = slidesData;

  const goToSlide = (index) =>
    setCurrentSlide((index + slides.length) % slides.length);

  // Auto-advance the photo scene; keyed on currentSlide so any manual
  // navigation restarts the countdown instead of flipping right after a click.
  useEffect(() => {
    if (slides.length < 2) {
      return undefined;
    }
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearTimeout(timer);
  }, [currentSlide, slides.length]);

  const formatIndex = (n) => String(n).padStart(2, "0");

  // External links open in a new tab unless a target is passed explicitly;
  // internal routes and same-page anchors (e.g. "#social-media") stay in this tab.
  const linkProps = (href, target) => {
    const resolvedTarget =
      target ?? (/^https?:\/\//.test(href) ? "_blank" : undefined);
    return {
      href,
      target: resolvedTarget,
      rel: resolvedTarget === "_blank" ? "noopener noreferrer" : undefined,
    };
  };

  return (
    <section
      className={`relative isolate flex overflow-hidden bg-deep text-white ${
        compact
          ? "min-h-[440px] md:min-h-[520px]"
          : "min-h-[max(560px,calc(100svh-4rem))]"
      }`}
    >
      {/* Photo scene: every slide stacked, crossfaded with opacity */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        {slides.map((slide, index) => (
          <Image
            key={slide.id}
            src={slide.background}
            alt=""
            fill
            sizes="100vw"
            priority={index === 0}
            className={`object-cover transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Neutral scrim: darkest behind the text, lighter toward the photo's subject */}
        <div className="absolute inset-0 bg-[#07080d]/75 md:hidden" />
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#07080d]/90 via-[#07080d]/65 to-[#07080d]/25 md:block" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#07080d]/70 to-transparent" />
      </div>

      <div className="mx-auto flex w-full max-w-site flex-col px-6 md:px-8">
        <motion.div
          className={`max-w-2xl ${compact ? "py-20 md:py-24" : "py-24 md:py-32"} my-auto`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          {stamp && (
            <p className="mb-5 font-mono text-[13px] tabular-nums text-white/70">
              {stamp}
            </p>
          )}

          <h1
            className={`font-medium leading-[1.05] tracking-[-0.03em] text-white ${
              compact ? "text-4xl md:text-6xl" : "text-[2.75rem] md:text-7xl"
            }`}
          >
            {title}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-[1.6] text-white/75 md:text-xl md:leading-[1.55]">
            {paragraph}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              {...linkProps(button1Link, button1Target)}
              className="btn btn-lg btn-primary focus-visible:ring-offset-[#07080d]"
            >
              {button1Text}
            </Link>

            {showSecondButton && (
              <Link
                {...linkProps(button2Link, button2Target)}
                className="btn btn-lg border border-white/15 bg-white/10 text-white backdrop-blur-sm hover:bg-white/15 focus-visible:ring-offset-[#07080d]"
              >
                {button2Text}
              </Link>
            )}
          </div>
        </motion.div>

        {/* Slide controls, aligned with the text column */}
        {slides.length > 1 && (
          <div className="mb-8 flex items-center gap-4 md:mb-10">
            <div className="flex items-center gap-2">
              {[
                {
                  label: "Previous photo",
                  Icon: ChevronLeft,
                  step: -1,
                },
                { label: "Next photo", Icon: ChevronRight, step: 1 },
              ].map(({ label, Icon, step }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => goToSlide(currentSlide + step)}
                  aria-label={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white/80 backdrop-blur-sm transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
              ))}
            </div>
            <span className="font-mono text-xs tabular-nums text-white/60">
              {formatIndex(currentSlide + 1)} / {formatIndex(slides.length)}
            </span>
            <div className="flex items-center">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goToSlide(index)}
                  aria-label={`Show photo ${index + 1}`}
                  aria-current={index === currentSlide}
                  className="group flex h-8 items-center px-1"
                >
                  <span
                    className={`block h-0.5 w-6 rounded-full transition-colors ${
                      index === currentSlide
                        ? "bg-white"
                        : "bg-white/30 group-hover:bg-white/60"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;
