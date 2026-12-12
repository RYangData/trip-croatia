import { Reveal } from "@/components/motion/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { withHidden } from "@/components/Hidden";

type Leg = {
  date: string;
  title: string;
  mode: string;
  from: string;
  to: string;
  depart: string;
  arrive: string;
  ref?: string;
  details?: string[];
  maps?: { label: string; q: string }[]; // key points → Google Maps
};

const gmap = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

const legs: Leg[] = [
  {
    date: "Wed 8 Jul",
    title: "Leave home → Stansted",
    mode: "🚆 Get to airport",
    from: "Home, Angel, London",
    to: "London Stansted (STN)",
    depart: "Leave ~17:15",
    arrive: "At STN ~18:45",
    ref: "Ryanair flies DBV from STANSTED. Aim to arrive ~2 hrs before (gate closes 20:20).",
    details: [
      "Stansted Express: catch it from Liverpool St (~47 min, every 15–30 min) or Tottenham Hale (~34 min) — both a short hop from Angel. NOT King's Cross (no direct train). Leave ~17:15.",
      "Uber/black cab: door-to-door ~50–60 min (~£70–110, longer in rush hour) — leave by ~17:45.",
      "Wed evening traffic is heavy — give yourself margin; better an hour early than missing gate close.",
    ],
    maps: [
      { label: "Angel", q: "Angel, London" },
      { label: "Liverpool St", q: "London Liverpool Street station" },
      { label: "Stansted (STN)", q: "London Stansted Airport" },
    ],
  },
  {
    date: "Wed 8 Jul",
    title: "Fly to Dubrovnik",
    mode: "✈️ Ryanair",
    from: "London Stansted (STN)",
    to: "Dubrovnik (DBV)",
    depart: "20:50 dep",
    arrive: "00:25 arr (9 Jul)",
    ref: "Res. [[hidden:booking reference]] · Gate closes 20:20",
    details: ["Late arrival — see the transfer plan above."],
    maps: [
      { label: "Stansted (STN)", q: "London Stansted Airport" },
      { label: "Dubrovnik Airport (DBV)", q: "Dubrovnik Airport" },
    ],
  },
  {
    date: "8–10 Jul",
    title: "Dubrovnik",
    mode: "🏛️ Old Town",
    from: "Dubrovnik",
    to: "Dubrovnik",
    depart: "",
    arrive: "",
    details: ["Two nights exploring the Old Town, walls, and coast."],
  },
  {
    date: "Thu 9 Jul",
    title: "Sunset sea kayaking",
    mode: "🛶 Dubrovnik Walks",
    from: "Meet: orange umbrella, Brsalje ul. 8 (Pile)",
    to: "Lokrum · Betina Cave · under the walls",
    depart: "17:00 arrive",
    arrive: "17:15 start · 3 hrs",
    ref: "Booking [[hidden:booking reference]] · PIN [[hidden:PIN]] · 2 adults · [[hidden:price]]",
    details: [
      "Arrive 15 min early or you lose the slot. Guides lead but you paddle (double kayaks).",
      "Bring: swimwear, hat, sunglasses, sunscreen, t-shirt, water shoes, towel. Provider: [[hidden:phone]].",
    ],
    maps: [{ label: "Meeting point (Brsalje ul. 8)", q: "Brsalje ulica 8, Dubrovnik" }],
  },
  {
    date: "Fri 10 Jul",
    title: "Bus to Split",
    mode: "🚌 FlixBus N973",
    from: "Dubrovnik bus station (Platform 2)",
    to: "Split bus station (Platform 3 or 5)",
    depart: "18:00 dep",
    arrive: "22:40 arr",
    ref: "Booking [[hidden:booking number]] · Seats [[hidden:seat numbers]] (Tessie & Richard) · [[hidden:price]]",
    details: [
      "Obala pape Ivana Pavla II 44, Dubrovnik → Obala kneza Domagoja 12, Split",
      "2× backpack + 2× hold luggage (20 kg)",
      "Then onward to Kaštel Novi (~18 km NW): bus line 37 / train, or a taxi (~€45) — arriving 22:40 late, taxi is easiest.",
    ],
    maps: [
      { label: "Dubrovnik bus station", q: "Dubrovnik bus station, Obala pape Ivana Pavla II 44" },
      { label: "Split bus station", q: "Split bus station, Obala kneza Domagoja 12" },
      { label: "Kaštel Novi", q: "Kaštel Novi, Croatia" },
    ],
  },
  {
    date: "10–12 Jul",
    title: "Split · Kaštel Novi + Ultra",
    mode: "🎧 Ultra Europe",
    from: "Split",
    to: "Split",
    depart: "",
    arrive: "",
    details: ["Two nights — Diocletian's Palace, Riva, beaches."],
  },
  {
    date: "Sun 12 Jul",
    title: "Fly home",
    mode: "✈️ Wizz Air W95342",
    from: "Split Airport (SPU)",
    to: "London Luton (LTN)",
    depart: "21:35 dep",
    arrive: "23:10 arr",
    ref: "Check-in [[hidden:booking reference]] · Economy · 2h 35m · No hold luggage",
    maps: [
      { label: "Split Airport (SPU)", q: "Split Airport" },
      { label: "Luton Airport (LTN)", q: "London Luton Airport" },
    ],
  },
  {
    date: "Mon 13 Jul",
    title: "Luton → home",
    mode: "🚆 Train, 1 change",
    from: "Luton Airport (LTN)",
    to: "London Liverpool St (LST)",
    depart: "00:09 dep",
    arrive: "01:27 arr · 1h 18m",
    ref: "Change at St Pancras (00:51, Platform A) — Thameslink towards Three Bridges from Luton Platform 1.",
    details: [
      "⚠️ Step-free access is OUT at St Pancras Thameslink platforms A & B until mid-September (lift refurb) — factor stairs with luggage.",
      "From Liverpool St it's a short hop/taxi back to Angel. Late arrival (~01:30) — pre-book a cab if you'd rather skip the change.",
    ],
    maps: [
      { label: "Luton Airport (LTN)", q: "London Luton Airport" },
      { label: "Luton Airport Pkwy station", q: "Luton Airport Parkway railway station" },
      { label: "St Pancras", q: "London St Pancras International" },
      { label: "Liverpool St", q: "London Liverpool Street station" },
    ],
  },
];

