import Link from "next/link";
import type { Metadata } from "next";

const TITLE = "Leadership Retreats in Barcelona | SNB Events Agency";
const DESCRIPTION =
  "We plan and run leadership retreats and board offsites in Barcelona and across Catalonia. Small groups, private venues, long uninterrupted sessions and complete discretion.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "https://www.snbagency.com/services/leadership-retreats-barcelona" },
  // openGraph replaces the root's wholesale rather than merging into it, so
  // url, siteName and the image are repeated here or they would be dropped.
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.snbagency.com/services/leadership-retreats-barcelona",
    siteName: "SNB Events Agency",
    images: [
      { url: "/villa-rosa.jpg", width: 1200, height: 630, alt: "A leadership retreat venue in Catalonia" },
    ],
    type: "website",
  },
};

const includes = [
  "Private villa and estate sourcing",
  "Exclusive-use venues with no other guests",
  "One meeting space, set up to stay in all day",
  "Private chefs and quiet, unhurried meals",
  "Individual transfers rather than coaches",
  "Accommodation for every attendee",
  "Discreet on-site management",
  "Partner and family arrangements where needed",
];

const difference = [
  {
    label: "Group size",
    offsite: "Forty to two hundred people",
    retreat: "Usually eight to twenty",
  },
  {
    label: "What the venue needs",
    offsite: "Breakout rooms, scale, capacity",
    retreat: "One good room, privacy, no other guests",
  },
  {
    label: "The main risk",
    offsite: "Logistics across a large group",
    retreat: "Interruption and being overheard",
  },
  {
    label: "The agenda",
    offsite: "Mixed sessions, activities, social programme",
    retreat: "Long strategic blocks, often facilitated",
  },
  {
    label: "Evenings",
    offsite: "Energy, group activities, a shared night out",
    retreat: "One table, one conversation, no schedule",
  },
];

const programme = [
  {
    n: "01",
    title: "Arrive Separately, Start Together",
    body: "Senior people rarely arrive on the same flight. Individual transfers rather than a coach that waits, so nobody sits at an airport and nobody arrives last in front of everyone else.",
  },
  {
    n: "02",
    title: "One Room, All Day",
    body: "A leadership retreat does not need four breakout spaces. It needs one room good enough to stay in for six hours: daylight, comfortable chairs, walls you can write on, and nobody walking through it.",
  },
  {
    n: "03",
    title: "Meals That Do Not Interrupt",
    body: "Lunch brought to the group rather than a restaurant booking that breaks the afternoon. The conversation that started at eleven often finishes over lunch, and moving everyone cuts it off.",
  },
  {
    n: "04",
    title: "An Evening With No Programme",
    body: "One long table, good food, and nothing scheduled afterwards. For a group this size the unstructured evening is usually where the hardest conversation finally happens.",
  },
];

const places = [
  {
    title: "Private Estates Inland",
    body: "Masias and country houses within an hour of Barcelona, taken on exclusive use. No other guests, no passing trade, and the kind of quiet that makes a two-day agenda possible.",
  },
  {
    title: "The Coast and Sitges",
    body: "Private villas with enclosed grounds, forty minutes from the airport. Easy to reach for people flying in and out in the same week, and genuinely separate from the city once you are there.",
  },
  {
    title: "Discreet City Properties",
    body: "When the retreat sits either side of other meetings in Barcelona, a small private property in the city saves half a day of travel without putting the group in a hotel conference room.",
  },
];

