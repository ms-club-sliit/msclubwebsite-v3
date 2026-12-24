"use client";

import React, { useState } from "react";
import Image from "next/image";
import boardMembers from "@/data/boardMembers.json";
import { FaLinkedin, FaGithub, FaFacebook, FaInstagram } from "react-icons/fa";

// Only these networks are shown; other keys in boardMembers.json are ignored.
const SOCIALS = [
  { key: "linkedin", label: "LinkedIn", Icon: FaLinkedin },
  { key: "github", label: "GitHub", Icon: FaGithub },
  { key: "facebook", label: "Facebook", Icon: FaFacebook },
  { key: "instagram", label: "Instagram", Icon: FaInstagram },
];

// "2026" -> "2026/27"
const boardLabel = (year) =>
  `${year}/${String((parseInt(year, 10) + 1) % 100).padStart(2, "0")}`;

export default function Team() {
  const [currentYearIndex, setCurrentYearIndex] = useState(0);
  const currentTeam = boardMembers[currentYearIndex];

  return (
    <section className="border-y border-line bg-card px-6 py-16 md:px-8 md:py-24">
      <div className="mx-auto max-w-site">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-fg md:text-4xl">
              Meet our team
            </h2>
            <p className="mt-3 text-[15px] text-fg-2">
              Board{" "}
              <span className="font-mono tabular-nums">
                {boardLabel(currentTeam.year)}
              </span>
            </p>
          </div>

          {/* Year switcher */}
          <div
            role="tablist"
            aria-label="Board year"
            className="-mx-6 flex gap-1 overflow-x-auto px-6 md:mx-0 md:px-0"
          >
            {boardMembers.map((team, index) => {
              const isActive = index === currentYearIndex;
              return (
                <button
                  key={team.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCurrentYearIndex(index)}
                  className={`h-9 shrink-0 rounded-lg border px-3 font-mono text-[13px] tabular-nums transition-colors ${
                    isActive
                      ? "border-line-strong bg-raised text-fg"
                      : "border-transparent text-fg-3 hover:text-fg"
                  }`}
                >
                  {boardLabel(team.year)}
                </button>
              );
            })}
          </div>
        </div>

        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
          {currentTeam.board.map((member) => {
            const links = SOCIALS.filter(
              ({ key }) => member.socialmedia?.[key],
            );
            return (
              <li key={`${currentTeam.year}-${member.id}`}>
                <div className="relative aspect-square overflow-hidden rounded-xl bg-raised">
                  <Image
                    src={member.image || "/boards/maleAvatar.jpg"}
                    alt={`${member.name}, ${member.position}`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <h3 className="mt-4 text-[15px] font-medium leading-snug text-fg">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm text-fg-2">{member.position}</p>

                {links.length > 0 && (
                  <div className="-ml-2 mt-2 flex">
                    {links.map(({ key, label, Icon }) => (
                      <a
                        key={key}
                        href={member.socialmedia[key]}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} on ${label}`}
                        title={label}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-fg-3 transition-colors hover:bg-raised hover:text-fg"
                      >
                        <Icon size={16} />
                      </a>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
