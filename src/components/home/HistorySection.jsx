import React from "react";

const HistorySection = () => {
  return (
    <section className="border-y border-line bg-card px-6 py-20 md:px-8 md:py-24">
      <div className="mx-auto grid max-w-site items-end gap-8 md:grid-cols-[auto_1fr] md:gap-20">
        <div>
          <h2 className="text-sm font-medium text-fg-3">Our journey</h2>
          <p className="mt-3 text-6xl font-medium leading-none tracking-[-0.03em] text-fg tabular-nums md:text-8xl">
            2018
          </p>
        </div>
        <p className="max-w-2xl text-lg leading-relaxed text-fg-2 md:text-xl md:leading-relaxed">
          Since 2018, the Microsoft Student Club has helped students explore
          technology, sharpen their skills and build connections that last well
          beyond graduation.
        </p>
      </div>
    </section>
  );
};

export default HistorySection;