const faqs = [
  {
    q: "How many people is a leadership retreat?",
    a: "Usually between eight and twenty. That size changes what the venue needs to be: one excellent room rather than several, and a property you can take on exclusive use rather than a hotel with other guests in it.",
  },
  {
    q: "How is this different from a company offsite?",
    a: "An offsite is built for scale and energy across a large group. A leadership retreat is built for concentration and privacy in a small one. Different venues, different agendas, and a very different evening. If you are planning for the wider team rather than the leadership group, our company offsites page is the better fit.",
  },
  {
    q: "Can you keep it private?",
    a: "Yes, and for most leadership groups it is the first requirement rather than a detail. We work with properties taken on exclusive use, so there are no other guests, no shared spaces and no one walking through the room you are working in.",
  },
  {
    q: "Do you run the sessions themselves?",
    a: "No. Most leadership groups bring their own facilitator, or run the sessions internally, and that is usually the right call because the content is yours. We build the retreat around whoever is leading it, and handle everything that is not the agenda.",
  },
  {
    q: "How far ahead should we book?",
    a: "Earlier than for a larger event, which surprises people. The pool of properties that take eight to twenty people on exclusive use is much smaller than the pool of hotels, so the good ones go first. If your dates are fixed, start as soon as they are.",
  },
  {
    q: "What does a leadership retreat cost?",
    a: "It depends on the property, the number of nights and how many people are travelling, so a single figure would be misleading. Tell us the group size and the budget you have in mind and we will tell you honestly what is realistic for it.",
  },
];

