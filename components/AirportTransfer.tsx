import SectionHeading from "@/components/SectionHeading";
import { Hidden, withHidden } from "@/components/Hidden";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";

const options = [
  {
    name: "Pre-booked private transfer",
    badge: "Best for our 00:25 arrival",
    recommended: true,
    price: "~€35–45",
    time: "~25–30 min · straight to the apartment door",
    how: "Book online before the trip. Driver waits at arrivals with a name sign and tracks the flight, so a late landing is fine. Give them the address: [[hidden:street address]] Montovjerna.",
    why: "The shuttle bus and airport taxis both wind down around midnight. A pre-booked car is the only option guaranteed to be there at 00:25 — and since the apartment is in Montovjerna (not the pedestrian Old Town), it can drive right to the door. No dragging bags through the gates.",
    links: [
      { label: "GetYourGuide shared transfer", href: "https://www.getyourguide.com/dubrovnik-l513/dubrovnik-shared-airport-transfer-tofrom-city-center-t390112/" },
      { label: "Dubrovnik Airport Shuttle (private)", href: "https://dubrovnikairportshuttle.com/" },
    ],
  },
  {
    name: "Uber",
    badge: "Good backup",
    recommended: false,
    price: "~€30–35 (up to 4 people)",
    time: "~25 min · door-to-door",
    how: "Request from the airport pickup point once we've landed, dropping at the Montovjerna address. Availability at 00:30 can be thinner, so keep the private transfer as plan A.",
    why: "Often the cheapest door-to-door option and usually available late, but not guaranteed at that hour in summer.",
    links: [{ label: "Uber", href: "https://www.uber.com/" }],
  },
  {
    name: "Airport taxi",
    badge: "Fallback",
    recommended: false,
    price: "~€40–55",
    time: "~25 min · door-to-door",
    how: "Taxi rank is right outside arrivals. Official ranks usually run ~06:00–24:00, so at 00:25 there may be a few but it's not reliable. Drives straight to the apartment.",
    why: "Fine if cars are waiting when we exit, but we shouldn't count on it — hence booking ahead.",
    links: [],
  },
  {
    name: "Platanus shuttle bus",
    badge: "Not viable this late",
    recommended: false,
    price: "€10 one-way",
    time: "~25–35 min · drops at Ploče Gate (Old Town) then Gruž",
    how: "Runs ~04:30 to midnight, roughly 30 min after each flight. Our 00:25 landing is past the last service.",
    why: "Great value in daytime — worth using for the return trip TO the airport. Not an option for the late-night arrival.",
    links: [{ label: "Platanus official", href: "https://platanus.hr/dubrovnik-airport-shuttle/" }],
  },
];

export default function AirportTransfer() {
  return (
    <section id="transfer" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <SectionHeading
        marker="First things first"
        title="Getting to the apartment at 00:25"
        intro={
          <>
            We land at Dubrovnik Airport (DBV) at{" "}
            <strong className="text-ink">00:25 on 9 July</strong> (Ryanair, res.{" "}
            <Hidden what="booking reference" />) and need to
            reach{" "}
            <strong className="text-ink">City Residences, Montovjerna</strong>{" "}
            (~21 km, ~25–30 min). Good news: it&apos;s a normal street address,
            not inside the pedestrian Old Town, so a car can drop us at the
            door. At that hour the public shuttle is done, so here&apos;s the
            plan, best option first.
          </>
        }
      />

      <RevealGroup className="max-w-3xl space-y-4">
        {options.map((o) => (
          <RevealItem key={o.name} className="card">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="t-h2">{o.name}</h3>
              <span className={`tag ${o.recommended ? "tag-sea" : ""}`}>
                {o.badge}
              </span>
            </div>

            <dl className="t-caption mt-3 flex flex-wrap gap-x-6 gap-y-1 text-ink-soft">
              <div className="flex gap-1.5">
                <dt className="font-semibold text-ink">Price</dt>
                <dd>{o.price}</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="font-semibold text-ink">Time</dt>
                <dd>{o.time}</dd>
              </div>
            </dl>

            <p className="t-body mt-3">{withHidden(o.how)}</p>
            <p className="t-caption mt-2 text-ink-soft">{o.why}</p>

            {o.links.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {o.links.map((l, li) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`btn ${
                      o.recommended && li === 0 ? "btn-primary" : "btn-quiet"
                    }`}
                  >
                    {l.label}
                    <span aria-hidden="true">↗</span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ))}
              </div>
            )}
          </RevealItem>
        ))}
      </RevealGroup>

      <div className="mt-8 max-w-3xl space-y-5">
        <div className="note">
          <p className="t-label text-sea">Bottom line</p>
          <p className="t-body mt-2">
            Book a private transfer before we fly. It tracks the flight, waits
            for us, and takes us straight to the door — no stress at half past
            midnight. Keep Uber as backup.
          </p>
        </div>

        <div className="note">
          <p className="t-label text-sea">Heads-up on check-in</p>
          <p className="t-body mt-2">
            The apartment&apos;s listed check-in is 15:00–22:00, but we arrive
            ~01:00. Message the host (<Hidden what="phone" />) ahead of time to arrange
            late key pickup — see the{" "}
            <a href="#stay" className="link">
              Stay
            </a>{" "}
            section.
          </p>
        </div>
      </div>
    </section>
  );
}
