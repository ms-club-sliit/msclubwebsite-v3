import Footer from "@/components/common/Footer";
import Header from "@/components/common/Header";
import JoinUsFormSection from "@/components/joinUs/JoinUsFormSection";
import React, { Suspense } from "react";

export const metadata = {
  title: "Join us",
  description:
    "Apply to join MS Club of SLIIT in two short steps. Open to SLIIT students from year 1 to year 4.",
};

function page() {
  return (
    <>
      <Header />

      <main>
        <section className="px-6 pt-16 md:px-8 md:pt-24">
          <div className="mx-auto max-w-3xl">
            <h1 className="text-4xl font-medium tracking-[-0.03em] text-fg md:text-6xl">
              Join with us
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-fg-2">
              Two short steps. After you apply, one of our members will contact
              you for a short interview.
            </p>
          </div>
        </section>

        {/* useSearchParams in the form requires a Suspense boundary */}
        <Suspense
          fallback={
            <div className="flex justify-center py-20">
              <div className="h-6 w-6 animate-spin rounded-full border-2 border-accent border-t-transparent" />
            </div>
          }
        >
          <JoinUsFormSection />
        </Suspense>
      </main>

      <Footer />
    </>
  );
}

export default page;
