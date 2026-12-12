export type Stop = {
  time: string;
  title: string;
  desc: string;
  lat?: number;
  lon?: number;
  kind: "food" | "see" | "activity" | "move" | "stay" | "run";
  images?: string[]; // Wikimedia Commons — carousel + map tooltip
  got?: string; // Game of Thrones scene, if applicable
  link?: { label: string; href: string };
  // For a "run"/route stop: ordered [lat, lon] waypoints drawn as a solid
  // line on the map. The first point is used as the marker location.
  route?: [number, number][];
};

export type Day = {
  id: string;
  label: string;
  date: string;
  subtitle: string;
  center: [number, number];
  zoom: number;
  stops: Stop[];
  city?: "dubrovnik" | "split";
};

export const days: Day[] = [
  {
    id: "thu",
    city: "dubrovnik",
    label: "Day 1 · Thursday",
    date: "Thu 9 July",
    subtitle:
      "One full day in Dubrovnik — Old Town on foot, a museum, market & the aerial view from Srđ, then the booked 3-hour sunset kayak (17:15). Take a small daypack in the morning with your swim/kayak kit so you don't have to trek back to the apartment.",
    center: [42.646, 18.103],
    zoom: 14,
    stops: [
      {
        time: "09:00",
        title: "Breakfast + pack a daypack",
        desc: "Ease into it after the late arrival, but don't linger. Cogito Coffee or a local pekara (burek). Bring a daypack with swimwear, towel, sunscreen, hat, sunglasses, water shoes & a dry bag — that way you go straight to the kayak later, no trek back.",
        kind: "food",
        lat: 42.652,
        lon: 18.088,
      },
      {
        time: "09:45",
        title: "Walk down to the Old Town",
        desc: "~20-min stroll downhill to Pile Gate, or a quick taxi/bus.",
        kind: "move",
      },
      {
        time: "10:15",
        title: "Old Town on foot",
        desc: "Pile Gate → Stradun → Onofrio's Fountain → Franciscan Monastery (oldest pharmacy) → Sponza Palace & St Blaise → Rector's Palace → Cathedral.",
        kind: "see",
        lat: 42.6413,
        lon: 18.1094,
        images: [
          "/img/stradun-dubrovnik-september-2017-960.jpg",
          "/img/dubrovnik-stradun-by-pudelek-960.jpg",
          "/img/main-street-dubrovnik-1-960.jpg",
        ],
      },
      {
        time: "11:15",
        title: "Gundulić Square morning market",
        desc: "Duck into the daily open-air market on Gundulićeva poljana — stalls of figs, lavender, candied orange, local honey & olive oil. Great for edible souvenirs and a photo of everyday Dubrovnik.",
        kind: "activity",
        lat: 42.6403,
        lon: 18.1108,
        images: [
          "/img/dubrovnik-gunduliceva-poljana-50247090613-960.jpg",
          "/img/dubrovnik-gunduliceva-poljana-50247731631-960.jpg",
          "/img/dubrovnik-gunduliceva-poljana-50247731896-960.jpg",
        ],
      },
      {
        time: "11:45",
        title: "War Photo Limited (museum)",
        desc: "A powerful, beautifully curated photojournalism museum on the wars in ex-Yugoslavia and beyond. Compact (~45 min) and genuinely memorable — the best small museum in town.",
        kind: "see",
        lat: 42.6417,
        lon: 18.1093,
        images: [
          "/img/sponza-palace-dubrovnik-02-960.jpg",
        ],
      },
      {
        time: "12:45",
        title: "Lunch in the Old Town",
        desc: "Barba (octopus burger, casual) or Lady Pi-Pi (grill terrace — go early to beat the queue). Keep it light before paddling.",
        kind: "food",
        lat: 42.6421,
        lon: 18.1103,
      },
      {
        time: "13:45",
        title: "Jesuit Staircase photo stop",
        desc: "The elegant baroque staircase sweeping up to St Ignatius Church — Dubrovnik's most Instagrammable corner, just above the market.",
        kind: "activity",
        lat: 42.6399,
        lon: 18.1109,
        got: "Cersei's 'Walk of Shame' (S5)",
        images: [
          "/img/steps-up-to-st-ignatius-church-dubrovnik-croatia-960.jpg",
          "/img/saint-ignatius-church-dubrovnik-september-2017-960.jpg",
        ],
      },
      {
        time: "14:30",
        title: "Cable car up Mount Srđ",
        desc: "The panorama over the walled city and islands — the aerial view that pairs with tomorrow's walls walk. Cars run every few minutes.",
        kind: "activity",
        lat: 42.6501,
        lon: 18.111,
        images: [
          "/img/dubrovnik-as-seen-from-sr-september-2017-960.jpg",
          "/img/panorama-of-dubrovnik-as-seen-from-sr-september-2017-960.jpg",
        ],
      },
      {
        time: "15:45",
        title: "Swim at Banje Beach (or relax)",
        desc: "Cool off at the pebble cove 5 min from Ploče Gate — postcard view back to the walls. You've got your swim kit in the daypack. Don't overdo it before the kayak.",
        kind: "activity",
        lat: 42.642,
        lon: 18.114,
        images: [
          "/img/2011-dubrownik-plaza-banje-960.jpg",
          "/img/banje-beach-960.jpg",
        ],
      },
      {
        time: "17:00",
        title: "Arrive at kayak meeting point",
        desc: "Orange umbrella at Brsalje ul. 8 (Pile Bus Stop / taxi drop-off), a 5-min walk from the beach side of the Old Town. Arrive 15 min early or you lose the slot. Booking ref [[hidden:booking reference]].",
        kind: "move",
        lat: 42.6417,
        lon: 18.1063,
      },
      {
        time: "17:15",
        title: "🛶 Sunset sea kayaking tour (3 hrs)",
        desc: "~7 km paddle: around Lokrum → Betina Cave snorkel stop → disembark on Lokrum → glide under the city walls from the sea → sunset glass of wine. Sunset is ~20:26, so you finish right at golden hour. Guides lead but you paddle yourselves; double kayaks.",
        kind: "activity",
        lat: 42.6389,
        lon: 18.1145,
        images: [
          "/img/lokrum-island-croatia-960.jpg",
          "/img/lokrum-island-and-adriatic-sea-from-dubrovnik-at-dusk-2023-960.jpg",
        ],
        link: {
          label: "View booking (3-hour · 17:15)",
          href: "https://www.getyourguide.com/en-gb/dubrovnik-l513/dubrovnik-sunset-sea-kayaking-tour-t177486/",
        },
      },
      {
        time: "20:30",
        title: "Dinner + drinks",
        desc: "Tour ends ~20:15 back at Pile. Well-earned dinner: Proto (historic seafood terrace) or push the boat out at Nautika / Restaurant 360. Nightcap at Buža Bar on the cliffs.",
        kind: "food",
        lat: 42.6414,
        lon: 18.109,
      },
    ],
  },
  {
    id: "fri",
    city: "dubrovnik",
    label: "Day 2 · Friday",
    date: "Fri 10 July",
    subtitle:
      "City Walls in the cooler morning, a relaxed lunch, then the 18:00 FlixBus to Split. Bags packed before you head out.",
    center: [42.6412, 18.109],
    zoom: 15,
    stops: [
      {
        time: "08:00",
        title: "Breakfast & pack up",
        desc: "Check-out is 07:00–10:00. Have bags ready to grab before the bus — leave them with the host or a locker if possible.",
        kind: "stay",
        lat: 42.652,
        lon: 18.088,
      },
      {
        time: "09:00",
        title: "Walk the City Walls",
        desc: "Go early — the walls open ~08:00 and it gets hot and crowded fast. The full ~2 km loop with the best views over the rooftops and sea. Allow 1.5–2 hrs. Entry near Pile Gate; ticket also covers Fort Lovrijenac.",
        kind: "see",
        lat: 42.6407,
        lon: 18.1077,
        got: "The ramparts of King's Landing",
        images: [
          "/img/walls-of-dubrovnik-3-960.jpg",
          "/img/walls-of-dubrovnik-10-960.jpg",
          "/img/walls-of-dubrovnik-7-960.jpg",
        ],
        link: { label: "Walls info", href: "https://www.wallsofdubrovnik.com/" },
      },
      {
        time: "11:15",
        title: "Fort Lovrijenac (optional)",
        desc: "If energy allows, the clifftop fortress just outside the western wall — included on the walls ticket. The GoT 'Red Keep'.",
        kind: "see",
        lat: 42.6404,
        lon: 18.1057,
        got: "The Red Keep",
        images: [
          "/img/fort-lovrijenac-dubrovnik-960.jpg",
          "/img/fort-lovrijenac-in-dubrovnik-960.jpg",
        ],
      },
      {
        time: "12:30",
        title: "Relaxed lunch",
        desc: "Last Dubrovnik meal — Kamenice (oysters on Gundulić Square) or a Buža Bar swim-and-drink before the heat peaks.",
        kind: "food",
        lat: 42.6398,
        lon: 18.1102,
      },
      {
        time: "14:30",
        title: "Free time / last wander",
        desc: "Souvenirs, gelato at Peppino's, or a shaded coffee. Collect luggage.",
        kind: "move",
        lat: 42.6413,
        lon: 18.1094,
      },
      {
        time: "17:15",
        title: "Head to Dubrovnik bus station (Gruž)",
        desc: "~3 km from the Old Town — allow time for a taxi/bus. Platform 2.",
        kind: "move",
        lat: 42.6579,
        lon: 18.0862,
      },
      {
        time: "18:00",
        title: "🚌 FlixBus N973 to Split",
        desc: "Seats [[hidden:seat numbers]] (Tessie & Richard). Arrives Split 22:40 (Platform 3 or 5).",
        kind: "move",
        lat: 42.6579,
        lon: 18.0862,
      },
    ],
  },
  {
    id: "got",
    city: "dubrovnik",
    label: "🐉 GoT Tour",
    date: "King's Landing",
    subtitle:
      "Dubrovnik played King's Landing (and Qarth) from Season 2 on. This is a comprehensive self-guided walk of the real filming spots — ~2 hrs at an easy pace, in walking order from Pile Gate. Every stop has photos, a YouTube clip search, and a map link. Note: on-screen HBO stills are copyrighted, so photos here are the real locations.",
    center: [42.6412, 18.108],
    zoom: 16,
    stops: [
      {
        time: "1",
        title: "Fort Lovrijenac — the Red Keep",
        desc: "The clifftop fortress stood in for the Red Keep. Cersei & Littlefinger scheme here; site of Joffrey's name-day tournament. Best exterior view from the Pile bridge or the walls. Included on the walls ticket.",
        kind: "see",
        lat: 42.6404,
        lon: 18.1057,
        got: "Red Keep · Joffrey's tournament (S2)",
        images: [
          "/img/fort-lovrijenac-dubrovnik-960.jpg",
          "/img/fort-lovrijenac-in-dubrovnik-960.jpg",
          "/img/fort-lovrijenac-seen-from-the-ante-starcevica-road-dubrovnik-croatia-p-960.jpg",
        ],
      },
      {
        time: "2",
        title: "Gradac Park — the Purple Wedding",
        desc: "The leafy park just west of the walls is where King Joffrey's wedding feast (and famous demise) was filmed. Quiet, shady, and a lovely sea outlook.",
        kind: "activity",
        lat: 42.6408,
        lon: 18.1035,
        got: "The Purple Wedding (S4)",
        images: [
          "/img/park-gradac-dubrovnik-960.jpg",
          "/img/30-12-16-dubrovnik-lovrijenac-gradac-park-09-31980147555-960.jpg",
        ],
      },
      {
        time: "3",
        title: "Pile Gate & West Harbour — the city gates",
        desc: "The little cove and steps just outside Pile Gate served as the King's Landing city gates — where crowds pelt Joffrey and the riot breaks out (Myrcella's send-off).",
        kind: "see",
        lat: 42.6417,
        lon: 18.1063,
        got: "King's Landing gates · the riot (S2)",
        images: [
          "/img/pile-gate-dubrovnik-01-960.jpg",
          "/img/pile-gate-dubrovnik-02-960.jpg",
        ],
      },
      {
        time: "4",
        title: "City Walls & Minčeta Tower",
        desc: "The walls are King's Landing's ramparts throughout. Minčeta Tower, the highest point, is the exterior of the House of the Undying in Qarth, where Dany searches for her stolen dragons.",
        kind: "see",
        lat: 42.6418,
        lon: 18.1075,
        got: "Ramparts · House of the Undying, Qarth (S2)",
        images: [
          "/img/game-of-thrones-dubrovnik-minceta-tower-500.jpg",
          "/img/dubrovnik-old-town-from-minceta-tower-960.jpg",
          "/img/dubrovnik-baszta-minceta-minceta-tower-panoramio-960.jpg",
        ],
      },
      {
        time: "5",
        title: "Ethnographic Museum Rupe — Littlefinger's brothel",
        desc: "The old grain-store museum's interiors doubled as Littlefinger's brothel. Worth a peek inside for the vaulted 16th-century granary pits too.",
        kind: "see",
        lat: 42.6398,
        lon: 18.1085,
        got: "Littlefinger's brothel (S2–3)",
        images: [
          "/img/rupe-granary-dubrovnik-960.jpg",
        ],
      },
      {
        time: "6",
        title: "Jesuit Staircase — the Walk of Shame",
        desc: "The baroque staircase up to St Ignatius Church is where Cersei begins her infamous naked 'shame' walk back to the Red Keep. Dubrovnik's most photographed steps.",
        kind: "activity",
        lat: 42.6399,
        lon: 18.1109,
        got: "Cersei's Walk of Shame (S5)",
        images: [
          "/img/steps-up-to-st-ignatius-church-dubrovnik-croatia-960.jpg",
          "/img/saint-ignatius-church-dubrovnik-september-2017-960.jpg",
        ],
      },
      {
        time: "7",
        title: "Gundulić Square — the market",
        desc: "By day a produce market, on screen a King's Landing street market. You'll pass it between the staircase and the palace.",
        kind: "activity",
        lat: 42.6403,
        lon: 18.1108,
        got: "King's Landing market street",
        images: [
          "/img/dubrovnik-gunduliceva-poljana-50247090613-960.jpg",
        ],
      },
      {
        time: "8",
        title: "St Dominic Street & Rector's Palace",
        desc: "The stepped street by the Dominican Monastery is a recurring King's Landing street scene; the Rector's Palace atrium appears as the Spice King's mansion in Qarth. A fitting finale in the heart of the old city.",
        kind: "see",
        lat: 42.6411,
        lon: 18.1108,
        got: "K.L. streets · Spice King's mansion, Qarth (S2)",
        images: [
          "/img/rector-s-palace-01-960.jpg",
          "/img/museo-cultural-historico-de-dubrovnik-exterior-001-330.jpg",
        ],
      },
      {
        time: "9",
        title: "Trsteno Arboretum (day-trip)",
        desc: "20 km up the coast: the Renaissance gardens are the Red Keep gardens where Olenna, Margaery, Tyrion and Varys plot. A half-day add-on by bus/car if you're serious GoT fans.",
        kind: "see",
        lat: 42.7167,
        lon: 17.9833,
        got: "Red Keep gardens (S3–5)",
        images: [
          "/img/arboretum-trsteno-by-pudelek-960.jpg",
        ],
      },
    ],
  },
  {
    id: "nearby",
    city: "dubrovnik",
    label: "★ Near our place",
    date: "Montovjerna · Lapad · Gruž",
    subtitle:
      "Stretch ideas right by the apartment (🏠 Montovjerna), away from the Old Town crowds. That big body of water north of you is Gruž Bay opening into the Ombla — a dramatic fjord-like inlet. Lapad's the local's side: a leafy pedestrian promenade, a swimming bay, and the best sunset spot in the city.",
    center: [42.66, 18.09],
    zoom: 13,
    stops: [
      {
        time: "🏠",
        title: "Our apartment — Montovjerna",
        desc: "City Residences, Montovjerna ([[hidden:street address]]). Everything below is a short walk, bus or cheap taxi from here.",
        kind: "stay",
        lat: 42.652,
        lon: 18.088,
      },
      {
        time: "1",
        title: "Gruž Bay & the Ombla (the water you can see)",
        desc: "The long inlet just north of you: Gruž harbour opens into Rijeka Dubrovačka, where the Ombla — one of the world's shortest rivers (~30 m) — gushes straight out of a karst cliff. Fjord-like, calm, and lined with old stone villas and boatyards. A scenic drive/boat, and the Komolac marina end is pretty.",
        kind: "see",
        lat: 42.671,
        lon: 18.0923,
        images: [
          "/img/luka-gruz-960.jpg",
        ],
      },
      {
        time: "2",
        title: "Gruž Market & harbour",
        desc: "The city's real working market (mornings) by the ferry port — produce, figs, fish, cheap eats — far less touristy than the Old Town. ~15-min walk downhill.",
        kind: "activity",
        lat: 42.6583,
        lon: 18.0887,
        images: [
          "/img/gruz-dubrovnik-5-svibnja-2014-960.jpg",
        ],
      },
      {
        time: "3",
        title: "Lapad Bay & promenade",
        desc: "A car-free, palm-and-café promenade (Šetalište kralja Zvonimira) leading down to a sheltered swimming bay — the relaxed local alternative to the Old Town beaches. Great for an easy evening stroll and a swim.",
        kind: "activity",
        lat: 42.6555,
        lon: 18.0705,
        images: [
          "/img/lapad-beach-at-sunset-dubrovnik-croatia-ppl2-enhanced-julesvernex2-960.jpg",
        ],
      },
      {
        time: "4",
        title: "Sunset Beach (Uvala Lapad)",
        desc: "West-facing rocky bathing spot with a bar — arguably the best sunset in Dubrovnik, and 5 min from the Lapad promenade. Cocktails over the Elaphiti islands.",
        kind: "activity",
        lat: 42.6555,
        lon: 18.0705,
        images: [
          "/img/lapad-beach-at-sunset-dubrovnik-croatia-ppl2-enhanced-julesvernex2-2-960.jpg",
        ],
      },
      {
        time: "5",
        title: "Danče Beach",
        desc: "A tiny, quiet locals' rock beach just below Gradac Park — clear water, a small chapel, and a lovely view back to Lovrijenac. Between you and the Old Town, so easy to fold into a walk in.",
        kind: "activity",
        lat: 42.641,
        lon: 18.1011,
      },
      {
        time: "🏃",
        title: "Morning run loop (~7.5–8 km)",
        desc: "Apartment → Copacabana Beach → Babin Kuk seaview tip → Uvala Lapad promenade → back. The peninsula arc (Copacabana → tip → Uvala) is a flat, scenic seafront path; the apartment↔coast sections are normal streets with some hills. ~45–55 min easy. Best at sunrise — cooler and quiet. Tap 'Open route in Google Maps' for turn-by-turn walking directions through every checkpoint.",
        kind: "run",
        lat: 42.652,
        lon: 18.088,
        route: [
          [42.652, 18.088], // apartment (Montovjerna)
          [42.664, 18.0644], // Copacabana Beach (Babin Kuk, N side)
          [42.6605, 18.0575], // seaview tip (Babin Kuk west)
          [42.6555, 18.0705], // Uvala Lapad beach / promenade
          [42.652, 18.088], // back to apartment
        ],
        link: {
          label: "🏃 Open route in Google Maps",
          href: "https://www.google.com/maps/dir/?api=1&travelmode=walking&origin=42.652,18.088&destination=42.652,18.088&waypoints=42.6640,18.0644|42.6605,18.0575|42.6555,18.0705",
        },
      },
      {
        time: "☕",
        title: "Levanat (seafront café-restaurant)",
        desc: "Right on the Lapad shore promenade, on your run route round the peninsula. Coffee or a proper meal on a terrace over the water — a lovely post-run flat white or a sunset dinner. Mediterranean/seafood.",
        kind: "food",
        lat: 42.6579,
        lon: 18.0613,
      },
      {
        time: "🍴",
        title: "Restaurant Madonna",
        desc: "Popular, well-priced Dalmatian spot a block off the Lapad promenade — grilled fish, pasta, pizza. Reliable, relaxed, good for an easy dinner near the apartment.",
        kind: "food",
        lat: 42.6554,
        lon: 18.0746,
      },
      {
        time: "🍹",
        title: "Sunset Beach Bar (Uvala Lapad)",
        desc: "Cocktails and casual bites right where the promenade meets the swimming bay — best sunset drink in the area, and the turnaround point of your run.",
        kind: "food",
        lat: 42.6555,
        lon: 18.0705,
      },
      {
        time: "🍜",
        title: "Shizuku (Japanese)",
        desc: "A genuinely good little Japanese/ramen-and-sushi spot in Lapad — a nice change from all the seafood, tucked just off the promenade. Small; worth booking.",
        kind: "food",
        lat: 42.6573,
        lon: 18.0778,
      },
      {
        time: "☕",
        title: "Lapad promenade cafés",
        desc: "The pedestrian Šetalište kralja Zvonimira is lined with cafés and gelato — the everyday local strip for morning coffee, an ice cream, or a shaded drink between the beach and the apartment.",
        kind: "food",
        lat: 42.656,
        lon: 18.074,
      },
    ],
  },

  // ————————————————————————— SPLIT —————————————————————————
  {
    id: "split-all",
    city: "split",
    label: "★ All must-sees",
    date: "Split & Kaštela",
    subtitle:
      "Everything worth seeing in and around Split, mapped. We're based in Kaštel Novi (🏠, ~18 km NW, right by the airport), so factor in the ~30-min hop into the city. Ultra Europe is at Park Mladeži (🎧). Tap any pin for a photo; the Saturday and Sunday tabs turn these into a plan.",
    center: [43.52, 16.42],
    zoom: 12,
    stops: [
      {
        time: "🏠",
        title: "Our apartment — Kaštel Novi",
        desc: "Home base in the Kaštela, ~18 km NW of Split centre and ~5 km from the airport. Into Split: Promet bus line 37 (~30 min, €2–4) or the suburban train from Kaštel Stari (~30 min). Late at night, taxi/Uber (~€45–55, ~25 min) is the reliable call.",
        kind: "stay",
        lat: 43.55,
        lon: 16.3393,
      },
      {
        time: "🎧",
        title: "Ultra Europe — Park Mladeži",
        desc: "The festival home in Split, southeast of the Old Town. Gates typically open late afternoon; music runs deep into the night across three days (Fri–Sun).",
        kind: "activity",
        lat: 43.5192,
        lon: 16.4387,
        link: { label: "Ultra Europe site", href: "https://ultraeurope.com/" },
      },
      {
        time: "1",
        title: "Diocletian's Palace",
        desc: "The 1,700-year-old Roman palace that IS Split's Old Town — a living warren of marble lanes, bars and homes inside the ancient walls. UNESCO-listed and a GoT filming location (Daenerys's throne-room dungeons).",
        kind: "see",
        lat: 43.5083,
        lon: 16.44,
        got: "Meereen throne room & dungeons",
        images: [
          "/img/old-town-split-p1080912-960.jpg",
          "/img/old-town-split-p1080914-hdr-960.jpg",
        ],
      },
      {
        time: "2",
        title: "Peristyle & Cathedral of St Domnius",
        desc: "The palace's colonnaded central square, and the cathedral — originally Diocletian's mausoleum, now with a bell tower you can climb for a rooftop view.",
        kind: "see",
        lat: 43.5081,
        lon: 16.4403,
        images: [
          "/img/croatia-01239-the-peristil-9551533404-960.jpg",
          "/img/split-bw-2024-10-02-13-14-50-cropped-960.jpg",
        ],
      },
      {
        time: "3",
        title: "The Riva",
        desc: "Split's palm-lined seafront promenade — the place for a coffee, a stroll, and people-watching along the marble waterfront.",
        kind: "activity",
        lat: 43.5074,
        lon: 16.4397,
        images: [
          "/img/ivy-genus-parthenocissus-on-a-wall-riva-promenade-split-croatia-ppl1-c-960.jpg",
        ],
      },
      {
        time: "4",
        title: "Marjan Hill",
        desc: "The forested hill above the Old Town — a climb (or easy trail) to sweeping viewpoints over the city, sea and islands. Best at sunset.",
        kind: "see",
        lat: 43.5083,
        lon: 16.4181,
        images: [
          "/img/split-a-view-from-marjan-panoramio-960.jpg",
          "/img/cross-on-marjan-hill-split-960.jpg",
        ],
      },
      {
        time: "5",
        title: "Bačvice Beach",
        desc: "The city's famous sandy bay, a short walk from the centre — shallow, lively, and the home of picigin (the local shallow-water ball game). Great for a pre-Ultra swim.",
        kind: "activity",
        lat: 43.503,
        lon: 16.4497,
        images: [
          "/img/strand-bacvice-in-split-kroatien-48608740097-960.jpg",
        ],
      },
      {
        time: "6",
        title: "Ivan Meštrović Gallery",
        desc: "A serene gallery of Croatia's greatest sculptor, in his former seafront villa on the way up Marjan. Calm, beautiful, and rarely crowded.",
        kind: "see",
        lat: 43.5043,
        lon: 16.4179,
        images: [
          "/img/split-mestrovic-galerie-01-330.jpg",
        ],
      },
      {
        time: "7",
        title: "Klis Fortress (day-trip)",
        desc: "A dramatic hilltop fortress ~12 km inland guarding the pass behind Split — huge views and another GoT location (the city of Meereen). Reachable by local bus 22 or a short drive.",
        kind: "see",
        lat: 43.56,
        lon: 16.5239,
        got: "Meereen exteriors",
        images: [
          "/img/klis-iz-zraka-960.jpg",
        ],
      },
      {
        time: "8",
        title: "Hvar (island day-trip)",
        desc: "Croatia's chicest island — a marble town under a hilltop Spanish fortress, buzzy harbour bars, and the Pakleni islets offshore. Fast catamaran from Split port: Krilo/Kapetan Luka (4×/day, ~1 hr, €11–25), TP Line or Jadrolinija. Book online in summer — it sells out.",
        kind: "activity",
        lat: 43.1729,
        lon: 16.4413,
        images: [
          "/img/houses-of-hvar-town-5969971072-960.jpg",
          "/img/spanish-fortress-hvar-01-960.jpg",
          "/img/croatia-harbor-of-hvar-and-pakleni-islands-2006-960.jpg",
        ],
      },
      {
        time: "9",
        title: "Bol / Zlatni Rat, Brač (island day-trip)",
        desc: "The other big one: Zlatni Rat, the famous shape-shifting pebble spit, on Brač. Catamaran to Bol (~1 hr) or the Supetar car-ferry (50 min) + bus. A gorgeous beach day, calmer than Hvar's party scene.",
        kind: "activity",
        lat: 43.2597,
        lon: 16.6519,
        images: [
          "/img/zlatni-rat-beach-twist-bol-brac-croatia-960.jpg",
        ],
      },
    ],
  },
  {
    id: "sat",
    city: "split",
    label: "Day 3 · Saturday",
    date: "Sat 11 July",
    subtitle:
      "The big one — sightsee Split by day, then Ultra by night. Keep it paced: you'll be on your feet late. Travel in from Kaštel Novi mid-morning, explore the Old Town, rest/swim in the afternoon, then head to Park Mladeži. Plan a taxi/Uber back — public transport thins out overnight.",
    center: [43.515, 16.435],
    zoom: 13,
    stops: [
      {
        time: "10:00",
        title: "Travel into Split from Kaštel Novi",
        desc: "Bus line 37 or the train (~30 min each, ~€2–6), or a taxi (~€45). Grab a late breakfast/coffee on arrival.",
        kind: "move",
        lat: 43.55,
        lon: 16.3393,
      },
      {
        time: "11:00",
        title: "Diocletian's Palace & Old Town",
        desc: "Wander the Roman core — Peristyle, the cathedral bell tower for the view, the cellars, the marble lanes and Golden Gate.",
        kind: "see",
        lat: 43.5083,
        lon: 16.44,
        images: [
          "/img/old-town-split-p1080912-960.jpg",
        ],
      },
      {
        time: "13:00",
        title: "Lunch on/near the Riva",
        desc: "Konoba fare (grilled fish, peka) in the Old Town lanes, or a lighter bite along the waterfront. Fuel up — it's a long night.",
        kind: "food",
        lat: 43.5074,
        lon: 16.4397,
      },
      {
        time: "14:30",
        title: "Bačvice Beach — swim & rest",
        desc: "Cool off and lie low at the sandy bay before the festival. Conveniently on the Old Town side toward Park Mladeži.",
        kind: "activity",
        lat: 43.503,
        lon: 16.4497,
        images: [
          "/img/strand-bacvice-in-split-kroatien-48608740097-960.jpg",
        ],
      },
      {
        time: "17:00",
        title: "Early dinner + charge up",
        desc: "Eat properly before Ultra and hydrate. Take essentials only — festival bag rules are strict (check Ultra's site).",
        kind: "food",
        lat: 43.5085,
        lon: 16.442,
      },
      {
        time: "18:30",
        title: "🎧 Ultra Europe — Park Mladeži",
        desc: "Head to the venue as gates open (a ~15-min walk from the Old Town / Bačvice). Main acts build through the evening into the early hours.",
        kind: "activity",
        lat: 43.5192,
        lon: 16.4387,
        link: { label: "Ultra Europe site", href: "https://ultraeurope.com/" },
      },
      {
        time: "late",
        title: "Get back to Kaštel Novi",
        desc: "Pre-book or queue for a taxi/Uber (~€45–55) — the safe late-night option. Night buses/trains are sparse after midnight, so don't rely on them. Agree a pickup point before the crowds surge.",
        kind: "move",
        lat: 43.55,
        lon: 16.3393,
      },
    ],
  },
  {
    id: "sun",
    city: "split",
    label: "Day 4 · Sunday",
    date: "Sun 12 July",
    subtitle:
      "Fly home tonight (Wizz Air 21:35 from Split Airport, ~5 km from Kaštel Novi). Realistically an easy recovery day after Ultra. A Hvar/Brač island day-trip is technically possible but TIGHT — you'd need the ~09:00 catamaran out and be back by ~17:00 to reach the airport by ~19:35, on little sleep. Better saved for a return trip; the relaxed plan below is the honest call.",
    center: [43.53, 16.4],
    zoom: 12,
    stops: [
      {
        time: "10:30",
        title: "Slow recovery morning",
        desc: "Sleep in after Ultra. Coffee and a swim near Kaštel Novi — the Kaštela waterfront has quiet pebble spots and a pretty old core.",
        kind: "stay",
        lat: 43.55,
        lon: 16.3393,
      },
      {
        time: "12:30",
        title: "Optional: last Split wander or Kaštela stroll",
        desc: "Energy permitting, one more easy outing — a Riva coffee in Split, or just potter around the Kaštela castles and seafront close to base. Keep it light with the flight tonight.",
        kind: "activity",
        lat: 43.5074,
        lon: 16.4397,
      },
      {
        time: "if bold",
        title: "Or: dawn Hvar dash (only if not wrecked)",
        desc: "Feeling great? Catch the ~09:00 Krilo catamaran to Hvar (~1 hr), a few hours in the marble town + fortress view, and the ~15:00–16:00 boat back — leaving just enough buffer for the airport. High-risk if Ultra runs late; skip it if in doubt. See 'All must-sees' for ferry operators.",
        kind: "activity",
        lat: 43.1729,
        lon: 16.4413,
        images: [
          "/img/spanish-fortress-hvar-01-960.jpg",
        ],
      },
      {
        time: "15:30",
        title: "Pack & check out",
        desc: "Regroup at the apartment, pack, and confirm the airport taxi. No hold luggage on the Wizz flight — carry-on only.",
        kind: "stay",
        lat: 43.55,
        lon: 16.3393,
      },
      {
        time: "18:30",
        title: "Taxi to Split Airport (SPU)",
        desc: "Only ~5 km / ~10 min from Kaštel Novi — the one genuinely easy transfer of the trip. Aim to be at the airport ~2 hrs before (≈19:35) for the 21:35 departure.",
        kind: "move",
        lat: 43.5397,
        lon: 16.3017,
      },
      {
        time: "21:35",
        title: "✈️ Wizz Air W95342 → London Luton",
        desc: "Departs Split 21:35, lands Luton 23:10. Check-in ref [[hidden:booking reference]] · Economy · 2h 35m · no hold luggage.",
        kind: "move",
        lat: 43.5397,
        lon: 16.3017,
      },
    ],
  },
];
