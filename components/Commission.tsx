"use client";

import { Rise, Words } from "@/components/ui/Reveal";

const INCLUDED = [
  {
    n: "I",
    title: "Twelve weeks, made for you",
    body: "Six weeks for the calibre, four for the dial and case, two to regulate it in five positions. You receive photographs at each stage.",
  },
  {
    n: "II",
    title: "Two straps",
    body: "Hand-stitched alligator in a colour of your choosing, and a second strap in calf or grosgrain. Both change without tools.",
  },
  {
    n: "III",
    title: "Five years, and the first service",
    body: "A five-year warranty, and the first full service at the atelier included, collected and returned by insured courier.",
  },
  {
    n: "IV",
    title: "A caseback that is yours",
    body: "Initials, a date or a line of your choosing, engraved by hand at no charge. Delivered in a walnut box with its certificate.",
  },
];

const QUESTIONS = [
  {
    q: "Can I see one before I commit?",
    a: "Yes. Viewings are by appointment at the atelier in Geneva, or a watchmaker can bring all three expressions to you in London, Paris or New York.",
  },
  {
    q: "How does payment work?",
    a: "A 30% deposit reserves your place in the atelier's calendar. It is fully refundable until the dial is lacquered, around week four. The balance is due on delivery.",
  },
  {
    q: "Why hand-wound?",
    a: "Because the ritual is the point. A minute each morning keeps it running for 42 hours, and there is no rotor to hide the movement through the caseback.",
  },
];

export function Commission() {
  return (
    <section id="included" className="relative bg-cream-2 text-ink">
      <div className="mx-auto max-w-[1500px] px-6 py-24 sm:px-10 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Rise>
              <p className="eyebrow text-ink-2">The commission</p>
            </Rise>
            <h2 className="display mt-8 text-5xl leading-[0.95] sm:text-7xl lg:text-[5rem]">
              <Words text="What the price" />
              <br />
              <Words italic="quietly includes." delay={0.15} />
            </h2>
          </div>
          <Rise delay={0.2} className="max-w-md text-[15px] leading-relaxed text-ink-2 lg:col-span-5 lg:col-start-8 lg:self-end">
            An Ondine is not taken from a shelf. It is assembled for one wrist, and everything it needs for its first years comes with it.
          </Rise>
        </div>

        <ul className="mt-16 grid gap-px overflow-hidden bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
          {INCLUDED.map((it, i) => (
            <li key={it.n} className="bg-cream-2">
              <Rise delay={i * 0.08} className="h-full py-8 sm:px-8">
                <p className="display text-2xl italic text-gold-dark">{it.n}</p>
                <h3 className="mt-4 text-[15px] font-medium text-ink">{it.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-ink-2">{it.body}</p>
              </Rise>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          <h3 className="eyebrow text-ink-2 lg:col-span-4">Before you write</h3>
          <div className="divide-y divide-ink/15 border-y border-ink/15 lg:col-span-8">
            {QUESTIONS.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-[16px] text-ink [&::-webkit-details-marker]:hidden">
                  <span className="display text-2xl">{item.q}</span>
                  <span aria-hidden className="text-lg text-ink-2 transition group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-2xl pb-6 text-[14px] leading-relaxed text-ink-2">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
