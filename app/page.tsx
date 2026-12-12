import SiteNav from "@/components/SiteNav";
import AirportTransfer from "@/components/AirportTransfer";
import Accommodation from "@/components/Accommodation";
import FAQ from "@/components/FAQ";
import Packing from "@/components/Packing";
import DayPlansSection from "@/components/DayPlansSection";
import FoodGuide from "@/components/FoodGuide";
import Itinerary from "@/components/Itinerary";
import FoodMapSection from "@/components/FoodMapSection";
import Icon from "@/components/Icon";
import { days } from "@/lib/days";

// The hero button's hover text is counted from the plans themselves.
const planCount = days.length;
const stopCount = days.reduce((n, d) => n + d.stops.length, 0);

export default function Home() {
  return (
    <main id="top" className="min-h-screen">
      <SiteNav />

      {/* ——— Hero: the photograph, with the guide's cover on frosted paper ——— */}
      <header className="relative flex min-h-[38rem] items-end overflow-hidden md:min-h-[44rem]">
        <picture>
          <source
            media="(min-width: 1100px)"
            srcSet="/img/panorama-of-dubrovnik-as-seen-from-sr-september-2017-1920.jpg"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/panorama-of-dubrovnik-as-seen-from-sr-september-2017-1280.jpg"
            alt="Dubrovnik's walled Old Town and Lokrum island seen from Mount Srđ"
            width={1280}
            height={625}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </picture>

        <div className="relative mx-auto w-full max-w-5xl px-3 pb-6 pt-28 sm:px-6 sm:pb-12">
          <div className="glass max-w-xl animate-rise-in rounded-card p-6 sm:p-8">
            <p className="t-label text-sea">
              The Dalmatian coast · 8–12 July ’26
            </p>
            <h1 className="t-display mt-4">Croatia</h1>
            <p className="t-h3 mt-5 max-w-md italic">
              A five-day escape for two — walled cities, island sunsets, and the
              long way round by sea.
            </p>
            <p className="t-label mt-4 text-ink-soft">
              Dubrovnik &amp; Split · Richard &amp; Tessie
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <a
                href="#days"
                className="btn btn-primary cta-win min-h-12 px-6"
                aria-label={`Open the day plans: ${planCount} plans, ${stopCount} stops`}
              >
                <span className="cta-do">
                  Open the day plans
                  <Icon name="arrow" size={16} />
                </span>
                <span className="cta-out" aria-hidden="true">
                  {planCount} plans · {stopCount} stops
                  <Icon name="arrow" size={16} className="cta-arrow" />
                </span>
              </a>
              <a href="#transfer" className="btn btn-quiet min-h-12 px-5">
                Airport transfer
              </a>
              <a href="#map" className="btn btn-quiet min-h-12 px-5">
                Places map
              </a>
            </div>
          </div>
        </div>
      </header>

      <AirportTransfer />
      <Accommodation />
      <DayPlansSection />
      <FoodGuide />
      <FoodMapSection />
      <DayPlansSection
        city="split"
        sectionId="split"
        marker="Split & Ultra Europe"
        title="Split, day by day"
      />
      <Itinerary />
      <FAQ />
      <Packing />

      <footer className="border-t border-line px-6 py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="t-h1 italic">Sretan put.</p>
            <p className="t-caption mt-2 text-ink-soft">(Happy travels.)</p>
          </div>
          <div className="sm:text-right">
            <p className="t-label text-ink-soft">
              Made for our Croatia trip · 2026
            </p>
            <p className="t-caption mt-2 text-ink-soft">
              Photographs from Wikimedia Commons contributors.{" "}
              <a href="/credits.txt" className="link">
                Photo credits and licences
              </a>
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}
