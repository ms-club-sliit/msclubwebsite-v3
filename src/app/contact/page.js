import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import Hero from "@/components/common/Hero";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaGithub,
} from "react-icons/fa";
import { Plus } from "lucide-react";
import BackgroundContainer from "@/components/common/BackgroundContainer";
import { SOCIAL_LINKS } from "@/constants/generalConstants";
import ContactForm from "@/components/contact/contactFormSection";

export const metadata = {
  title: "Contact",
  description:
    "Follow MS Club of SLIIT on social media, read answers to common questions, or send the club a message.",
};

// Handles match the URLs in SOCIAL_LINKS
const socialItems = [
  {
    name: "Facebook",
    handle: "msclubsliit",
    icon: FaFacebookF,
    href: SOCIAL_LINKS.FACEBOOK,
  },
  {
    name: "Instagram",
    handle: "@msclub.sliit",
    icon: FaInstagram,
    href: SOCIAL_LINKS.INSTAGRAM,
  },
  {
    name: "LinkedIn",
    handle: "msclubsliit",
    icon: FaLinkedinIn,
    href: SOCIAL_LINKS.LINKEDIN,
  },
  {
    name: "GitHub",
    handle: "ms-club-sliit",
    icon: FaGithub,
    href: SOCIAL_LINKS.GITHUB,
  },
];

const faqs = [
  {
    question: "What is the MS Club of SLIIT?",
    answer:
      "The MS Club of SLIIT is an MLSA-driven student community that aims to bridge the skill gap between an undergraduate and an industry professional. The club focuses on technology, innovation, leadership, and industry-level exposure for students.",
  },
  {
    question: "How can I join the MS Club of SLIIT?",
    answer:
      "To join the MS Club, you need to visit our website and fill out the registration form. Once you register, one of our members will contact you for a short interview. If you are selected after the interview, you will be added to the Alpha Group of the MS Club.",
  },
  {
    question: "Who can join the MS Club?",
    answer:
      "All SLIIT students from Year 1 to Year 4 are eligible to apply, regardless of their degree program.",
  },
  {
    question: "What is the Alpha Group of the MS Club?",
    answer:
      "The Alpha Group is the initial group you join after successfully completing the interview. Your contributions, work, and engagement will be evaluated during this phase. Based on your performance, you will later be moved to the main group of the MS Club of SLIIT.",
  },
  {
    question: "What can I gain by joining the MS Club?",
    answer: [
      "Meet industry experts and professionals",
      "Gain teamwork and leadership experience",
      "Improve problem-solving skills",
      "Learn development and design skills",
      "Take part in workshops, events, and hands-on activities",
    ],
  },
  {
    question: "What areas can I contribute to in the MS Club?",
    answer: [
      "Development",
      "Design",
      "Content Writing",
      "Public Speaking",
      "Event Management",
    ],
  },
];

const SectionHeading = ({ id, title, text }) => (
  <div id={id} className="mb-8 max-w-xl scroll-mt-24">
    <h2 className="text-3xl font-medium tracking-[-0.02em] text-fg md:text-4xl">
      {title}
    </h2>
    {text && (
      <p className="mt-3 text-[15px] leading-relaxed text-fg-2">{text}</p>
    )}
  </div>
);

export default function ContactPage() {
  return (
    <>
      <Header />

      <Hero
        compact
        title="Let’s connect"
        paragraph="Stay updated with our latest events, projects and announcements by following us."
        button1Text="Follow us on social media"
        button1Link="#social-media"
        showSecondButton={true}
        button2Text="Subscribe on YouTube"
        button2Link={SOCIAL_LINKS.YOUTUBE}
        button2Target="_blank"
      />

      <main id="social-media" className="scroll-mt-16">
        <BackgroundContainer>
          {/* Social channels */}
          <SectionHeading
            title="Follow us"
            text="Updates on projects, events and opportunities, through our official channels"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {socialItems.map(({ name, handle, icon: Icon, href }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-xl border border-line bg-card p-4 transition-colors hover:border-line-strong"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-raised text-fg-2 transition-colors group-hover:text-fg">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-medium text-fg">
                    {name}
                  </span>
                  <span className="block truncate font-mono text-xs text-fg-3">
                    {handle}
                  </span>
                </span>
              </a>
            ))}
          </div>

          {/* FAQ */}
          <div className="mt-24 grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
            <SectionHeading
              id="faq"
              title="Frequently asked questions"
              text="Quick answers to common questions about the club"
            />

            <div className="border-t border-line">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border-b border-line"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
                    <h3 className="text-[17px] font-medium text-fg">
                      {faq.question}
                    </h3>
                    <Plus
                      size={18}
                      strokeWidth={1.5}
                      className="shrink-0 text-fg-3 transition-transform group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>

                  <div className="pb-6 pr-10 text-[15px] leading-relaxed text-fg-2">
                    {Array.isArray(faq.answer) ? (
                      <ul className="list-disc space-y-1.5 pl-5 marker:text-fg-3">
                        {faq.answer.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <p>{faq.answer}</p>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <div className="mt-24 grid gap-10 lg:grid-cols-[4fr_8fr] lg:gap-16">
            <SectionHeading
              title="Contact us"
              text="Have a question or idea? Send us a message."
            />
            <div className="rounded-2xl border border-line bg-card p-6 md:p-8">
              <ContactForm />
            </div>
          </div>
        </BackgroundContainer>
      </main>

      <Footer />
    </>
  );
}
