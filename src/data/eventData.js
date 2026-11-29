// Board year shown under the "Current Board" tab on /events.
export const CURRENT_BOARD_YEAR = "26/27";

/**
 * Sorts events newest first (returns a new array).
 *
 * - `date`: "YYYY-MM" (or "YYYY-MM-DD" if the exact day is known). Newer dates come first.
 * - `order`: optional tie-breaker for events in the same month — lower numbers come first.
 * - Events without a `date` keep their original relative order and are placed after dated ones.
 */
export const sortEventsNewestFirst = (events) =>
  [...events].sort((a, b) => {
    if (a.date && b.date && a.date !== b.date) {
      return a.date < b.date ? 1 : -1;
    }
    if (Boolean(a.date) !== Boolean(b.date)) {
      return a.date ? -1 : 1;
    }
    const UNORDERED = Number.MAX_SAFE_INTEGER;
    return (a.order ?? UNORDERED) - (b.order ?? UNORDERED);
  });

/**
 * Formats a "YYYY-MM" / "YYYY-MM-DD" date as e.g. "Oct 2026".
 */
export const formatEventDate = (date) => {
  if (!date) {
    return "";
  }
  const [year, month] = date.split("-").map(Number);
  if (!month) {
    return String(year);
  }
  return new Date(Date.UTC(year, month - 1, 1)).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
};

