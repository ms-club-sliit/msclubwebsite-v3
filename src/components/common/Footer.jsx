import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FacebookIcon,
  LinkedinIcon,
  InstagramIcon,
  GithubIcon,
} from "lucide-react";
import { SOCIAL_LINKS } from "@/constants/generalConstants";

const linkClass = "text-fg-2 transition-colors hover:text-fg";

const socials = [
  { href: SOCIAL_LINKS.FACEBOOK, label: "Facebook", Icon: FacebookIcon },
  { href: SOCIAL_LINKS.LINKEDIN, label: "LinkedIn", Icon: LinkedinIcon },
  { href: SOCIAL_LINKS.INSTAGRAM, label: "Instagram", Icon: InstagramIcon },
  { href: SOCIAL_LINKS.GITHUB, label: "GitHub", Icon: GithubIcon },
];

const Footer = () => {
  return (
    <footer className="border-t border-line bg-deep px-6 pb-8 pt-16 md:px-8">
      <div className="mx-auto max-w-site">
        <div className="flex flex-col justify-between gap-12 md:flex-row">
          {/* Brand */}
          <div className="max-w-sm">
            <Image
              src="/ms_club_logo_light.png"
              alt="MS Club SLIIT Logo"
              width={48}
              height={48}
              className="h-10 w-auto"
              unoptimized
            />
            <p className="mt-4 text-sm leading-relaxed text-fg-2">
              A student-driven community bridging the gap between undergraduates
              and industry professionals.
            </p>
            <div className="-ml-2 mt-5 flex gap-1">
              {socials.map(({ href, label, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  title={label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-fg-3 transition-colors hover:bg-raised hover:text-fg"
                >
                  <Icon size={18} strokeWidth={1.5} />
                </Link>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-10 text-sm md:grid-cols-3">
            <div>
              <h3 className="mb-4 font-medium text-fg">Quick links</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/" className={linkClass}>
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className={linkClass}>
                    About us
                  </Link>
                </li>
                <li>
                  <Link href="/events" className={linkClass}>
                    Events
                  </Link>
                </li>
                <li>
                  <Link href="/blogs" className={linkClass}>
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className={linkClass}>
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-4 font-medium text-fg">Resources</h3>
              <ul className="space-y-3">
                <li>
                  <Link href="/blogs" className={linkClass}>
                    Blogs
                  </Link>
                </li>
                <li>
                  <Link href="/join-us" className={linkClass}>
                    Join us
                  </Link>
                </li>
                <li>
                  <Link
                    href={SOCIAL_LINKS.GITHUB}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/contact#faq" className={linkClass}>
                    FAQ
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <h3 className="mb-4 font-medium text-fg">Contact us</h3>
              <ul className="space-y-3">
                <li>
                  <a href={SOCIAL_LINKS.EMAIL} className={linkClass}>
                    msclub.foc@sliit.lk
                  </a>
                </li>
                <li>
                  <a
                    href={SOCIAL_LINKS.CONTACT_NUMBER}
                    className={`${linkClass} tabular-nums`}
                  >
                    +94 71 583 5840
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 border-t border-line pt-6 text-[13px] text-fg-3">
          © {new Date().getFullYear()} MS Club of SLIIT. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