/*
  FAQPage structured data. Google can surface these as expandable questions in
  the result itself. The markup must match the visible text exactly, so both
  are rendered from this one array rather than written out twice.
*/
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function LeadershipRetreatsBarcelona() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Hero */}
      <section className="pt-36 md:pt-44 pb-12 md:pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] font-semibold text-muted tracking-[0.3em] uppercase mb-6">
            Leadership Retreats
          </p>
          <h1 className="font-heading text-[clamp(2.75rem,6vw,6rem)] text-parchment leading-[0.95] tracking-tight mb-10 max-w-4xl">
            Leadership Retreats<br />in Barcelona.
          </h1>
          <p className="text-xl text-muted leading-relaxed max-w-3xl">
            A leadership retreat is not a small company offsite. It is eight to twenty people who
            need somewhere private enough to say difficult things out loud, a room good enough to
            stay in all day, and nothing on the schedule that interrupts them. We plan and run
            those across Barcelona and Catalonia.
          </p>
        </div>
      </section>

      <section className="px-6 pb-12 md:pb-16">
        <div className="max-w-7xl mx-auto overflow-hidden h-64 md:h-[420px]">
          <img
            src="/portfolio/hackathon-offsite-sitges/willow-dinner.jpg"
            alt="One long table laid under a willow tree at a private villa in Catalonia"
            className="w-full h-full object-cover object-[center_68%]"
          />
        </div>
      </section>

      {/* What we handle */}
      <section className="px-6 py-12 md:py-16 bg-ink-raised">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
          <div className="md:col-span-5">
            <p className="text-[11px] font-semibold text-gold tracking-[0.3em] uppercase mb-6">
              What We Handle
            </p>
            <h2 className="font-heading text-3xl md:text-5xl text-parchment leading-[1.1] mb-8">
              Everything<br />Except the Agenda.
            </h2>
            <p className="text-muted leading-relaxed">
              The content is yours, and it should be. Our job is that nobody in the room has to
              think about the room. As a destination management company based in Barcelona, the
              properties we put forward are ones we have used, which matters more at this size:
              with twelve people there is nowhere for a bad venue to hide.
            </p>
          </div>
          <div className="md:col-span-7 md:pt-20">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 border-t border-ink-border pt-8">
              {includes.map((item) => (
                <div key={item} className="flex items-center gap-4 text-sm text-muted">
                  <span className="w-1 h-1 bg-gold flex-shrink-0" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Difference from an offsite */}
      <section className="px-6 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] font-semibold text-muted tracking-[0.3em] uppercase mb-6">
            Not the Same Thing
          </p>
          <h2 className="font-heading text-3xl md:text-5xl text-parchment leading-[1.1] mb-6 max-w-2xl">
            Retreat or Offsite?
          </h2>
          <p className="text-muted leading-relaxed max-w-3xl mb-12">
            People use the two words interchangeably, and then book the wrong venue. The
            difference is not formality or budget. It is what the week has to protect.
          </p>

          <div className="border-y border-ink-border divide-y divide-ink-border">
            <div className="hidden md:grid md:grid-cols-12 gap-8 py-5">
              <span className="md:col-span-3 text-[11px] font-semibold text-muted tracking-[0.25em] uppercase" />
              <span className="md:col-span-4 text-[11px] font-semibold text-muted tracking-[0.25em] uppercase">
                Company Offsite
              </span>
              <span className="md:col-span-5 text-[11px] font-semibold text-gold tracking-[0.25em] uppercase">
                Leadership Retreat
              </span>
            </div>
            {difference.map((row) => (
              <div key={row.label} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 md:py-7">
                <span className="md:col-span-3 font-heading text-lg text-parchment">
                  {row.label}
                </span>
                <span className="md:col-span-4 text-sm text-muted leading-relaxed">
                  <span className="md:hidden text-[11px] uppercase tracking-[0.2em] block mb-1">
                    Offsite
                  </span>
                  {row.offsite}
                </span>
                <span className="md:col-span-5 text-sm text-parchment leading-relaxed">
                  <span className="md:hidden text-[11px] uppercase tracking-[0.2em] text-gold block mb-1">
                    Retreat
                  </span>
                  {row.retreat}
                </span>
              </div>
            ))}
          </div>

          <p className="text-muted leading-relaxed mt-10">
            Planning for the wider team rather than the leadership group?{" "}
            <Link
              href="/services/company-offsites-barcelona"
              className="text-parchment underline decoration-gold underline-offset-4 hover:text-gold transition-colors"
            >
              Our company offsites page
            </Link>{" "}
            covers that instead.
          </p>
        </div>
      </section>

      {/* Shape of a retreat */}
      <section className="px-6 py-12 md:py-16 bg-ink-raised">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] font-semibold text-gold tracking-[0.3em] uppercase mb-6">
            The Shape of It
          </p>
          <h2 className="font-heading text-3xl md:text-5xl text-parchment leading-[1.1] mb-12 max-w-2xl">
            How a Retreat Runs.
          </h2>
          <div className="divide-y divide-ink-border border-y border-ink-border">
            {programme.map((step) => (
              <div
                key={step.n}
                className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-16"
              >
                <span className="md:col-span-1 text-[11px] text-gold font-semibold tracking-widest pt-1">
                  {step.n}
                </span>
                <h3 className="md:col-span-4 font-heading text-xl md:text-2xl text-parchment leading-snug">
                  {step.title}
                </h3>
                <p className="md:col-span-7 text-muted leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Where */}
      <section className="px-6 py-12 md:py-16">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] font-semibold text-muted tracking-[0.3em] uppercase mb-6">
            Where
          </p>
          <h2 className="font-heading text-3xl md:text-5xl text-parchment leading-[1.1] mb-12 max-w-2xl">
            Somewhere You Can Close the Door.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
            {places.map((place) => (
              <div key={place.title} className="border-t border-ink-border pt-8">
                <h3 className="font-heading text-xl md:text-2xl text-parchment mb-4">
                  {place.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{place.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-12 md:py-16 bg-ink-raised">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] font-semibold text-gold tracking-[0.3em] uppercase mb-6">
            Questions
          </p>
          <h2 className="font-heading text-3xl md:text-5xl text-parchment leading-[1.1] mb-12 max-w-2xl">
            Before You Ask.
          </h2>
          <div className="divide-y divide-ink-border border-y border-ink-border">
            {faqs.map((f) => (
              <div key={f.q} className="py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-16">
                <h3 className="md:col-span-5 font-heading text-lg md:text-xl text-parchment leading-snug">
                  {f.q}
                </h3>
                <p className="md:col-span-7 text-muted leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 md:py-16 px-6 bg-ink">
        <div className="max-w-7xl mx-auto">
          <p className="text-[11px] font-semibold text-gold tracking-[0.4em] uppercase mb-8">
            Planning One?
          </p>
          <h2 className="font-heading text-[clamp(2.5rem,6vw,5rem)] text-surface leading-[0.95] tracking-tight mb-10 max-w-2xl">
            Tell Us About Your Retreat.
          </h2>
          <p className="text-surface/70 leading-relaxed max-w-2xl mb-10">
            Group size, rough dates and what the days need to achieve is enough to start. We read
            every enquiry ourselves and reply within 48 hours.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gold text-ink px-9 py-4 text-[11px] font-semibold tracking-[0.2em] uppercase hover:opacity-90 transition-opacity"
          >
            Start a Conversation →
          </Link>
        </div>
      </section>
    </>
  );
}
