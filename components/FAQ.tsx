"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import SectionHeading from "@/components/SectionHeading";
import Icon from "@/components/Icon";

type QA = { q: string; a: React.ReactNode };

const faqs: QA[] = [
  {
    q: "What's the currency — and should we bring cash?",
    a: (
      <>
        Croatia uses the <strong>Euro</strong> (since 2023). Cards are widely
        accepted, but carry some cash for the Dubrovnik market, Buža Bar
        (cash-only), taxis, and small konobas.
      </>
    ),
  },
  {
    q: "Do we tip?",
    a: (
      <>
        Not obligatory, but appreciated. Round up or leave{" "}
        <strong>~10%</strong> for good restaurant service; round up taxi fares.
        No tipping needed for the shuttle or fast food.
      </>
    ),
  },
  {
    q: "Plugs & power?",
    a: (
      <>
        European <strong>Type C / F</strong>, 230V. Bring a UK→EU adapter — the
        same one works in both Dubrovnik and Split.
      </>
    ),
  },
  {
    q: "Phone data / SIM?",
    a: (
      <>
        If you're on a UK/EU plan with roaming, Croatia is usually included —
        check for fair-use caps. Otherwise an eSIM (Airalo etc.) is the easy
        option. Handy for maps, Uber and the Ultra crowds.
      </>
    ),
  },
  {
    q: "Is the tap water safe?",
    a: "Yes — tap water is clean and good across Croatia. Bring a refillable bottle; there are public fountains (including Onofrio's in Dubrovnik).",
  },
  {
    q: "What should we pack?",
    a: (
      <>
        Summer light: swimwear, <strong>water shoes</strong> (pebble beaches +
        the kayak), sunhat, sunscreen, a light layer for evening. Comfy shoes
        for the walls and marble lanes. For Ultra: a small clear/festival-legal
        bag, earplugs, and a portable charger.
      </>
    ),
  },
  {
    q: "Any tips for Ultra?",
    a: (
      <>
        Hydrate and eat before you go, take only essentials (bag rules are
        strict — check Ultra's site), and <strong>pre-arrange your ride back
        to Kaštel Novi</strong> — night transit is sparse, so a taxi/Uber is the
        safe call. See the Split tab for the full plan.
      </>
    ),
  },
  {
    q: "How much Croatian do we need?",
    a: (
      <>
        None, really — English is widely spoken in both cities. A few words go a
        long way though: <em>bok</em> (hi), <em>hvala</em> (thanks),{" "}
        <em>živjeli</em> (cheers), <em>molim</em> (please).
      </>
    ),
  },
];

function Item({ qa, i }: { qa: QA; i: number }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  return (
    <div className="border-b border-line">
      <h3>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex min-h-14 w-full items-center justify-between gap-4 py-4 text-left"
          aria-expanded={open}
          aria-controls={`faq-${i}`}
        >
          <span className="t-h3">{qa.q}</span>
          <motion.span
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0 text-sea"
          >
            <Icon name="plus" size={20} />
          </motion.span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`faq-${i}`}
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="t-body max-w-2xl pb-5 text-ink-soft">{qa.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <SectionHeading marker="Good to know" title="Trip questions" />
      <div className="max-w-3xl border-t border-line">
        {faqs.map((qa, i) => (
          <Item key={i} qa={qa} i={i} />
        ))}
      </div>
    </section>
  );
}
