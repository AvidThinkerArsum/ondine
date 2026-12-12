"use client";

import { Rise, Words } from "@/components/ui/Reveal";
import { EnquiryForm } from "@/components/EnquiryForm";

export function Enquiry() {
  return (
    <section id="enquiry" className="grain relative overflow-hidden bg-[radial-gradient(ellipse_at_30%_20%,#3a0f18_0%,#1a070b_50%,#0c0304_100%)] text-cream">
      <div className="mx-auto grid max-w-[1500px] gap-14 px-6 py-24 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:py-40">
        <div className="lg:col-span-5">
          <Rise>
            <p className="eyebrow text-gold-light/70">03 / By appointment</p>
          </Rise>
          <h2 className="display mt-8 max-w-4xl text-6xl leading-[0.95] sm:text-8xl lg:text-[6rem]">
            <Words text="Time," />
            <br />
            <Words italic="kept for you." delay={0.15} />
          </h2>
          <Rise delay={0.3} className="mt-8 max-w-sm space-y-4 text-[15px] leading-relaxed text-cream/70">
            <p>Tell us which expression you are drawn to. A watchmaker will reply personally to arrange a viewing in Geneva, or a call wherever you are.</p>
            <p className="text-[13px] text-cream/55">Each Ondine is finished to order. Allow twelve weeks; the calibre alone takes six.</p>
          </Rise>
          <Rise delay={0.4}>
            <figure className="mt-12 max-w-sm border-l border-gold/40 pl-6">
              <blockquote className="display text-2xl leading-snug text-cream/90">
                <p>&ldquo;They sent a photograph of my dial on the day its lacquer was laid. I wind it every morning before anyone else is awake.&rdquo;</p>
              </blockquote>
              <figcaption className="mt-4 text-[12px] text-cream/55">
                Céleste owner, Zürich <span className="ml-2 border border-cream/20 px-1.5 py-0.5 text-[10px] uppercase tracking-wider text-cream/45">Sample testimonial</span>
              </figcaption>
            </figure>
          </Rise>
        </div>
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-6">
          <EnquiryForm />
        </div>
      </div>
      <footer className="border-t border-cream/10">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-3 px-6 py-6 text-[11px] text-cream/45 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <span>Ondine is a fictional maison built as a design study. Prices, quotes and people are sample content; the form sends nothing.</span>
          <span className="eyebrow">The art of the slow hour</span>
        </div>
      </footer>
    </section>
  );
}
