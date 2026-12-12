export type PackItem = { label: string; note?: string };
export type PackGroup = { title: string; emoji: string; items: PackItem[] };

// Tuned for a 5-day summer trip (Wed 8 – Sun 12 Jul): Dubrovnik + Split,
// beach/kayak swimming, Ultra festival night, one smart dinner, carry-on only
// on the Wizz flight home. Quantities are per person.
export const packing: PackGroup[] = [
  {
    title: "Clothing",
    emoji: "👕",
    items: [
      { label: "7 × underwear", note: "5 days + 2 spare (kayak/beach = extra changes)" },
      { label: "5 × pairs of socks", note: "mostly no-show; 1 proper pair for the walls walk" },
      { label: "6 × t-shirts / tops", note: "light, breathable — it's hot" },
      { label: "1 × light long-sleeve", note: "cooler evenings / sun cover" },
      { label: "2 × shorts", note: "" },
      { label: "1 × lightweight trousers / linen", note: "evenings + smart dinner" },
      { label: "1 × sundress or nice shirt", note: "for the fancy dinner (Nautika/360)" },
      { label: "1 × Ultra outfit", note: "comfy, breathable, you'll sweat & dance" },
      { label: "2 × swimwear", note: "so one's drying while you wear the other" },
      { label: "1 × light jumper / hoodie", note: "flights + late nights" },
      { label: "PJs / sleepwear", note: "" },
    ],
  },
  {
    title: "Footwear",
    emoji: "👟",
    items: [
      { label: "1 × comfy trainers", note: "City Walls, marble lanes, Ultra" },
      { label: "1 × sandals / flip-flops", note: "beach + around town" },
      { label: "1 × water shoes", note: "pebble beaches + the kayak (a must)" },
      { label: "1 × nicer shoes (optional)", note: "for the smart dinner" },
    ],
  },
  {
    title: "Toiletries",
    emoji: "🧴",
    items: [
      { label: "Toothbrush + toothpaste", note: "" },
      { label: "Deodorant", note: "" },
      { label: "SPF 30–50 sunscreen", note: "high sun — reapply; travel size for day bag" },
      { label: "After-sun / aloe", note: "" },
      { label: "Shampoo + shower gel", note: "travel size — apartments vary" },
      { label: "Skincare + any makeup", note: "" },
      { label: "Razor", note: "" },
      { label: "Hairbrush / ties", note: "" },
      { label: "Contact lenses + spare glasses", note: "if you wear them" },
    ],
  },
  {
    title: "Health & meds",
    emoji: "💊",
    items: [
      { label: "Any prescription meds", note: "in original packaging" },
      { label: "Painkillers", note: "ibuprofen/paracetamol — post-Ultra saviour" },
      { label: "Plasters / blister plasters", note: "lots of walking" },
      { label: "Anti-histamines", note: "" },
      { label: "Rehydration sachets", note: "for the Ultra recovery morning" },
      { label: "Motion-sickness tablets", note: "for the FlixBus & any ferry" },
      { label: "Hand sanitiser", note: "" },
    ],
  },
  {
    title: "Documents & money",
    emoji: "🪪",
    items: [
      { label: "Passports ×2", note: "check 3+ months validity" },
      { label: "Ryanair + Wizz boarding passes", note: "download to phone/app in advance" },
      { label: "Kayak voucher (GetYourGuide)", note: "ref [[hidden:booking reference]]" },
      { label: "Ultra tickets", note: "in the app / wristband info" },
      { label: "Accommodation bookings", note: "City Residences + Kaštel Novi" },
      { label: "Bank / travel card + some cash", note: "Euros for markets, Buža, taxis" },
      { label: "Travel insurance details", note: "" },
      { label: "GHIC/EHIC card", note: "if you have one" },
    ],
  },
  {
    title: "Tech",
    emoji: "🔌",
    items: [
      { label: "Phone + charger", note: "" },
      { label: "UK → EU plug adapter ×2", note: "Type C/F, 230V" },
      { label: "Power bank", note: "essential for the long Ultra night" },
      { label: "Headphones", note: "" },
      { label: "Charging cables", note: "" },
    ],
  },
  {
    title: "Beach / kayak / Ultra day bag",
    emoji: "🎒",
    items: [
      { label: "Sunglasses ×2", note: "" },
      { label: "Sun hat / cap", note: "" },
      { label: "Quick-dry travel towel", note: "beach + kayak" },
      { label: "Dry bag for phone", note: "for the kayak — keeps valuables dry" },
      { label: "Refillable water bottle", note: "tap water is safe" },
      { label: "Small clear festival bag", note: "Ultra bag rules are strict — check the site" },
      { label: "Earplugs", note: "Ultra + shared walls" },
      { label: "Waterproof phone pouch", note: "" },
    ],
  },
  {
    title: "Don't forget",
    emoji: "✅",
    items: [
      { label: "eSIM / roaming sorted", note: "before you fly" },
      { label: "Reusable tote / foldable bag", note: "market finds + carry-on home (no hold luggage on Wizz)" },
      { label: "Laundry bag", note: "5 days = some dirty kit" },
      { label: "Sleep mask", note: "late arrival + bright mornings" },
      { label: "Snacks for the flights", note: "" },
    ],
  },
];