export const workshopData = [
  {
    id: 22,
    boardYear: "26/27",
    date: "2026-10",
    order: 1,
    title: "Introduction to DevOps Workshop – by Sysco Labs",
    organizer: "Sysco Labs",
    description:
      "An Introduction to DevOps workshop by Sysco Labs, organized by MS Club of SLIIT in October 2026.",
    imageSrc: "/events/devops-workshop-sysco-labs-2026-10.jpg",
    altText:
      "A presenter speaking in front of a projector screen to students seated with laptops in a lecture hall",
    imagePosition: "50% 50%",
  },
  {
    id: 23,
    boardYear: "26/27",
    date: "2026-10",
    order: 2,
    title: "UI/UX Workshop – by TSA Media Group",
    organizer: "TSA Media Group",
    description:
      "A UI/UX workshop by TSA Media Group, organized by MS Club of SLIIT in October 2026.",
    imageSrc: "/events/uiux-workshop-tsa-media-group-2026-10.jpg",
    altText:
      "Large group photo of attendees giving a thumbs up in front of a purple projector screen",
    imagePosition: "50% 40%",
  },
  {
    id: 24,
    boardYear: "26/27",
    date: "2026-08",
    order: 1,
    title: "Mini Hackathon 2026",
    organizer: "MS Club of SLIIT",
    description:
      "Mini Hackathon 2026, organized by MS Club of SLIIT in August 2026.",
    imageSrc: "/events/mini-hackathon-2026-08.jpg",
    altText:
      "Group in black Mini Hackathon 26 t-shirts holding the Mini Hackathon 26 sign",
    imagePosition: "50% 50%",
  },
  {
    id: 25,
    boardYear: "26/27",
    date: "2026-08",
    order: 2,
    title: "Pitching Workshop – by Dijital Team",
    organizer: "Dijital Team",
    description:
      "A pitching workshop by Dijital Team, organized by MS Club of SLIIT in August 2026.",
    imageSrc: "/events/pitching-workshop-dijital-team-2026-08.jpg",
    altText:
      "A speaker in a Dijital Team t-shirt at a podium beside an application flow slide",
    imagePosition: "50% 45%",
  },
  {
    id: 26,
    boardYear: "26/27",
    date: "2026-04",
    order: 1,
    title: "Alpha Init",
    organizer: "MS Club of SLIIT",
    description:
      "Alpha Init, an event organized by MS Club of SLIIT in April 2026.",
    imageSrc: "/events/alpha-init-2026-04.jpg",
    altText:
      "Large group photo in a lecture hall with white desks and a clock on the wall",
    imagePosition: "50% 60%",
  },
  {
    id: 27,
    boardYear: "26/27",
    date: "2026-04",
    order: 2,
    title: "GitHub Dev Days",
    organizer: "MS Club of SLIIT",
    description:
      "GitHub Dev Days, organized by MS Club of SLIIT in April 2026, covering GitHub for beginners.",
    imageSrc: "/events/github-dev-days-2026-04.jpg",
    altText:
      "A speaker in a red hoodie presenting a GitHub For Beginners slide to students in a lecture hall",
    imagePosition: "50% 52%",
  },
  {
    id: 1,
    badgeText: "Mini Hackathon 2025",
    boardYear: "24/25",
    imageSrc: "/events/minihack25.jpeg",
    altText: "Mini Hackathon 2025",
    title: "Mini Hackathon 2025",
    description:
      "Mini Hackathon 2025 organized by MS Club of SLIIT .With  three  competitive rounds final top 10 teams showcased their innovative ideas for the real word problems.",
  },
  {
    id: 2,
    badgeText: "Gen AI",
    boardYear: "24/25",
    imageSrc: "/events/genai.jpg",
    altText: "Gen AI",
    title: "Gen AI",
    description:
      "Gen AI workshop organized by MS Club in collaboration with Postman. Helped students to learn about Gen AI and its features.",
  },

  {
    id: 3,
    badgeText: ".NET Workshop",
    boardYear: "24/25",
    imageSrc: "/events/net.jpg",
    altText: ".NET Workshop",
    title: ".NET Workshop",
    description:
      "A session on .NET framework organized by MS Club. This was conducted by industry experts from the Ascentic. It Helped students to learn about .NET framework from the industry experts.",
  },
  {
    id: 4,
    badgeText: "Blockchain & Web3 Workshop",
    boardYear: "24/25",
    imageSrc: "/events/web3.jpeg",
    altText: "Blockchain & Web3 Workshop",
    title: "Blockchain & Web3 Workshop",
    description:
      "A session on Blockchain organized by MS Club .This was conducted by industry experts from Maash . It was interactive session where students got to learn about blockchain and Web3.",
  },
  {
    id: 5,
    badgeText: "ITP GUIDE 10.1",
    boardYear: "24/25",
    imageSrc: "/events/itp10.jpg",
    altText: "ITP GUIDE 10.1",
    title: "ITP GUIDE 10.1",
    description:
      "A workshop conducted as a support for the ITP module by an Industry expert. Students gained hands on experience with MERN stack where they built a full completed application.",
  },
  {
    id: 6,
    badgeText: "Silver Jubilee",
    boardYear: "24/25",
    imageSrc: "/events/silverjublie.jpeg",
    altText: "Silver Jubilee",
    title: "Silver Jubilee",
    description:
      "As SLIIT celebrated 25 years , MS Club of SLIIT  presented innovation and creativity during the Silver Jubilee exhibition. We held a game corner and showcased our developed projects at the exhibition.",
  },
  {
    id: 7,
    badgeText: "ITP GUIDE 9.1",
    boardYear: "24/25",
    imageSrc: "/events/itp9.jpg",
    altText: "ITP GUIDE 9.1",
    title: "ITP GUIDE 9.1",
    description:
      "A workshop conducted as a support for the ITP module by Industry experts. Students gained hands on experience with Spring Boot and Next.js where they built a full completed application.",
  },
  {
    id: 8,
    badgeText: "Alpha Init",
    boardYear: "24/25",
    imageSrc: "/events/init.jpg",
    altText: "Alpha Init",
    title: "Alpha Init",
    description:
      "A networking event held for new and current members of MS Club of SLIIT. Members did networking activities and games and  new members got to know about each other.",
  },
  {
    id: 9,
    badgeText: "Rebuild Their Future : Phase 01",
    boardYear: "24/25",
    imageSrc: "/events/rebuild.jpeg",
    altText: "Rebuild Their Future : Phase 01",
    title: "Rebuild Their Future : Phase 01",
    description: "Udahena Junior School, Galagedara  with school suppliments.",
  },
  {
    id: 16,
    badgeText: "Mini Hackathon 2024",
    boardYear: "23/24",
    imageSrc: "/events/minihack24.jpeg",
    altText: "Mini Hackathon",
    title: "Mini Hackathon 2024",
    description:
      "MS Club organized a Mini Hackathon for the students of MS Club. The event was a great success and provided a platform for students to showcase their technical skills and creativity.",
  },
  {
    id: 17,
    badgeText: "Mini Hackathon 2023",
    boardYear: "22/23",
    imageSrc: "/events/minihack23.jpg",
    altText: "Mini Hackathon",
    title: "Mini Hackathon 2023",
    description:
      "MS Club organized a Mini Hackathon for the students of MS Club. The event was a great success and provided a platform for students to showcase their technical skills and creativity.",
  },
  {
    id: 18,
    badgeText: "Mini Hackathon 2022",
    boardYear: "22/21",
    imageSrc: "/events/minihack22.jpg",
    altText: "Mini Hackathon",
    title: "Mini Hackathon 2022",
    description:
      "MS Club organized a Mini Hackathon for the students of MS Club. The event was a great success and provided a platform for students to showcase their technical skills and creativity.",
  },
  {
    id: 19,
    badgeText: "Project managment session",
    boardYear: "23/24",
    imageSrc: "/events/PM session.jpeg",
    altText: "Project managment session",
    title: "Project managment session",
    description:
      "A session on project managment organized by MS club. Helped students to learn about project managment and its features.",
  },

  {
    id: 20,
    badgeText: "Annual General Meeting -2019",
    boardYear: "19/20",
    imageSrc: "/events/agm-2019.jpg",
    altText: "AGM-2019",
    title: "Annual General Meeting -2019",
    description: "Annual General Meeting of MS Club held on 2019.",
  },
  {
    id: 21,
    badgeText: "SLIIT Open Day - 2019",
    boardYear: "19/20",
    imageSrc: "/events/open-2019.jpg",
    altText: "Open Day",
    title: "SLIIT Open Day - 2019",
    description: "SLIIT Open day held on 2019.",
  },
];
