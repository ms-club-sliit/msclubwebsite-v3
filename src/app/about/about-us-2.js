import Image from "next/image";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import JoinOurSection from "@/components/aboutUs/join-our-section";
import Team from "@/components/aboutUs/Team";

const principles = [
  {
    label: "Our mission",
    text: "We aim to inspire young minds to be a better version of themselves by improving their technical and soft skills.",
  },
  {
    label: "Our vision",
    text: "To be one of the most active student communities by providing value and nurturing curious minds.",
  },
  {
    label: "Our strategy",
    text: "Initiate projects, workshops and competitions to expose club members to various technologies, concepts and ideas.",
  },
];

export default function AboutUs() {
  return (
    <>
      <Header />

      <main>
        {/* Intro */}
        <section className="px-6 pb-16 pt-16 md:px-8 md:pb-24 md:pt-24">
          <div className="mx-auto grid max-w-site items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="stamp">Since 2018</p>
              <h1 className="mt-4 text-4xl font-medium tracking-[-0.03em] text-fg md:text-6xl">
                About us
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg-2 md:text-xl md:leading-relaxed">
                A volunteer-run student community at SLIIT, bridging the skill
                gap between undergraduates and industry professionals.
              </p>
            </div>

            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-raised">
              <Image
                src="/hero-images/hero-section-02.jpg"
                alt="MS Club of SLIIT members together after an event"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </section>

        {/* Mission, vision, strategy */}
        <section className="px-6 pb-16 md:px-8 md:pb-24">
          <div className="mx-auto grid max-w-site gap-10 md:grid-cols-3">
            {principles.map(({ label, text }) => (
              <div key={label} className="border-t border-line pt-6">
                <h2 className="text-sm font-medium text-fg-3">{label}</h2>
                <p className="mt-3 text-lg leading-relaxed text-fg">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <Team />
        <JoinOurSection />
      </main>

      <Footer />
    </>
  );
}
