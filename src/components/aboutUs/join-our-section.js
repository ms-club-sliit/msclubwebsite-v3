import Link from "next/link";
import { JOIN_FORM_URL } from "@/constants/generalConstants";

export default function JoinOurSection() {
  return (
    <section className="px-6 py-16 md:px-8 md:py-24">
      <div className="mx-auto flex max-w-site flex-col gap-8 rounded-2xl border border-line bg-card p-8 md:flex-row md:items-center md:justify-between md:p-12">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-fg md:text-4xl">
            Join our team
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-fg-2">
            We’re always looking for people who care about technology,
            innovation and community building. If that’s you, we’d love to have
            you on board.
          </p>
        </div>

        {/* Points to the same form as the other "Join" buttons while /join-us is being fixed */}
        <Link
          href={JOIN_FORM_URL}
          target="_blank"
          className="btn btn-lg btn-primary shrink-0"
        >
          Apply to join
        </Link>
      </div>
    </section>
  );
}
