import React from "react";
import BenefitCard from "./BenefitCard";
import {
  CodeIcon,
  UsersIcon,
  TrophyIcon,
  BriefcaseIcon,
  Users2Icon,
  AwardIcon,
} from "lucide-react";

const benefits = [
  {
    Icon: CodeIcon,
    title: "Skill development",
    description:
      "Access workshops, training sessions, and resources to build in-demand technical skills",
  },
  {
    Icon: UsersIcon,
    title: "Networking",
    description:
      "Connect with industry professionals, alumni, and like-minded peers",
  },
  {
    Icon: TrophyIcon,
    title: "Competitions",
    description:
      "Participate in hackathons, coding challenges, and other tech competitions",
  },
  {
    Icon: BriefcaseIcon,
    title: "Career opportunities",
    description: "Get access to internships, job openings, and career guidance",
  },
  {
    Icon: Users2Icon,
    title: "Community",
    description:
      "Be part of a supportive community that shares knowledge and experiences",
  },
  {
    Icon: AwardIcon,
    title: "Recognition",
    description:
      "Gain recognition for your projects and contributions to the tech community",
  },
];

const BenefitsSection = () => {
  return (
    <section className="px-6 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-site">
        <div className="mb-12 max-w-xl">
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-fg md:text-4xl">
            Benefits of membership
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-fg-2">
            Membership is free. Here is what it gives you.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} {...benefit} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
