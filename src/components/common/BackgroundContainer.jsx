import React from "react";

// Standard page section: page padding, vertical rhythm and the site content width.
const BackgroundContainer = ({ children, className = "" }) => {
  return (
    <section className="px-6 py-16 md:px-8 md:py-24">
      <div className={`mx-auto w-full max-w-site ${className}`}>{children}</div>
    </section>
  );
};

export default BackgroundContainer;
