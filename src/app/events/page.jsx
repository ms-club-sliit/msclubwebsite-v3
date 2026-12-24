import Header from "@/components/common/Header";
import React from "react";
import EventSection from "@/components/events/EventSection";
import Footer from "@/components/common/Footer";
import Hero from "@/components/common/Hero";
import { SOCIAL_LINKS } from "@/constants/generalConstants";
import { CURRENT_BOARD_YEAR } from "@/data/eventData";

export const metadata = {
  title: "Events",
  description:
    "Workshops, hackathons and sessions organized by MS Club of SLIIT, from the current board and past boards.",
};

const page = () => {
  return (
    <>
      <Header />
      <Hero
        compact
        stamp={`Board ${CURRENT_BOARD_YEAR}`}
        title="Explore events"
        paragraph="Workshops, hackathons and sessions organized by our students to help you build skills and grow your network."
        button1Text="More info on Facebook"
        button1Link={SOCIAL_LINKS.FACEBOOK}
        button2Text="Subscribe on YouTube"
        button2Link={SOCIAL_LINKS.YOUTUBE}
      />
      <EventSection />
      <Footer />
    </>
  );
};

export default page;
