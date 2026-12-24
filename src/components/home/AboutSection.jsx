import React from "react";
import { Users2, Lightbulb, GraduationCap } from "lucide-react";

const features = [
  {
    Icon: Users2,
    title: "Student-led community",
    description:
      "Founded by students, for students. We're a diverse group from various disciplines united by our passion for technology.",
  },
  {
    Icon: Lightbulb,
    title: "Innovation hub",
    description:
      "We provide a platform for creative problem-solving, experimentation, and bringing innovative ideas to life.",
  },
  {
    Icon: GraduationCap,
    title: "Learning environment",
    description:
      "We bridge the gap between academic learning and industry requirements through hands-on workshops and projects.",
  },
];

const AboutSection = () => {
  return (
    <section className="px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <div>
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-fg md:text-4xl">
            Who we are
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-fg-2">
            MS Club of SLIIT is a community group that supports students on
            their way to becoming IT professionals. We encourage peer-to-peer
            learning, so knowledge grows organically. Our members are volunteers
            who give back to their community.
          </p>
        </div>

        <ul className="divide-y divide-line border-y border-line">
          {features.map(({ Icon, title, description }) => (
            <li key={title} className="flex gap-4 py-6">
              <Icon
                size={20}
                strokeWidth={1.5}
                className="mt-0.5 shrink-0 text-fg-3"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-[17px] font-medium text-fg">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-fg-2">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default AboutSection;
