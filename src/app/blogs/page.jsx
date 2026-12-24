import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import BlogSection from "@/components/blog/BlogSection";
import Hero from "@/components/common/Hero";
import { SOCIAL_LINKS } from "@/constants/generalConstants";

// Re-fetch the Medium feed at most once a week (seconds). Must be a literal.
export const revalidate = 604800;

export const metadata = {
  title: "Blogs",
  description:
    "Articles written by MS Club of SLIIT members and published on the club’s Medium page.",
};

export default function blog() {
  return (
    <>
      <Header />
      <Hero
        compact
        title="Explore blogs"
        paragraph="Articles written by our members and published on our Medium page."
        button1Text="Follow us on Medium"
        button1Link={SOCIAL_LINKS.MEDIUM}
        showSecondButton={false}
      />
      <BlogSection />
      <Footer />
    </>
  );
}
