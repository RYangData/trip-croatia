import SectionHeading from "@/components/SectionHeading";
import { withHidden } from "@/components/Hidden";

type Stay = {
  city: string;
  name: string;
  room: string;
  address: string;
  checkIn: string;
  checkOut: string;
  bookingNo?: string;
  pin?: string;
  phone?: string;
  price: string;
  notes: string[];
  mapsQuery: string;
};

const stays: Stay[] = [
  {
    city: "Dubrovnik",
    name: "City Residences",
    room: "Superior King Room · 2 nights",
    address:
      "[[hidden:street address]] Montovjerna, Dubrovnik, Croatia",
    checkIn: "Wed 8 Jul · 15:00–22:00",
    checkOut: "Fri 10 Jul · 07:00–10:00",
    bookingNo: "[[hidden:booking number]]",
    pin: "[[hidden:PIN]]",
    phone: "[[hidden:host phone]]",
    price: "[[hidden:price]] · pay at property (EUR) · VAT & city tax included",
    notes: [
      "Booked via Booking.com by Tessie.",
      "Call the host to arrange key pickup & check-in.",
      "No smoking · no parties · quiet hours 22:00–06:00 · no pets.",
    ],
    mapsQuery: "City Residences, Dubrovnik",
  },
  {
    city: "Split · Kaštel Novi",
    name: "Kaštel Novi apartment",
    room: "2 nights (Fri–Sun) · for Ultra Europe",
    address: "Kaštel Novi, 21217, Croatia (~18 km NW of Split, ~5 km from SPU airport)",
    checkIn: "Fri 10 Jul",
    checkOut: "Sun 12 Jul",
    price: "—",
    notes: [
      "Not in Split city — it's in the Kaštela, out by the airport.",
      "Into Split: Promet bus line 37 or the suburban train (~30 min each). Late-night after Ultra: taxi/Uber (~€45–55).",
      "Bonus: Split Airport is only ~5 km away — an easy ~10-min taxi for Sunday's flight.",
    ],
    mapsQuery: "Kaštel Novi, Croatia",
  },
];

export default function Accommodation() {
  return (
    <section id="stay" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <SectionHeading marker="Home base" title="Where we&apos;re staying" />

      <div className="max-w-3xl space-y-4">
        {stays.map((s) => (
          <div key={s.name} className="card">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <p className="t-label text-sea">{s.city}</p>
                <h3 className="t-h2 mt-1.5">{s.name}</h3>
                <p className="t-caption mt-1 text-ink-soft">{s.room}</p>
              </div>
              <span className="tag">Apartment</span>
            </div>

            <dl className="mt-5 grid gap-x-8 sm:grid-cols-2">
              {(
                [
                  ["Check-in", s.checkIn],
                  ["Check-out", s.checkOut],
                  ["Booking no.", s.bookingNo],
                  ["PIN code", s.pin],
                  ["Address", s.address],
                  ["Price", s.price],
                ] as [string, string | undefined][]
              )
                .filter(([, val]) => val)
                .map(([label, val]) => (
                  <div
                    key={label}
                    className={`border-t border-line py-3 ${
                      label === "Address" || label === "Price"
                        ? "sm:col-span-2"
                        : ""
                    }`}
                  >
                    <dt className="t-label text-ink-soft">{label}</dt>
                    <dd className="t-body mt-1 tabular-nums">{withHidden(val)}</dd>
                  </div>
                ))}
            </dl>

            <ul className="t-caption mt-1 space-y-1.5 border-t border-line pt-4 text-ink-soft">
              {s.notes.map((n, i) => (
                <li key={i}>{withHidden(n)}</li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {s.phone && (
                <span className="t-caption inline-flex items-center gap-2 text-ink-soft">
                  Call host: {withHidden(s.phone)}
                </span>
              )}
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  s.mapsQuery
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-quiet"
              >
                Directions
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
