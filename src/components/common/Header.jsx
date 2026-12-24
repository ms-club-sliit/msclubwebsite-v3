"use client";
import Image from "next/image";
import Link from "next/link";
import ThemeToggle from "./ThemeToggle";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { JOIN_FORM_URL } from "@/constants/generalConstants";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/blogs", label: "Blogs" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-page/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-site items-center px-6 md:px-8">
        <Link
          href="/"
          className="mr-auto flex items-center"
          aria-label="MS Club of SLIIT home"
        >
          <Image
            src="/ms_club_logo_light.png"
            alt="MS Club SLIIT Logo"
            width={40}
            height={40}
            className="h-9 w-auto"
            unoptimized
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="mr-4 hidden items-center gap-1 md:flex">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`rounded-lg px-3 py-2 text-[15px] transition-colors ${
                  isActive
                    ? "text-fg"
                    : "text-fg-2 hover:bg-raised hover:text-fg"
                }`}
              >
                <span
                  className={
                    isActive
                      ? "underline decoration-accent decoration-2 underline-offset-[10px]"
                      : undefined
                  }
                >
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>

        <div className="mr-3 hidden md:block">
          <ThemeToggle />
        </div>

        <Link
          // href="/join-us"
          href={JOIN_FORM_URL}
          target="_blank" // remove this when join-us page is fixed
          className="btn btn-sm btn-primary hidden md:inline-flex"
        >
          Join Us
        </Link>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-fg transition-colors hover:bg-raised md:hidden"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X size={20} strokeWidth={1.5} />
          ) : (
            <Menu size={20} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`absolute inset-x-0 top-full border-b border-line bg-page transition-[opacity,transform] duration-200 md:hidden ${
          isMenuOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-1 px-4 py-3">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={closeMenu}
                aria-current={isActive ? "page" : undefined}
                className={`flex h-11 items-center rounded-lg px-3 text-[15px] transition-colors ${
                  isActive
                    ? "bg-raised text-fg"
                    : "text-fg-2 hover:bg-raised hover:text-fg"
                }`}
              >
                {label}
              </Link>
            );
          })}

          <div className="mt-2 border-t border-line pt-2">
            <ThemeToggle mobile />
          </div>

          <Link
            href="/join-us"
            onClick={closeMenu}
            className="btn btn-md btn-primary mt-2 w-full"
          >
            Join Us
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