export default function Itinerary() {
  return (
    <section id="travel" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <SectionHeading marker="The plan" title="Travel &amp; flights" />

      <ol className="max-w-3xl border-l border-line pl-6">
        {legs.map((leg, i) => (
          <Reveal as="li" key={i} delay={i * 0.04} className="relative pb-10 last:pb-0">
            {/* Timeline node */}
            <span
              aria-hidden="true"
              className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-sea bg-stone"
            />
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="t-label text-sea">{leg.date}</p>
                <h3 className="t-h2 mt-1.5">{leg.title}</h3>
              </div>
              <span className="tag">{leg.mode}</span>
            </div>

            {(leg.depart || leg.arrive) && (
              <p className="t-body mt-3 font-medium">
                {leg.from} <span className="text-sea" aria-hidden="true">→</span>
                <span className="sr-only"> to </span> {leg.to}
              </p>
            )}

            {(leg.depart || leg.arrive) && (
              <p className="t-caption mt-1 flex flex-wrap gap-x-4 font-semibold tabular-nums text-ink-soft">
                {leg.depart && <span>{leg.depart}</span>}
                {leg.arrive && <span>{leg.arrive}</span>}
              </p>
            )}

            {leg.ref && <p className="t-caption mt-2">{withHidden(leg.ref)}</p>}

            {leg.details?.map((d, j) => (
              <p key={j} className="t-caption mt-1.5 text-ink-soft">
                {withHidden(d)}
              </p>
            ))}

            {leg.maps && leg.maps.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {leg.maps.map((m) => (
                  <a
                    key={m.label}
                    href={gmap(m.q)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-quiet"
                    aria-label={`${m.label} on Google Maps (opens in a new tab)`}
                  >
                    {m.label}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
