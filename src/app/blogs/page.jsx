import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import BlogSection from "@/components/blog/BlogSection";
import Hero from "@/components/common/Hero";
import { SOCIAL_LINKS } from "@/constants/generalConstants";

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
