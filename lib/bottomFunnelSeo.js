// Bottom-funnel programmatic pages - Phase 7 Round 34 (2026-05-12).
// Technical brief Priority 5A.
//
// 2026-09-06: fleet composition is imported from lib/fleetCount.js, the one
// place it is written, so no page here can drift from the served fleet.
import { FLEET_COUNT, CATAMARAN_COUNT } from "@/lib/fleetCount";
//
// 20 high-purchase-intent pages targeting buyers ready to book.
// Each follows the brief-specified structure:
//   - Quick Answer block (Q&A, 60-word answer, George-attributed)
//   - Yacht type / size recommendations (generic descriptors so
//     content stays evergreen without specific vessel names)
//   - Pricing band for this specific segment
//   - Itinerary suggestion (3-5 day skeleton)
//   - 3 reasons to choose George Yachts
//   - FAQ
//
// Schema (per page): TouristTrip + Offer + FAQPage + BreadcrumbList.

export const BOTTOM_FUNNEL_PAGES = [
  {
    slug: "yacht-charter-mykonos-8-guests",
    urlPath: "/yacht-charter-mykonos-8-guests",
    // 2026-10-08 (DataForSEO gap): exact-anchor line to the hub this page orbits.
    bridge: { text: "The island page, with every Mykonos week this house writes:", href: "/yacht-charter-mykonos", label: "yacht charter Mykonos" },
    eyebrow: "Mykonos · 8 guests",
    h1: "Yacht Charter in Mykonos for 8 Guests",
    tagline: "The right yacht size, the right price band, the right anchorages for a party of 8.",
    quickAnswerQ: "What yacht size do I need to charter Mykonos for 8 guests?",
    // 2026-09-07 (plan #10, depth): 531 → ~1,500 words, 171 impressions at
    // position 6.5. Named eight-guest yachts from their own rate cards
    // (Sanity sleeps=8, read 7 Sept 2026), a week rebuilt on the verified
    // Mykonos, Syros, Paros and Antiparos anchorage records and the house
    // distance table; the invented "why us" lines (Nammos and JackieO from
    // George's contacts, hand-vetted 35m inventory) are gone, as are the
    // restaurants and islands we hold no record for.
    quickAnswerA: "A crewed yacht for 8 guests in Mykonos starts from EUR 17,500 a week base and runs to EUR 77,000 for the 80 foot catamarans. For eight guests in Mykonos, a four-cabin yacht: on two hulls, ALTEYA, a Sunreef 70 Power at EUR 49,000 to 69,000 a week, Above & Beyond, a Sunreef 80 at EUR 56,000 to 77,000, Kimata or Alexandra II, Alegria 67s at EUR 31,500 to 43,500, Azul or Explorion from EUR 20,000; on one hull, MARY, a Ferretti 68 at EUR 17,500 to 19,900, M FIVE, a Sunseeker 75 at EUR 31,000 to 33,000, and NAYLA, a stabilised Monte Carlo Yachts 80 for nine at EUR 39,500 to 47,500. All per yacht per week before VAT and APA, one price for the eight of you. The week anchors at Ornos in the lee of the Meltemi and runs Delos, Syros, Paros and Antiparos.",
    keyFacts: [
      "Four-cabin catamarans for eight, from each yacht's own rate card: Azul EUR 20,000 to 26,900, Explorion EUR 21,000 to 28,000, Kimata EUR 31,500 to 42,500, Alexandra II EUR 33,500 to 43,500, ALTEYA EUR 49,000 to 69,000, Above & Beyond EUR 56,000 to 77,000.",
      "Four-cabin motor yachts for eight: MARY EUR 17,500 to 19,900, LADY L EUR 17,500 to 20,000, MANU EUR 18,500 to 21,000, M FIVE EUR 31,000 to 33,000, and NAYLA, four cabins for nine, EUR 39,500 to 47,500; per yacht per week before VAT and APA.",
      "Mykonos anchorages from the verified guide: Ornos 6 to 12 metres over sand with excellent shelter from the north, Psarou 8 to 15 metres for Nammos, Kalafati 6 to 10 metres on the east coast, the best Meltemi shelter on the island.",
      "Legs from the house distance table: Mykonos to Syros 25 nautical miles, Mykonos to Paros 30, Paros to Antiparos 5, Mykonos to Naxos 30. Nothing in the week is longer than a morning.",
      "Eight guests was asked for in 2 of the 68 enquiries this desk logged since 30 May 2026, six in 9 and ten in 7; the four-cabin catamarans are the class most families choose for the Cyclades.",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026 and anchorage guides", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "ALTEYA, Sunreef 70 Power, 21.3m", cabins: "4 cabins, 8 guests", crew: "4 crew", weekly: "€49,000 - €69,000 (rate card)", fitFor: "Motor-yacht pace on two hulls, the Cyclades in August" },
      { kind: "Above & Beyond, Sunreef 80, 24m", cabins: "4 suites, 8 guests", crew: "5-6 crew", weekly: "€56,000 - €77,000 (rate card)", fitFor: "Four full suites and an award-winning chef" },
      { kind: "NAYLA, Monte Carlo Yachts 80, 24.6m, built 2018", cabins: "4 cabins, 9 guests", crew: "4 crew", weekly: "€39,500 - €47,500 (rate card)", fitFor: "Stabilised at anchor and under way, 21 knots cruising" },
      { kind: "SEAS THE DAY, Posillipo 27, 27m, 2026 refit", cabins: "4 cabins, 10 guests", crew: "4 crew", weekly: "€36,500 - €44,000 (rate card)", fitFor: "22 knots between the islands, two cabins to spare for eight" },
      { kind: "Kimata or Alexandra II, Alegria 67, 20.4m", cabins: "4 cabins, 8 guests", crew: "3-4 crew", weekly: "€31,500 - €43,500 (rate card)", fitFor: "Sailing catamaran for two couples or a family" },
      { kind: "ALFA, Posillipo 24, 24.4m", cabins: "4 cabins, 10 guests", crew: "4 crew", weekly: "€29,900 - €31,500 (rate card)", fitFor: "24 knots cruising, 35 on top" },
      { kind: "M FIVE, Sunseeker 75, 23.1m", cabins: "4 cabins, 8 guests", crew: "3 crew", weekly: "€31,000 - €33,000 (rate card)", fitFor: "The sport ride at the lower end of the class" },
      { kind: "Azul or Explorion, 16m catamarans", cabins: "4 cabins, 8 guests", crew: "3 crew", weekly: "€20,000 - €28,000 (rate card)", fitFor: "Eight guests at the crewed floor, with a chef" },
    ],
    pricingNote: "All-in for the week: base plus APA of 20 to 30% on a catamaran or 30 to 40% on a motor yacht, VAT at the yacht's certified rate (5.2 to 12%) and a customary 10 to 15% gratuity on the base; the calculator on this site does the arithmetic. One price per yacht per week for the eight of you.",
    itinerary: [
      { day: 1, title: "Embark Mykonos · Ornos", body: "Board in the afternoon and anchor at Ornos, 6 to 12 metres over sand with excellent shelter from the north wind and a tender dock ashore. Dinner on deck, the town a short ride away, no passage on the first evening." },
      { day: 2, title: "Delos by tender · Psarou", body: "Delos in visiting hours, roughly eight to three, the yacht lying off in 10 to 18 metres while the tender takes the party to the site before the ferries. Afternoon at Psarou, 8 to 15 metres over sand, for Nammos and the beach service to the yacht, or Platis Gialos next door for the quieter tavernas." },
      { day: 3, title: "Syros · Finikas, 25 miles", body: "West to Syros in the morning calm. Finikas on the south-west coast is 3 to 6 metres over sand and the best reliable Meltemi shelter on the island; Ermoupoli, the neoclassical capital, is a taxi away for the evening, with full provisioning if the chef wants the market." },
      { day: 4, title: "Paros · Naoussa or Parikia, 30 miles", body: "South to Paros. Naoussa is the prettiest village in the Cyclades, 8 to 15 metres over sand, excellent from the south but open to the Meltemi, so on a windy day the yacht lies at Parikia on the west side, Meltemi-protected, and the party takes the ten minute drive to Naoussa for Mario's or Barbarossa." },
      { day: 5, title: "Antiparos · Despotiko channel and Soros", body: "Five miles to the Antiparos channel. The Despotiko channel is 4 to 9 metres over sand with excellent holding, one of the most protected anchorages in the southern Cyclades in a northerly; Soros on the south of Antiparos is 6 to 12 metres, sheltered from every direction, the clearest water of the week." },
      { day: 6, title: "Paros east coast · Pisso Livadi", body: "Round to the east coast: Pisso Livadi, 6 to 10 metres over sand, good from the north and west, a fishing village with the fresh fish at the harbour tavernas. Kolymbithres on the north coast, 4 to 8 metres among the granite boulders, for the swim on the way." },
      { day: 7, title: "Return Mykonos · Kalafati, 30 miles", body: "North in the morning. Last night at Kalafati on the east coast of Mykonos, 6 to 10 metres over sand, the best Meltemi shelter on the island and the least-visited bay, or back at Ornos for the town. Disembark on the morning of day eight." },
    ],
    whyGeorgeYachts: [
      "The eight-guest yachts we represent are named above with their own rate cards, and if the right one for your dates is not among them we say so; none is a boat we are paid to fill.",
      "The week is built from our own anchorage guides, depths and shelter included, and it moves with the Meltemi forecast rather than with a brochure: Ornos or Kalafati, Naoussa or Parikia, decided the evening before.",
      "One person from the first message to disembarkation, the chef briefed on the eight of you before you board, and every document through The Cabin, our guest portal.",
    ],
    faq: [
      { q: "Can 8 guests take a five or six cabin yacht for more space?", a: "Yes. A 35 to 40 metre motor yacht with five or six cabins gives eight guests a spare cabin and real separation: on the Index that band lists at EUR 59,900 to 150,000 a week net base, and the yachts we represent in it, PAREAKI II, KINTARO and CAN'T REMEMBER, run EUR 80,000 to 115,000 from their own cards. On two hulls, Genny, a five-cabin Sunreef 80 at EUR 56,000 to 79,000, does the same for four couples who want privacy from each other." },
      { q: "How much does a yacht charter in Mykonos for 8 guests cost?", a: "Per yacht per week before VAT and APA, from each yacht's own rate card: MARY or LADY L from EUR 17,500, Azul EUR 20,000 to 26,900, Explorion EUR 21,000 to 28,000, ALFA EUR 29,900 to 31,500, M FIVE EUR 31,000 to 33,000, Kimata EUR 31,500 to 42,500, Alexandra II EUR 33,500 to 43,500, SEAS THE DAY EUR 36,500 to 44,000, NAYLA EUR 39,500 to 47,500, ALTEYA EUR 49,000 to 69,000, Above & Beyond EUR 56,000 to 77,000. Add APA of 20 to 30% on a catamaran or 30 to 40% on a motor yacht, VAT at 5.2 to 12% by certification, and a customary 10 to 15% crew gratuity on the base. One price for the eight of you, never divided by heads." },
      { q: "Catamaran or motor yacht for 8 in Mykonos?", a: "The catamaran for two couples with children or a party that wants the level deck and the sandy bays: ALTEYA and Above & Beyond carry the Cyclades wind at 21 to 24 metres, and their APA runs 20 to 30% of the base against 30 to 40% on a motor yacht. The motor yacht for speed between islands and the harbour profile: NAYLA adds stabilisers for the nights at anchor, ALFA and M FIVE run 23 to 24 knots. In August, the bigger the hull the better it carries the afternoon Meltemi." },
      { q: "Best month for a Mykonos 8-guest charter?", a: "Late June or September. Same warm water as peak, the Meltemi quieter, the anchorages less crowded, and on the Greek Charter Index the shoulder months price 15 to 25% below peak with three to four months of lead time rather than a year. Mid-July to mid-August is the wind: the itinerary above is built so that every night has a lee, Ornos and Kalafati on Mykonos, Finikas on Syros, Parikia on Paros, the Despotiko channel." },
      { q: "Can we start from Athens instead of Mykonos?", a: "Yes, and it is usually cheaper. Most of the yachts we represent are based around Athens; a Mykonos start adds the delivery each way on the delivery line, an Athens start does not. Alimos to Mykonos is 90 nautical miles: under three hours on ONE at 33 knots, about three hours forty-five on ALFA, MARY or M FIVE at 23 to 24, and the first night can be Kea, 35 miles out, in one of the safest natural harbours in the Mediterranean. Our Athens to Mykonos page does the arithmetic." },
      { q: "Where does a party of 8 eat and go out in Mykonos from the yacht?", a: "Psarou for Nammos, with beach service to the yacht at anchor in 8 to 15 metres; Paradise and Super Paradise on the south coast for the daytime beach clubs, where the yacht anchors in 10 to 18 metres over sand with excellent shelter from the north; Ornos and Platis Gialos for the tavernas and the tender dock; the town for the evening from any of them. The crew book tables; we do not claim contacts we do not have." },
      { q: "How far in advance should 8 guests book Mykonos?", a: "Six to twelve months for July and August on the Greek Charter Index, and the four-cabin catamarans named above go early because they are the class families choose for the Cyclades. June and September hold availability closer in. On this desk, 26 of the 57 dated enquiries received between 30 May and 6 September 2026 were already for 2027." },
      { q: "What if the Meltemi blows all week?", a: "Then the week above still works, because every night in it has a lee: Ornos and Kalafati on Mykonos, Finikas on Syros, Parikia on Paros, the Despotiko channel and Soros on Antiparos are all sheltered from the north. Passages are done in the morning calm, 25 to 30 miles each, and the captain decides the evening before. A bigger hull carries the afternoon sea better, which is why the 21 to 28 metre boats above sit where they do." },
    ],
    seoTitle: "Yacht Charter Mykonos for 8 Guests | Pricing",
    seoDescription: "Yacht charter Mykonos for 8 guests: 26-31m motor yachts EUR 35,900-75,000 a week, crewed catamarans from 17,000, Index 2026. Itinerary and captain advice.",
  },

  {
    slug: "yacht-charter-mykonos-12-guests",
    urlPath: "/yacht-charter-mykonos-12-guests",
    // 2026-10-08 (DataForSEO gap): exact-anchor line to the hub this page orbits.
    bridge: { text: "The island page, with every Mykonos week this house writes:", href: "/yacht-charter-mykonos", label: "yacht charter Mykonos" },
    eyebrow: "Mykonos · 12 guests",
    h1: "Yacht Charter in Mykonos for 12 Guests",
    tagline: "Twelve is the SOLAS overnight cap on any commercial charter. Here's the right yacht for that party size in Mykonos.",
    quickAnswerQ: "What yacht do I need for 12 guests in Mykonos?",
    quickAnswerA: "Twelve guests is the overnight cap on any commercial charter yacht in Greece. Target a 35 to 40 metre motor yacht (five cabins), a superyacht above 50 metres or a 23 to 24 metre catamaran with five or six cabins. On the Greek Charter Index 2026 those bands list at EUR 59,900 to 150,000, EUR 162,500 to 235,000 and EUR 49,000 to 90,000 a week net base. Plus APA of 30 to 40% on motor yachts (20 to 30% on catamarans), VAT at the certified rate (5.2 to 12%) and a 10 to 15% gratuity on the base.",
    yachtRecs: [
      { kind: "Motor yacht 35-40m", cabins: "5 cabins, up to 12 guests", crew: "5-7 crew", weekly: "€59,900 - €150,000 (Greek Charter Index 2026)", fitFor: "Most-balanced 12-guest spec" },
      { kind: "Superyacht above 50m", cabins: "6+ cabins", crew: "9 or more crew", weekly: "€162,500 - €235,000", fitFor: "Premium service + helipad/spa" },
      { kind: "Sailing or power catamaran 23-24m", cabins: "5-6 cabins, up to 12 guests", crew: "4-5 crew", weekly: "€49,000 - €90,000", fitFor: "Stability + value" },
    ],
    pricingNote: "Greek charter VAT at the yacht's certified rate, 13% the statutory ceiling. Gratuity is 10 to 15% of the base, handed to the captain and shared across the crew.",
    itinerary: [
      { day: 1, title: "Embarkation Mykonos · party night Psarou", body: "Board, Nammos dinner pre-booked. Yacht anchors Psarou overnight." },
      { day: 2, title: "Delos · Rineia", body: "Morning at Delos archaeological site. Lunch + swim at Rineia (the wild island beside Delos)." },
      { day: 3, title: "Naxos · St Anna · Mikri Vigla", body: "Long south-coast Naxos swimming day. Dinner at Tobias Halikiopoulos." },
      { day: 4, title: "Folegandros · Chora village", body: "Chora at dusk - one of the Cyclades' best dinner-and-village evenings." },
      { day: 5, title: "Santorini caldera mooring", body: "Sunset at Ammoudi (mooring buoy pre-booked). Dinner at Sunset Ammoudi." },
      { day: 6, title: "Ios · Manganari Bay", body: "Stunning white-sand crescent. Swim, lunch ashore at Sea Satin." },
      { day: 7, title: "Paros · Naoussa", body: "Final evening Naoussa. Mario's or Barbarossa for dinner." },
    ],
    whyGeorgeYachts: [
      "Specialist in 12-guest superyacht chartering. We've placed >40 SOLAS-cap charters since 2022.",
      "Pre-booked priority access to Mykonos Nammos / JackieO + Delos archaeological tour permits.",
      "Multi-yacht flotilla design for groups of 13+ (we run two yachts in parallel formation).",
    ],
    faq: [
      { q: "Can I exceed 12 guests for a single event aboard?", a: "Yes for day events (lunch, sundowner) - day-guests count separately from overnight guests under SOLAS. The 12-cap is for overnight passengers. Birthday dinners with 18 aboard for one evening are normal." },
      { q: "What if my group is 14-16?", a: "Multi-yacht flotilla: two yachts in parallel formation, shared itinerary, alternating dinner host. Common arrangement for milestone events. Each yacht is priced from its own rate card, one price per yacht per week, so the cost is two Index bands side by side rather than a multiple." },
      { q: "How early should I book for peak summer?", a: "The largest yachts commit their July and August weeks close to a year ahead; the 35 to 40 metre band fills through the winter. For a peak week in 2027, the conversation starts in the autumn of 2026." },
    ],
    seoTitle: "Yacht Charter Mykonos for 12 Guests | SOLAS Rule",
    seoDescription: "Yacht charter Mykonos for 12 guests: 35-40m motor yachts EUR 59,900-150,000 a week, superyachts and 23-24m catamarans, Index 2026. The 12-guest rule, explained.",
  },

  {
    slug: "yacht-charter-santorini-couples",
    urlPath: "/yacht-charter-santorini-couples",
    eyebrow: "Santorini · Couples",
    h1: "Santorini Yacht Charter for Couples",
    tagline: "The Santorini caldera evening from a private yacht is among the Mediterranean's defining moments. Here is how to do it right for a couple.",
    quickAnswerQ: "What's the best yacht charter for a couple in Santorini?",
    // 2026-09-07 (plan #10, depth): 453 → ~1,500 words, 72 impressions at
    // position 9.3. The five smallest crewed yachts we represent are named
    // from their own cards, the week is rebuilt on the verified Santorini,
    // Ios, Folegandros, Sifnos and Milos records and the house distance
    // table, and the invented "relationships with the harbour authority"
    // line, the restaurants and the islands without records are gone. The
    // page also answers the "cabin charter santorini" query it draws: we
    // charter the whole yacht, never a cabin.
    quickAnswerA: "A crewed yacht for a couple that includes Santorini starts from EUR 21,000 a week base, about EUR 28,000 all in. For a couple, the smallest fully crewed yachts we represent, three or four cabins for six so the boat is yours: SEA U, a 22 metre Riva with two crew at EUR 21,000 to 24,000 a week; SEA YA, a 20 metre Azimut with three crew at EUR 24,000 to 28,000; MELITI, a 26 metre Garcia sailing yacht at EUR 26,500; Just Marie 2, a Lagoon Seventy 8 at EUR 49,000 to 59,000. All per yacht per week before VAT and APA. The caldera below Oia is 80 to 180 metres deep and no anchor holds there, so the sunset is taken from a mooring buoy at Ammoudi; then the week moves, because Santorini is one night and the empty bays of Ios, Folegandros and Milos are the other six.",
    keyFacts: [
      "The caldera: Ammoudi below Oia is 80 to 180 metres deep, mooring buoys only, excellent shelter in the basin; Vlychada on the south coast is the marina, alongside, 5 to 8 metres for yachts to 60 metres; Akrotiri, 6 to 15 metres over sand, is the anchorage for Red Beach.",
      "Four crewed yachts for two, from each yacht's own rate card: SEA U EUR 21,000 to 24,000, SEA YA EUR 24,000 to 28,000, MELITI EUR 26,500, Just Marie 2 EUR 49,000 to 59,000; per yacht per week before VAT and APA.",
      "Legs from the house distance table: Santorini to Ios 25 nautical miles, Ios to Folegandros 25, Folegandros to Sifnos 45, Sifnos to Milos 25, Milos to Santorini 70. Mykonos is 80 miles north, Alimos 130.",
      "Couples' bays from the verified guides: Manganari on Ios, 4 to 10 metres over sand, protected from the Meltemi; Agios Georgios on Folegandros, solid sand in 4 to 6 metres; Vathy on Sifnos, 3 to 4 metres and the safest harbour on the island; Adamas on Milos, 5 to 10 metres, the reliable lee.",
      "The whole yacht, never a cabin: one price per yacht per week for two, and a couple pays the same card as six guests on the same boat. Four of the 68 enquiries this desk logged since 30 May 2026 were for two guests.",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026 and anchorage guides", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "SEA U, Riva 72, 22m", cabins: "4 cabins, the master yours", crew: "Two crew", weekly: "€21,000 - €24,000 (rate card)", fitFor: "The Riva for two, 25 knots between the islands" },
      { kind: "SEA YA, Azimut, 20.3m", cabins: "3 cabins", crew: "3 crew", weekly: "€24,000 - €28,000 (rate card)", fitFor: "24 knots: Milos to Santorini, 70 miles, in three hours" },
      { kind: "MELITI, Garcia 86 sailing yacht, 26.3m", cabins: "3 cabins", crew: "4 crew", weekly: "€26,500 (rate card)", fitFor: "Sailing into Manganari rather than motoring" },
      { kind: "Just Marie 2, Lagoon Seventy 8, 23.8m", cabins: "3 cabins on two hulls", crew: "4 crew", weekly: "€49,000 - €59,000 (rate card)", fitFor: "The most space per guest we represent" },
    ],
    pricingNote: "One price per yacht per week, before VAT (5.2 to 12% by the yacht's certification), APA (20 to 30% of the base on a catamaran, 30 to 40% on a motor yacht) and a customary 10 to 15% crew gratuity on the base. The caldera mooring buoy is a real constraint in July and August and is arranged ahead through the captain; the fallback is Vlychada alongside or Akrotiri at anchor, both on the Meltemi-shielded south coast.",
    itinerary: [
      { day: 1, title: "Embark Vlychada · Ammoudi at sunset", body: "Board at Vlychada, the marina on the south coast, 5 to 8 metres alongside, and run round to the caldera for the evening: the mooring buoys at Ammoudi below Oia, where the water is 80 to 180 metres deep and no anchor holds. Dinner at the fish tavernas on the quay or on deck as the lights come on up the cliff." },
      { day: 2, title: "Thirassia · Manolas Bay", body: "Across the caldera to Thirassia, mooring buoys again in the caldera depth, good shelter, a village of a few hundred people with two or three tavernas and the stair or the donkey path up to Manolas: the reverse view of Santorini that the crowds never see." },
      { day: 3, title: "Ios · Manganari, 25 miles", body: "North-west in the morning calm to Ios. Manganari on the south coast is a wide sandy bay in 4 to 10 metres, well protected from the Meltemi and open only to the south: the calm night, with the nightlife of Yialos a taxi away for the couple who wants it." },
      { day: 4, title: "Folegandros · Agios Georgios, 25 miles", body: "In settled weather, Agios Georgios on the south-east of Folegandros, solid sand in 4 to 6 metres behind its islet, and the cliff-top Chora for dinner, one of the most romantic villages in Greece. When the Meltemi is up, Vathy on Sifnos instead, 3 to 4 metres over sand and the safest harbour on the island." },
      { day: 5, title: "Sifnos · Vathy, 45 miles", body: "West to Sifnos. Vathy on the south-west coast is 3 to 4 metres over sand with all-round shelter, the reliable bolt-hole; Fikiada next door takes a line ashore for the swim. On a catamaran, the alternative is to stay at Folegandros and skip Milos." },
      { day: 6, title: "Milos · Adamas, 25 miles", body: "Adamas Bay, 5 to 10 metres over mud and sand, the most reliable lee on Milos in the Meltemi and the base for the island: Sarakiniko by car, the south coast by tender in calm water, Provatas at 3 to 6 metres over sand for the afternoon swim." },
      { day: 7, title: "Return Santorini · Akrotiri, 70 miles", body: "The long run back, 70 miles on the house table, done in the morning: about three hours on SEA YA at 24 knots, longer on the sailing yacht, which breaks it at Folegandros. Last night at Akrotiri, 6 to 15 metres over sand with excellent shelter from the north, Red Beach by tender, or alongside at Vlychada; disembark on the morning of day eight." },
    ],
    whyGeorgeYachts: [
      "The caldera buoy is arranged ahead through the captain, and when it cannot be, we say so and the fallback is on the page: Vlychada alongside or Akrotiri at anchor, both on the south coast, not a promise we cannot keep.",
      "The chef is briefed on the two of you before you board: menus by night, the surprise cake, the champagne, what each of you cannot eat; proposals and anniversaries are arranged discreetly.",
      "George is a licensed sailing skipper who has anchored in these bays; the week above is built from the depths and shelter in our own anchorage guides and the distances in the house table, and it changes with the wind.",
    ],
    faq: [
      { q: "Should we stay only in Santorini or hop?", a: "Hop. Santorini is one night, two at most: the caldera at sunset from a buoy at Ammoudi, and Thirassia across the water for the reverse view. The caldera is 80 to 180 metres deep and no anchor holds there, so the yacht cannot simply linger, and the empty bays are elsewhere: Manganari on Ios 25 miles away, Agios Georgios on Folegandros, Adamas on Milos. The event is the evening; the week happens on the move." },
      { q: "Can I book a cabin on a yacht in Santorini?", a: "Not with us. We charter the whole yacht, fully crewed, one price per yacht per week, and the two of you are the only guests on board. By-the-cabin trips exist in Santorini on other operators' boats and are a different product; if that is what you want we will say so rather than sell you the wrong week. A couple on SEA U has the whole boat from EUR 21,000 a week." },
      { q: "How much does a Santorini yacht charter for a couple cost?", a: "Per yacht per week before VAT and APA, from each yacht's own rate card: SEA U EUR 21,000 to 24,000, SEA YA EUR 24,000 to 28,000, MELITI EUR 26,500, Just Marie 2 EUR 49,000 to 59,000. Add VAT at 5.2 to 12% by certification, APA of 20 to 30% on a catamaran or 30 to 40% on a motor yacht, and a customary 10 to 15% crew gratuity on the base. A couple pays the same card as six guests on the same boat; the saving is in the smaller boat. A Santorini start adds the yacht's delivery from Athens on its own line, 130 miles on the house table." },
      { q: "How early should we book the caldera mooring?", a: "The buoy at Ammoudi is arranged ahead through the captain and in July and August that means weeks, not days; the yacht is booked six to twelve months ahead in those months on the Greek Charter Index. Less notice means the south coast instead, Vlychada alongside or Akrotiri at anchor in 6 to 15 metres over sand, still Santorini, less photographed. In June and September the buoy is easier and the shoulder months price 15 to 25% below peak." },
      { q: "Can the yacht arrange a proposal setup?", a: "Yes. Flowers on board, a photographer at the anchorage, the chef's cake, the champagne, and the buoy at Ammoudi at the hour the light is right. Brief George three weeks ahead with the specifics and tell nobody else; the crew are good at secrets." },
      { q: "Is a day charter in Santorini the same thing?", a: "No. Day boats round the caldera are a different product on other operators' boats. We write weeks, fully crewed, one price per yacht per week, and the five-night Saronic week from Athens is the shortest programme this house runs; Santorini is a night inside a Cyclades week, not a day trip from a hotel." },
      { q: "Does the yacht come with a chef?", a: "Every yacht above carries one: a cook aboard SEA U, a chef on SEA YA, MELITI and Just Marie 2. The chef is briefed on the two of you before you board and provisions at Vlychada, Ios or Adamas as the week goes; the food is paid from the APA at cost and reconciled at the end." },
      { q: "When is the best time for a couple in Santorini?", a: "Late May, June and September: the caldera without the August crowds, the Meltemi softer, the buoy easier, and the shoulder months 15 to 25% below peak on the Greek Charter Index with three to four months of lead time rather than a year. July and August are the wind and the crowds, and the itinerary above is built so that every night has a lee." },
    ],
    seoTitle: "Santorini Yacht Charter for Couples | Itinerary",
    seoDescription: "Yacht charter Santorini for couples: 22-25m motor yachts EUR 21,000-47,500 a week, crewed catamarans from 17,000, Index 2026. Caldera at sunset, Cyclades after.",
  },

  {
    slug: "yacht-charter-greece-under-50000",
    urlPath: "/yacht-charter-greece-under-50000",
    eyebrow: "Under €50k base",
    h1: "Greek Yacht Charter Under €50,000 per Week",
    tagline: "The honest landscape of Greek charters at the sub-€50k base-rate band. What you get, what you do not, where the value sits.",
    quickAnswerQ: "What can I charter in Greece for under €50,000 per week?",
    quickAnswerA: "Under EUR 50,000 base the Index lists crewed catamarans from EUR 17,000 and motor yachts from EUR 17,500 a week. Under EUR 50,000 net base the Greek Charter Index 2026 lists an 18 to 25 metre motor yacht at EUR 17,500 to 47,500 a week, a 24 to 31 metre sailing yacht at 24,000 to 55,000, a 12 to 19 metre sailing catamaran at 17,000 to 48,000 and a 20 to 22 metre sailing catamaran at 31,500 to 43,500. Add APA of 20 to 40% by type, Greek VAT at the certified rate (5.2 to 12%, 13% the ceiling) and a 10 to 15% gratuity on the base; the calculator on this site gives the all-in figure.",
    yachtRecs: [
      { kind: "Motor yacht 18-24m", cabins: "3-4 cabins, 6-8 guests", crew: "3-4 crew", weekly: "€17,500 - €47,500 (Greek Charter Index 2026)", fitFor: "Smaller parties, shoulder season" },
      { kind: "Sailing yacht 24-31m", cabins: "3-4 cabins, 6-8 guests", crew: "3-5 crew", weekly: "€24,000 - €49,000", fitFor: "Sailing experience + better value/length" },
      { kind: "Sailing catamaran 12-19m", cabins: "4 cabins, 8 guests", crew: "2-3 crew", weekly: "€17,000 - €48,000", fitFor: "Stability, shallow draft, families" },
    ],
    pricingNote: "One price per yacht per week, fully crewed. All in: base plus APA and VAT at the certified rate; the gratuity, 10 to 15 percent of the base, is separate. The calculator on this site does the arithmetic.",
    itinerary: [
      { day: 1, title: "Embark Athens · Athens Riviera evening", body: "Alimos to Cape Sounion. Sunset dinner aboard with Poseidon Temple view." },
      { day: 2, title: "Kea · Vourkari", body: "Quiet Cyclades intro - Kea is overlooked. Excellent tavernas." },
      { day: 3, title: "Kythnos · Kolona beach", body: "Twin-bay beach formation. Photogenic, near-empty." },
      { day: 4, title: "Serifos · Livadi", body: "Authentic village, donkey path to Chora, fresh fish." },
      { day: 5, title: "Sifnos · pottery and cuisine", body: "Greece's culinary island. Two pottery towns, exceptional tavernas." },
      { day: 6, title: "Milos · Sarakiniko + Kleftiko", body: "Iconic white-volcanic-rock anchorages. Lunch ashore at Pollonia." },
      { day: 7, title: "Return Athens · disembark", body: "Long final passage. Disembark Alimos 09:00 Day 8." },
    ],
    whyGeorgeYachts: [
      "Real yachts in the EUR 17,000 to 50,000 band on the Index, and no pressure up-market: the right catamaran at 27,500 is a better week than the wrong motor yacht at 60,000.",
      "Greek-flagged yachts under MYBA contract for full transparency at every price point.",
      "Athens-based crew network keeps delivery fees minimal on this budget tier.",
    ],
    faq: [
      { q: "What yachts are NOT available under €50k base?", a: "40m+ motor yachts in peak July-August. Performance superyachts. Some headline-name yachts. Most of the rest of the fleet is reachable, especially in June or September." },
      { q: "Can I get a Mykonos / Santorini itinerary under €50k?", a: "Yes in June or September, and often in peak too on a catamaran: the Index bands hold across the season, with peak weeks at the high end of each band and shoulder weeks at the low end." },
      { q: "Does cheaper mean worse?", a: "Not at this band. The yachts between EUR 17,500 and 50,000 a week are fully crewed, on MYBA-standard contracts, with the same safety regime as the rest of the fleet. The differences against the 100,000-plus bands are amenity depth (smaller spaces, fewer water toys, simpler chef briefs), not safety or core service." },
    ],
    seoTitle: "Greek Yacht Charter Under €50,000 a Week",
    seoDescription: "Fully crewed Greek yacht charter under EUR 50,000 a week: 18-24m motor yachts from 17,500, sailing yachts from 24,000, catamarans from 17,000 on the Index 2026.",
  },

  {
    slug: "yacht-charter-greece-under-100000",
    urlPath: "/yacht-charter-greece-under-100000",
    eyebrow: "Under €100k base",
    h1: "Greek Yacht Charter Under €100,000 per Week",
    // 2026-09-06 (plan items 10 and 13, US first). Search Console: the
    // page answers an American AI-agent query verbatim, "what companies
    // should I consider for a motor yacht charter in Greece, 3 or 4
    // couples for a week, total budget around 100,000 dollars including
    // crew and costs", at position 1.3, and it answered with figures
    // that were not ours: "150+ yachts", "Q1 closed ~78%", price bands
    // that matched no Index row, and gulets the fleet does not carry.
    // Every number below is a Greek Charter Index 2026 band; the USD
    // line is arithmetic on those bands, not a quote.
    tagline: "The band where three or four couples charter a fully crewed yacht for the week: motor yacht, power catamaran or sailing catamaran, priced from the Greek Charter Index 2026 of George Yachts Brokerage House.",
    quickAnswerQ: "What does a Greek yacht charter under €100,000 a week buy, fully crewed?",
    quickAnswerA: "Under EUR 100,000 base the Index lists 26 to 31 metre motor yachts and 20 to 24 metre catamarans, from EUR 33,000 a week. Under EUR 100,000 net base, the Greek Charter Index 2026 lists a 26 to 31 metre motor yacht at EUR 35,900 to 75,000 a week, a 20 to 22 metre power catamaran at 33,000 to 69,000, a 23 to 24 metre sailing catamaran at 54,900 to 90,000 and a 24 to 31 metre sailing yacht at 24,000 to 55,000. Add APA of 20 to 40% by type, VAT at the yacht's certified rate (5.2 to 12%, 13% the ceiling) and a 10 to 15% gratuity on the base. For three or four couples with USD 100,000 all-in, the base to shop is about EUR 55,000 to 60,000.",
    keyFacts: [
      "Motor yacht 26 to 31 m: EUR 35,900 to 75,000 net base per week on the Index 2026",
      "Power catamaran 20 to 22 m: EUR 33,000 to 69,000; sailing catamaran 23 to 24 m: EUR 54,900 to 90,000",
      "Sailing yacht 24 to 31 m: EUR 24,000 to 55,000",
      "All-in for the week: base plus APA 20 to 40%, VAT 5.2 to 12% by certification, gratuity 10 to 15% of base",
      "USD 100,000 all-in for three or four couples: shop a net base of about EUR 55,000 to 60,000",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "Motor yacht 26-31m", cabins: "4-5 cabins, 8-10 guests", crew: "4-6 crew", weekly: "€35,900 - €75,000 (Greek Charter Index 2026)", fitFor: "Three or four couples, short passages, stabilisers at anchor" },
      { kind: "Power catamaran 20-22m", cabins: "4-5 cabins, 8-10 guests", crew: "3-4 crew", weekly: "€34,000 - €69,000", fitFor: "Volume and shallow draft; the sandy south-coast bays" },
      { kind: "Sailing catamaran 23-24m", cabins: "4-6 cabins, 8-12 guests", crew: "3-5 crew", weekly: "€56,000 - €90,000", fitFor: "Two families or six couples living outside" },
      { kind: "Sailing yacht 24-31m", cabins: "3-4 cabins, 6-8 guests", crew: "3-5 crew", weekly: "€24,000 - €49,000", fitFor: "Guests who came for the sailing" },
    ],
    pricingNote: "One price per yacht per week, fully crewed. Figures are net base from the Greek Charter Index 2026; VAT, APA and gratuity are itemised before signature.",
    itinerary: [
      { day: 1, title: "Embark Mykonos · Ornos", body: "Welcome aboard. Mykonos sunset at anchor in Ornos or Psarou." },
      { day: 2, title: "Delos + Tinos", body: "Morning archaeology. Tinos food evening at Itan Ena Mikro Karavi." },
      { day: 3, title: "Naxos · Mikri Vigla", body: "South-coast Naxos. Family-friendly white-sand swimming." },
      { day: 4, title: "Schinoussa / Iraklia", body: "Empty-anchorage day. Pure Greek-summer reset." },
      { day: 5, title: "Paros + Antiparos channel", body: "Naoussa village evening. Day cruise through the Antiparos channel." },
      { day: 6, title: "Sifnos · culinary day", body: "Lunch + dinner ashore at Greece's food island." },
      { day: 7, title: "Serifos · Kolona · return Athens", body: "Final swim, long passage, disembark Athens Day 8." },
    ],
    whyGeorgeYachts: [
      "Every yacht in this band is priced from its current rate card on the Greek Charter Index, so the shortlist you receive carries the same numbers this page does.",
      "A US company (Wyoming) with its broker in Athens: MYBA-standard contract, the week fully crewed by definition, VAT and APA itemised before signature.",
      "Captain matched to the party, not to the calendar: three or four couples, a family with children and a corporate group get different boats at the same budget.",
    ],
    faq: [
      { q: "What's the difference vs a €60k charter?", a: "At EUR 60,000 net base the Index puts you at the top of the 26 to 31 metre motor band or in a 20 to 22 metre power catamaran; at EUR 100,000 you are inside the 35 to 40 metre motor band (EUR 59,900 to 150,000) or the 23 to 24 metre catamarans. The step buys a fifth cabin, one or two more crew, a fuller toy inventory and, on the motor yachts, stabilisers at anchor as well as under way." },
      { q: "Which yachts should three or four couples with USD 100,000 all-in consider?", a: "Take USD 100,000 as roughly EUR 92,000 at 2026 rates. With APA of about 30%, VAT at 12% and a 12% gratuity on top of the base, the base to shop is EUR 55,000 to 60,000. On the Index that is a 26 to 31 metre motor yacht (EUR 35,900 to 75,000) with four cabins, or a 20 to 22 metre power catamaran (EUR 33,000 to 69,000) with four or five. Send the brief with the dates and the couples; the shortlist names the yachts." },
      { q: "Can I see actual yacht specs before deciding?", a: "Yes. The brief comes back within two hours in season with a shortlist of three to six named yachts, each with deck plans, photographs and the current rate card, and the calculator on this site turns any base rate into an all-in figure for the week." },
      { q: "Is July still available in this band?", a: "July and August weeks in this band are confirmed six to twelve months ahead, and the 2027 rate cards open through the autumn of 2026. A brief sent now for next summer sees the whole band; a brief sent in May sees what is left." },
    ],
    seoTitle: "Greek Yacht Charter Under €100,000 a Week",
    seoDescription: "Fully crewed Greek yacht charter under EUR 100,000 a week: 26-31m motor yachts EUR 35,900-75,000, power catamarans 33,000-69,000, sailing catamarans to 90,000.",
  },

  {
    slug: "yacht-charter-greece-family-with-children",
    urlPath: "/yacht-charter-greece-family-with-children",
    updatedOn: "2026-12-17",
    eyebrow: "Family · Children",
    // 2026-08-22, ίδιο σύμπλεγμα. Ο οδηγός είναι το άρθρο (θέση 4,5), η
    // επιλογή σκαφών είναι το /best-yachts-greece-families-children. Αυτή
    // εδώ είναι ΤΟ ΚΛΕΙΣΙΜΟ: η εβδομάδα, τι κοστίζει, τι περιλαμβάνεται.
    h1: "Booking a Family Week in Greece: What It Costs, What Is Included",
    tagline: "The yachts, anchorages, and crew profiles that actually work for families with kids.",
    // 2026-09-06 (plan #10, depth): 391 → ~1,500 words of checkable facts.
    // Itinerary rebuilt on the verified Corfu, Paxos and Antipaxos anchorage
    // records (depths, holding, shelter) and the house distance table; the
    // old one sent a family Ithaca → Corfu (95 miles) on the last day. Rates
    // = Greek Charter Index 2026, desk counts = the Helm log since 30 May.
    quickAnswerQ: "Which yacht works for a family with young children in Greece?",
    quickAnswerA: "A crewed family week in Greece starts from EUR 17,000 per yacht on a catamaran, about EUR 22,000 all in, in the Ionian for children under 10. A crewed catamaran or a motor yacht with stabilisers, in the Ionian if the children are ten or under. A catamaran barely rolls at anchor, draws little, and noses into the sandy bays of Paxos and Antipaxos where the water is four to ten metres deep; a 35 to 40 metre motor yacht wins on space, water toys and a larger crew. On the Greek Charter Index 2026 a fully crewed sailing catamaran for eight guests starts at EUR 17,000 a week, a power catamaran of 23 to 24 metres runs EUR 49,000 to 90,000, per yacht per week before VAT and APA.",
    keyFacts: [
      "Fully crewed week for a family of eight: from EUR 17,000 on a 15 metre sailing catamaran; EUR 49,000 to 90,000 on a 23 to 24 metre power catamaran (Greek Charter Index 2026).",
      "The Ionian is sheltered from the Meltemi, the summer north wind that blows hardest through the central Cyclades in the afternoons.",
      "Longest legs of the family loop below: Corfu to Paxos and back, about 35 nautical miles each, both in the morning. Every other passage is under 20.",
      "Children's swimming: Antipaxos Voutoumi 5 to 10 metres over sand, Paxos Lakka 3 to 4 metres over sand, both from the verified anchorage guide.",
      "Children count as guests. Under Greek law (law 4926/2022), babies under one year old do not count as passengers; all other children count as normal, a baby who turns one before the charter included, and we confirm it against your yacht's licence.",
      "Life jackets for children: under the MYBA contract the owner must deliver the yacht with them when there are children in your party, so we declare the ages in advance.",
    ],
    // Rates from the Index; depths, holding and shelter from the anchorage
    // guides; children and life jackets from law 4926/2022 and the MYBA form (2025).
    evidence: { label: "George Yachts Greek Charter Index 2026 and anchorage guides; law 4926/2022 and the MYBA form for children on board", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "Power catamaran 23-24m", cabins: "5-6 cabins", crew: "4-5 crew", weekly: "€49,000 - €90,000 (Greek Charter Index 2026)", fitFor: "Very little roll, shallow draft, calm beaches" },
      { kind: "Sailing catamaran 20-22m", cabins: "4-5 cabins", crew: "3-4 crew", weekly: "€31,500 - €43,500 (Greek Charter Index 2026)", fitFor: "Two families, deck space, the Ionian at sailing pace" },
      { kind: "Motor yacht 35-40m with stabilisers", cabins: "4-5 cabins", crew: "5-7 crew", weekly: "€59,900 - €150,000 (Greek Charter Index 2026)", fitFor: "Space, toys, children's programme" },
      { kind: "Sailing catamaran 12-16m", cabins: "4 cabins", crew: "2-3 crew", weekly: "€17,000 - €22,000 (Greek Charter Index 2026)", fitFor: "One family, lower budget, family-friendly pace" },
    ],
    pricingNote: "Every figure is per yacht per week, one price for the whole family, before VAT (5.2 to 12% by the yacht's certification), APA (20 to 30% of the base on a catamaran, 30 to 40% on a motor yacht) and a customary 10 to 15% crew gratuity on the base. Put the children's ages next to the water toys in your brief: age limits differ by toy and by yacht, and we ask before you choose.",
    itinerary: [
      { day: 1, title: "Embark Corfu · Agni Bay", body: "Board in Corfu Town and run a few miles up the north-east coast to Agni, 5 to 10 metres over sand with excellent shelter. Three waterfront tavernas in one small bay; the children swim off the stern before dinner and nobody has done a passage yet." },
      { day: 2, title: "Kassiopi · the castle harbour", body: "A short hop to Kassiopi, Corfu's most visited charter anchorage: 6 to 12 metres, good holding on sand, deeply protected from every direction. Castle ruins for the older children, beaches and water sports for the younger ones, a village evening ashore." },
      { day: 3, title: "Paxos · Lakka", body: "The longest leg of the week, about 35 nautical miles south from Corfu, done in the morning calm. Lakka is 3 to 4 metres over sand and sheltered from everything but northerlies: a picture-perfect village, walking trails and swimming beaches a tender's length from the boat." },
      { day: 4, title: "Antipaxos · Voutoumi, overnight Gaios", body: "Voutoumi is the family beach of the Ionian: 5 to 10 metres over sand, generally good holding, in settled weather with a north-westerly. When the wind goes south the crew move the few miles to Port Gaios, 6 to 8 metres in the channel and protected by St Nicholas island, for the night." },
      { day: 5, title: "Paxos south · Mongonisi", body: "Three to six metres over mud with good shelter, the quiet southern bay of Paxos. A no-passage day: paddleboards, the tender to Vrika on Antipaxos if the sea is flat (4 to 8 metres over sand), an early dinner in Gaios." },
      { day: 6, title: "Back north · Kassiopi or Agni", body: "The return leg to Corfu's north-east coast, about 35 miles, again in the morning. Second night at whichever of Agni or Kassiopi the family preferred; both are all-weather anchorages, which is why we send families here and not into the Meltemi." },
      { day: 7, title: "Erikoussa day cruise · disembark Corfu", body: "If the weather is settled, a 12 mile run to Erikoussa in the Diapontia islands, 6 to 12 metres over sand, one village, one beach taverna, almost no other visitors. Back to Corfu Town for the final night on board; disembark on the morning of day eight." },
    ],
    whyGeorgeYachts: [
      "We recommend the Ionian for children of ten and under even when the family arrived wanting the Mykonos photograph, and we say why: shelter from the Meltemi, most passages under 20 miles, sandy bays in three to ten metres.",
      "The chef brief is written for the family: children's menus, allergies, snack timing around naps, and, when you tell us their ages at the start, a yacht chosen with them in mind.",
      "George worked on sailing yachts in the Ionian early in his career; the itinerary above is built from the depths and shelter in our own anchorage guides, not from a brochure.",
    ],
    faq: [
      { q: "Cyclades or Ionian for a family with a 6-year-old?", a: "Ionian. It is sheltered from the Meltemi, the north wind that blows hardest through the central Cyclades on summer afternoons, the passages between Corfu, Paxos and Antipaxos are short, and the anchorages are sand in three to ten metres with village tavernas ashore. The Cyclades reward older children who enjoy a breezy sail; for a six-year-old the Ionian is the calmer week, and the same yacht carries the same rate card to either." },
      { q: "How much does a family yacht charter in Greece cost for a week?", a: "On the Greek Charter Index 2026, per yacht per week before VAT and APA: a fully crewed sailing catamaran from EUR 17,000 at 15 metres, EUR 18,900 to 48,000 at 16 to 19 metres, EUR 31,500 to 43,500 at 20 to 22 metres; a power catamaran of 23 to 24 metres EUR 49,000 to 90,000; a motor yacht of 35 to 40 metres with stabilisers EUR 59,900 to 150,000. Add VAT at 5.2 to 12% by certification, APA of 20 to 30% on a catamaran or 30 to 40% on a motor yacht, and a customary 10 to 15% gratuity on the base. A EUR 20,000 base catamaran week lands around EUR 25,000 to 28,500 all-in before gratuity." },
      { q: "Catamaran or motor yacht for children?", a: `A catamaran for most families: it barely rolls at anchor, so children sleep through the night and through anchor moves, it draws little, so it anchors close to sandy beaches, and its deck space is level. A motor yacht with stabilisers is the choice when the family wants more cabins, a larger crew, and a full inventory of water toys, and can carry the fuel in the APA. Of the ${FLEET_COUNT} yachts we represent, ${CATAMARAN_COUNT} are catamarans.` },
      { q: "What is included in the price, and what is not?", a: "The base rate includes the yacht and the full crew for the week. It does not include VAT, or the APA, the Advance Provisioning Allowance, which pays for food, drink, fuel, harbour fees and consumables at cost and is reconciled at the end. Crew gratuity is customary and separate. Water toys carried by the yacht are included; toys hired in for the children are priced on request." },
      { q: "Can the crew handle infant routines?", a: "Yes. The crew comes with the yacht, so tell George about the baby at the start, before he proposes one, and he chooses the yacht with your baby in mind. Nap times, the baby's food and the children's menu then go on the preference sheet, together with a high chair or a travel cot if you need one. The crew help gladly, while the children stay in your care. If you bring a nanny, she counts as a guest and needs a berth of her own." },
      { q: "What if a child gets seasick?", a: "Choose the hull for it. A catamaran barely rolls to begin with, and a motor yacht with gyroscopic stabilisers takes most of the roll out at anchor as well as under way. Then let the itinerary do the rest: in the Ionian the passages are short and mostly in the morning calm, and the longest leg of the loop above is 35 miles." },
      { q: "How far in advance should a family book for the school holidays?", a: "For July and August, six to twelve months ahead on the Greek Charter Index, and the five and six cabin catamarans go first because there are fewer of them. If your dates are fixed to the school calendar, treat any available family yacht as a same-week decision. Of the requests this house received between June and November 2026 that named dates, 60 percent were already for 2027." },
      { q: "What is the right age to take children on a crewed yacht?", a: "Any age, once the yacht and the crew know what to expect. Babies under one year old do not count as passengers under Greek law (law 4926/2022); every other child counts as a guest, and the owner must have life jackets for children on board when you declare them. Under five, ask for safety netting, which some yachts carry, and the day is planned around naps; five to twelve is the golden age, with swimming, tenders and beaches; teenagers want the toys and the Cyclades. Tell us the ages and we choose the yacht and the sea for them, not the other way round." },
    ],
    seoTitle: "Booking a Family Charter Week in Greece: Cost and Inclusions",
    seoDescription: "Yachts, anchorages, crew profiles that work for families with kids. Catamaran vs motor yacht. Ionian vs Cyclades for ages. Family-tested by George Yachts.",
  },

  {
    slug: "yacht-charter-ionian-2-weeks",
    urlPath: "/yacht-charter-ionian-2-weeks",
    eyebrow: "Ionian · 2 weeks",
    h1: "Ionian Yacht Charter for 2 Weeks",
    tagline: "Fourteen days unlocks the full Ionian: Corfu in the north to Zakynthos in the south, with proper time on each island.",
    quickAnswerQ: "Is 2 weeks enough for a full Ionian yacht charter?",
    // 2026-09-07 (plan #10, depth): 560 → ~1,600 words, 86 impressions at
    // position 8.4. The fourteen nights are rebuilt on the verified Ionian
    // anchorage records and the house distance table, Corfu to Lefkada one
    // way; the invented "Lefkada base partnerships" and "we know which
    // captains" lines, the restaurants and the places we hold no record for
    // are gone. Named yachts from their own listings.
    quickAnswerA: "Two weeks in the Ionian on a crewed yacht costs from about EUR 44,000 all in, 2 weekly cards from EUR 17,000 base each. Two weeks is the right length for the whole Ionian, Corfu to Zakynthos, because the chain is about 150 nautical miles end to end on our distance table and one week only covers half of it. The natural shape is one way: Corfu, Paxos and Antipaxos in the first week, Lefkada, Meganisi, Ithaca, Kefalonia and Zakynthos in the second, ending at Lefkada, with the yacht's return to Corfu on the delivery line. Pricing is per yacht per week from the Greek Charter Index 2026 and a two-week charter is two weeks of the same rate card; in the shoulder months an owner sometimes softens the second week, and that is asked for, never assumed. The hull for these three-to-ten-metre bays is a catamaran: ARIVA, a Fountaine Pajot Power 67 with five cabins for ten, is based in Corfu on her own listing at EUR 34,000 to 48,000 a week.",
    keyFacts: [
      "The chain on the house distance table: Corfu to Paxos 35 nautical miles, Paxos to Lefkada 50, Lefkada to Ithaca 20, Ithaca to Kefalonia 10, Kefalonia to Zakynthos 35, Corfu to Lefkada 80. Two weeks lets every leg be a morning.",
      "Two weeks are two weeks on the same rate card: a 16 to 19 metre sailing catamaran EUR 18,900 to 48,000 a week, a 20 to 22 metre EUR 31,500 to 43,500, a 26 to 31 metre motor yacht EUR 35,900 to 75,000, per yacht before VAT and APA (Greek Charter Index 2026).",
      "All-weather holes from the verified guides: Vlicho Bay on Lefkada, 5 to 7 metres over mud, the safest anchorage in the Ionian; Kassiopi on Corfu and Gaios on Paxos, protected from every direction; Fiskardo on Kefalonia, all-round shelter.",
      "Based in the Ionian on her own listing: ARIVA, Fountaine Pajot Power 67, five cabins, ten guests, four crew, from Corfu, EUR 34,000 to 48,000 a week.",
      "The Meltemi never reaches the Ionian; the summer wind is the north-westerly afternoon sea breeze, and the passages are done before it builds. One in six enquiries on this desk in 2026 came from a family.",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026 and anchorage guides", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "ARIVA, Fountaine Pajot Power 67, based in Corfu", cabins: "5 cabins, 10 guests", crew: "4 crew", weekly: "€34,000 - €48,000 a week (rate card)", fitFor: "The Ionian catamaran that is already there" },
      { kind: "Sailing catamaran 16-22m", cabins: "4-5 cabins", crew: "2-4 crew", weekly: "€18,900 - €48,000 a week (Greek Charter Index 2026)", fitFor: "Shallow draft for the three-metre bays, a lower APA over fourteen days" },
      { kind: "Motor yacht 26-31m", cabins: "4-5 cabins", crew: "4-6 crew", weekly: "€35,900 - €75,000 a week (Greek Charter Index 2026)", fitFor: "Full Ionian comfort over 14 days, the 50 mile leg in two hours" },
      { kind: "Sailing yacht 24-31m", cabins: "4 cabins", crew: "3-4 crew", weekly: "€24,000 - €49,000 a week (Greek Charter Index 2026)", fitFor: "MELITI, Gigreca, Aizu: the Ionian is sailing water" },
    ],
    pricingNote: "Two weeks are two weeks on the same rate card, one price per yacht per week. In the shoulder months the second week is sometimes softened by the owner; it is asked for, never assumed. On top: VAT at 5.2 to 12% by the yacht's certification, APA of 20 to 30% on a catamaran or 30 to 40% on a motor yacht for the fortnight, a customary 10 to 15% crew gratuity on the base, and the yacht's return to Corfu on the delivery line if the charter ends at Lefkada.",
    itinerary: [
      { day: 1, title: "Embark Corfu · Agni Bay", body: "Board in Corfu Town and run up the north-east coast to Agni, 5 to 10 metres over sand with excellent shelter and three waterfront tavernas in one small bay. No passage on the first evening." },
      { day: 2, title: "Kassiopi", body: "A short hop to Kassiopi, 6 to 12 metres over sand, deeply protected from every direction, the castle ruins above the village. In settled weather the morning goes to Erikoussa, twelve miles north-west, 6 to 12 metres over sand and one village." },
      { day: 3, title: "Paxos · Lakka, 35 miles", body: "The longest leg of the first week, south to Paxos in the morning calm. Lakka is 3 to 4 metres over sand, sheltered from everything but northerlies, the village a tender's length away." },
      { day: 4, title: "Antipaxos · Voutoumi, overnight Gaios", body: "Voutoumi, 5 to 10 metres over sand, and Vrika, 4 to 8, for the day in settled weather; the night in Port Gaios, 6 to 8 metres in the channel behind St Nicholas island." },
      { day: 5, title: "Paxos · Mongonisi", body: "A no-passage day: Mongonisi, 3 to 6 metres over mud with good shelter, the quiet southern bay, and Gaios again for dinner." },
      { day: 6, title: "Lefkada · Vlicho Bay, 50 miles", body: "The one long leg, 50 miles south, done early: about two hours on a motor yacht at 25 knots, a full morning on a catamaran. Vlicho Bay is 5 to 7 metres over mud with excellent holding and protection from every direction, the safest anchorage in the Ionian; Nidri next door has full services and fuel." },
      { day: 7, title: "Meganisi · Atheni", body: "Across the channel to Meganisi. Atheni on the north-east coast, 5 to 6 metres over sand, good in all but a strong north-easterly, quay for ten to twelve yachts or a line ashore off the beach; Vathi for the tavernas." },
      { day: 8, title: "Kalamos · Port Kalamos", body: "The green, quiet island of the inner Ionian. Port Kalamos, 2.5 to 4 metres over mud and weed with good holding, room for about thirty yachts, good in all but an easterly; Port Leone, the abandoned village, 6 to 7 metres with a line ashore, for the swim." },
      { day: 9, title: "Ithaca · Vathy, 20 miles from Lefkada", body: "Vathy, 3.5 to 4 metres at the quay or the anchorage off the town with good holding; the Aetos coves on the same coast, around 10 metres over sand and weed with excellent holding, for the swim and the quiet night." },
      { day: 10, title: "Kefalonia · Fiskardo, 10 miles", body: "Fiskardo, 8 to 15 metres over sand and weed with all-round shelter, the prettiest harbour on Kefalonia and crowded in August, a second anchoring attempt often helping. Kioni on Ithaca, sheltered from all but the rare east-south-easterly, is the alternative." },
      { day: 11, title: "Kefalonia · Argostoli or Sami", body: "Down the coast: Sami Bay, 10 to 20 metres with good holding, sheltered from north to west, the gateway to the Melissani and Drogarati caves; or Argostoli outer bay, 8 to 15 metres over mud with very good holding, the capital for provisioning." },
      { day: 12, title: "Zakynthos · Navagio in the morning, 35 miles", body: "South to Zakynthos early. Navagio is a fair-weather morning anchorage, left as soon as the wind picks up; Porto Vromi on the same coast, 10 to 15 metres, takes a mooring buoy or a tripline over a foul bottom. The night in the port of Zakynthos, the best shelter on the island, minding the Dimitris reef." },
      { day: 13, title: "Kefalonia · Fiskardo, 35 miles", body: "Back north in the morning to Fiskardo or Argostoli, the last Kefalonia night, the caves or the capital for the party that missed them." },
      { day: 14, title: "Lefkada · Sivota, 25 miles, disembark Nidri", body: "The final run to Lefkada. Sivota, 5 to 10 metres over mud in a well-sheltered inlet, the taverna night, katabatic gusts after dark expected; disembark at Nidri on the morning of day fifteen. The yacht returns to Corfu on the delivery line, or the whole fortnight loops from Lefkada instead." },
    ],
    whyGeorgeYachts: [
      "The fourteen nights above are built from our own anchorage guides, depths and shelter included, and the distances from the house table; a captain who has anchored in these bays reads it before you do.",
      "The second week is asked of the owner directly and the answer is in the proposal, not in a promise; the delivery back to Corfu is quoted on its own line, never hidden in the week.",
      "One person from the first message to disembarkation, and every document through The Cabin, our guest portal, for a fortnight that changes with the weather rather than with a brochure.",
    ],
    faq: [
      { q: "Is 2 weeks too much yacht?", a: "Not in the Ionian. Corfu to Zakynthos is about 150 nautical miles along the chain on our distance table with seven islands and the Diapontia in between, and the anchorages above are all different: sand in three metres at Lakka, mud in five at Vlicho, the caldera-like shelter of Fiskardo. One week is the compressed version, Corfu and Paxos or Lefkada and Ithaca; two weeks is the whole chain with a rest day where you want it." },
      { q: "How much does a two-week Ionian charter cost?", a: "Two weeks of the same rate card, per yacht per week before VAT and APA: ARIVA EUR 34,000 to 48,000 a week from her own card; on the Greek Charter Index 2026 a 16 to 19 metre sailing catamaran EUR 18,900 to 48,000, a 20 to 22 metre EUR 31,500 to 43,500, a 26 to 31 metre motor yacht EUR 35,900 to 75,000, a 24 to 31 metre sailing yacht EUR 24,000 to 55,000. Add VAT at 5.2 to 12% by certification, APA of 20 to 30% on a catamaran or 30 to 40% on a motor yacht, a customary 10 to 15% crew gratuity on the base, and the delivery back to Corfu if the charter ends at Lefkada." },
      { q: "Can we split: 1 week Ionian, 1 week Cyclades?", a: "Possible, and it costs the passage: the yacht moves from the Ionian round the Peloponnese to the Saronic or the Cyclades, quoted per yacht on the delivery line, and the days it takes are days of your week. The clean version is one sea per charter and the other next year, or a fortnight from Athens that does the Saronic and the western Cyclades without a delivery at all." },
      { q: "What about provisioning over 14 days?", a: "The chef re-provisions at Nidri on Lefkada, which has full services and fuel, or at Argostoli on Kefalonia, and fresh fish comes from the villages along the way. Wine and spirits are stocked on the initial APA and topped up mid-charter; the APA is reconciled at the end, and on a catamaran it runs 20 to 30% of the base." },
      { q: "Catamaran or motor yacht for two weeks in the Ionian?", a: "The catamaran for the bays: Lakka, Mongonisi and Port Kalamos are three to four metres, and a catamaran lies in them where a motor yacht anchors outside; its APA over a fortnight is 20 to 30% of the base against 30 to 40%. The motor yacht for the 50 mile leg and the interior volume. ARIVA, a power catamaran based in Corfu, is the compromise the Ionian was built for." },
      { q: "Corfu to Lefkada one way, or a loop?", a: "One way south is the natural shape, because Corfu to Lefkada is 80 miles and the return would cost the last two days; the yacht goes home on the delivery line. A loop from Lefkada, north to Paxos and back, or south to Kefalonia and Zakynthos and back, avoids the delivery and drops Corfu. Both are the same rate card; we write whichever fits the flights." },
      { q: "When is the best time for two weeks in the Ionian?", a: "June and September, when the bays are quiet and the shoulder months price 15 to 25% below peak on the Greek Charter Index with three to four months of lead time rather than a year. July and August are the crowds at Fiskardo and Gaios, never the wind: the Meltemi does not reach here." },
      { q: "How far ahead should we book a two-week Ionian charter?", a: "Six to twelve months for July and August, three to four for the shoulder, and earlier than a one-week party because a fortnight blocks two of the owner's weeks. On this desk, 26 of the 57 dated enquiries received between 30 May and 6 September 2026 were already for 2027." },
    ],
    seoTitle: "Ionian Yacht Charter for 2 Weeks | 14-Day Plan",
    seoDescription: "Full Ionian charter, 14 days: Corfu to Zakynthos, Diapontia to Meganisi. Real pricing, sample itinerary, why 2 weeks beats 1. From George Yachts.",
  },

  {
    slug: "yacht-charter-athens-to-mykonos",
    urlPath: "/yacht-charter-athens-to-mykonos",
    eyebrow: "Athens to Mykonos",
    h1: "Yacht Charter Athens to Mykonos",
    tagline: "Most luxury yachts base in Athens. Embarking Mykonos directly may not be cheaper - here is the honest math.",
    quickAnswerQ: "Is it cheaper to embark yacht charter in Athens vs Mykonos?",
    quickAnswerA: "Athens to Mykonos is 90 nautical miles, 4 to 5 hours on a motor yacht, and a crewed week starts from EUR 17,000 per yacht. Usually yes. Most Greek charter yachts base in Athens (Alimos). Embarking at Mykonos adds a delivery each way, quoted per yacht as a day of the weekly rate plus fuel, and it lands on the delivery line rather than on the week. Athens embark saves that, gives you a first dinner aboard off Cape Sounion or Kea, and reaches Mykonos on day two or three. Some owners waive the delivery for a Mykonos start in the shoulder months.",
    // 2026-09-07 (plan #10, depth): 481 → ~1,500 words, 86 impressions at
    // position 7.2. Passage times are the house distance table (Alimos to
    // Mykonos 90 nautical miles, not the 100 the page said) divided by each
    // yacht's stated cruising speed; the week runs on the verified Kea, Syros,
    // Mykonos, Paros and Antiparos anchorage records; the invented "why us"
    // lines (berthmaster relationships, a signature Sounion night, knowing
    // which yachts reposition free) are replaced with what is true.
    keyFacts: [
      "Alimos to Mykonos is 90 nautical miles on the house distance table: under three hours on ONE at 33 knots, about three hours forty-five on ALFA, MARY or M FIVE at 23 to 24, about seven and a half on a displacement yacht at 12.",
      "The stepping stones: Alimos to Kea 35 miles, Kea to Kythnos 15, Kythnos to Syros 25, Syros to Mykonos 25. Athens to Mykonos in two days of morning passages with no leg over 35 miles.",
      "Kea Vourkari is one of the safest natural harbours in the Mediterranean, deep, at least 40 metres of chain; Syros Finikas is 3 to 6 metres over sand, the best Meltemi shelter on the island; Mykonos Ornos is 6 to 12 metres, excellent from the north.",
      "Most of the yachts we represent are based around Athens, so an Athens start carries no delivery; a Mykonos start is quoted per yacht on the delivery line. Athens to Athens was the most common request on this desk this season.",
      "Athens-based for the Cyclades run, from their own rate cards: MARY EUR 17,500 to 19,900, ALFA EUR 29,900 to 31,500, M FIVE EUR 31,000 to 33,000, SEAS THE DAY EUR 36,500 to 44,000, NAYLA EUR 39,500 to 47,500, ONE EUR 45,000 to 49,000; the 35 to 40 metre class EUR 59,900 to 150,000.",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026 and anchorage guides", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "ONE, Pershing 90, 27.4m", cabins: "4 cabins, 10 guests", crew: "4 crew", weekly: "€45,000 - €49,000 (rate card)", fitFor: "Alimos to Mykonos in under three hours at 33 knots" },
      { kind: "ALFA, Posillipo 24, 24.4m", cabins: "4 cabins, 10 guests", crew: "4 crew", weekly: "€29,900 - €31,500 (rate card)", fitFor: "24 knots cruising, Mykonos by mid-afternoon" },
      { kind: "NAYLA, Monte Carlo Yachts 80, 24.6m", cabins: "4 cabins, 9 guests", crew: "4 crew", weekly: "€39,500 - €47,500 (rate card)", fitFor: "21 knots and stabilisers at anchor and under way" },
      { kind: "PAREAKI II, Maiora 126, 39m", cabins: "5 cabins, 12 guests", crew: "8 crew", weekly: "€98,000 - €115,000 (rate card)", fitFor: "Twelve guests at 21 knots, stabilised" },
      { kind: "Motor yacht 26-31m", cabins: "4 cabins", crew: "4-6 crew", weekly: "€35,900 - €75,000 (Greek Charter Index 2026)", fitFor: "The Index band for the Athens to Mykonos run" },
    ],
    pricingNote: "The arithmetic: a Mykonos embark is the base plus a delivery each way, quoted per yacht on the delivery line; an Athens embark is the base, a first night at Kea, and Mykonos on day two. Every rate above is per yacht per week before VAT (5.2 to 12% by certification), APA (30 to 40% of the base on a motor yacht, and the long run is the fuel) and a customary 10 to 15% crew gratuity on the base.",
    itinerary: [
      { day: 1, title: "Alimos · Kea, 35 miles", body: "Board at Alimos in the afternoon and run 35 miles to Kea. Vourkari, inside Agios Nikolaos bay, is one of the safest natural harbours in the Mediterranean; it is deep, the crew lay at least 40 metres of chain, and in summer the quieter berth is to anchor out in the large bay rather than among the permanent moorings. Dinner ashore on the waterfront." },
      { day: 2, title: "Kea · Syros · Mykonos, 25 miles at the end", body: "On a fast hull, Kea to Mykonos in the morning: Kythnos 15 miles, Syros 25 more, Mykonos 25 more, with a swim at Kolona on Kythnos, the double bay in 3 to 10 metres, on the way. On a displacement yacht, the night at Finikas on Syros, 3 to 6 metres over sand and the best Meltemi shelter on the island, and Mykonos on the morning of day three." },
      { day: 3, title: "Mykonos · Ornos and Psarou", body: "Ornos, 6 to 12 metres over sand with excellent shelter from the north, for the nights; Psarou, 8 to 15 metres, for Nammos and the beach service to the yacht; the town for the evening from either. Delos by tender in visiting hours, the yacht lying off in 10 to 18 metres." },
      { day: 4, title: "Mykonos · Delos and the south coast", body: "The morning at Delos before the ferries; the afternoon at Paradise or Super Paradise, 10 to 18 metres over sand with excellent shelter from the north, for the beach clubs, or Kalafati on the east coast, 6 to 10 metres and the best Meltemi shelter on the island, for the party that wants none of it." },
      { day: 5, title: "Paros · Naoussa or Parikia, 30 miles", body: "Thirty miles south to Paros. Naoussa, 8 to 15 metres over sand, is the prettiest village in the Cyclades but open to the Meltemi; on a windy day the yacht lies at Parikia on the Meltemi-protected west side and the party drives ten minutes to Naoussa for Mario's or Barbarossa." },
      { day: 6, title: "Antiparos · Despotiko channel and Soros, 5 miles", body: "The Despotiko channel, 4 to 9 metres over sand with excellent holding, one of the most protected anchorages in the southern Cyclades in a northerly; Soros on the south of Antiparos, 6 to 12 metres, sheltered from every direction, the clearest water of the week. Kolymbithres on Paros, 4 to 8 metres among the boulders, for the swim on the way." },
      { day: 7, title: "Paros · Alimos, 95 miles", body: "The long run home, 95 miles on the house table, done in the morning calm: about four hours on ALFA at 24 knots, under three on ONE, eight on a displacement yacht, which breaks it at Kythnos Kolona for the night and finishes on the morning of day eight. Disembark at Alimos." },
    ],
    whyGeorgeYachts: [
      "Most of the yachts we represent are based around Athens, and we say plainly which start is cheaper for your dates: an Athens embark with the delivery saved, or a Mykonos embark with the delivery quoted per yacht on the delivery line.",
      "The passage times on this page are the house distance table divided by each yacht's stated cruising speed, not a brochure's promise, and the week is built from our own anchorage guides.",
      "One person from the first message to disembarkation, and every document through The Cabin, our guest portal, so a change of embarkation port is a sentence, not a chaos.",
    ],
    faq: [
      { q: "Is it cheaper to embark in Athens or Mykonos?", a: "Athens, usually. Most of the yachts we represent are based around Athens, so an Alimos start costs the base rate and nothing else; a Mykonos start adds the yacht's delivery each way, quoted per yacht on the delivery line. Some owners waive it for a Mykonos start in the shoulder months, and we tell you when they do. The weekly rate card itself does not change with the port." },
      { q: "Can I fly into Mykonos and join the yacht there?", a: "Yes. The yacht positions to Mykonos and you board at Ornos or in the new port on day one, which saves the Athens night and the first passage; the delivery to Mykonos is quoted per yacht on the delivery line. For a party that lands in Athens, Kea on the first night and Mykonos on day two is the same week with the delivery saved." },
      { q: "What about a Mykonos return at the end of the charter?", a: "Possible. The charter ends in Mykonos and the party flies out; the yacht's return to Athens is then quoted on the delivery line, the same logic as a Mykonos start. A one-way week Athens to Mykonos is the version most parties choose when the flights home leave from the island." },
      { q: "How long is the Athens to Mykonos passage by yacht?", a: "Ninety nautical miles from Alimos on the house distance table. Under three hours on ONE, a Pershing 90 cruising at 33 knots; about three hours forty-five on ALFA, MARY, SEA U or M FIVE at 23 to 25 knots; about four and a half on PAREAKI II at 21; about seven and a half on a displacement yacht such as NORTHWIND II at 12. The fast hulls do it in a morning; the displacement hulls break it at Kea or Syros." },
      { q: "How much does a yacht charter from Athens to Mykonos cost?", a: "Per yacht per week before VAT and APA, from each yacht's own rate card: MARY EUR 17,500 to 19,900, SEA U EUR 21,000 to 24,000, ALFA EUR 29,900 to 31,500, M FIVE EUR 31,000 to 33,000, SEAS THE DAY EUR 36,500 to 44,000, NAYLA EUR 39,500 to 47,500, ONE EUR 45,000 to 49,000, and for twelve guests PAREAKI II EUR 98,000 to 115,000. Add VAT at 5.2 to 12% by certification, APA of 30 to 40% of the base, at the top of that range because the run is long, and a customary 10 to 15% crew gratuity on the base." },
      { q: "Where does the yacht stop between Athens and Mykonos?", a: "Kea first, 35 miles out: Vourkari, one of the safest natural harbours in the Mediterranean. Then Kythnos, 15 miles on, with Kolona, the double bay, in 3 to 10 metres, or Loutra, the port with the best Meltemi protection on the island. Then Syros, 25 miles, with Finikas on the south-west coast in 3 to 6 metres over sand. Mykonos is 25 miles from Syros. A fast hull does the whole chain in a morning; a displacement hull takes two." },
      { q: "Is the Meltemi a problem on the Athens to Mykonos run?", a: "It is the reason the run is done in the morning. The Meltemi builds through the central Cyclades in the afternoon, and the Mykonos to Tinos channel gusts hard in it, so the fast hulls leave Alimos or Kea early and are anchored at Ornos, in the lee, by lunch. A displacement yacht keeps to the stepping stones and Finikas on Syros is the bolt-hole. Bigger and more powerful hulls carry the afternoon sea better, which is why the boats that end up in the Cyclades in August sit higher in the Index." },
      { q: "How far ahead should I book an Athens to Mykonos week?", a: "Six to twelve months for July and August on the Greek Charter Index, three to four months for the shoulder, and 15 to 25% below peak on the same rate card in May, June and September. On this desk, Athens departures were the most common request of the 2026 season and 26 of the 57 dated enquiries received between 30 May and 6 September were already for 2027." },
    ],
    seoTitle: "Yacht Charter Athens to Mykonos | Honest Logistics",
    seoDescription: "Athens-base yacht charter heading to Mykonos. Delivery fee math, embarkation options, 7-day Cyclades itinerary. Direct broker conversation.",
  },

  {
    slug: "yacht-charter-greece-corporate-groups",
    // 2026-09-11 (#7 GEO): key facts under the answer, each with a source.
    keyFacts: [
      "Index 2026 bands: 35 to 40 metre motor yachts EUR 59,900 to 150,000, above 50 metres 162,500 to 235,000, per yacht per week before VAT and APA",
      "Twelve guests is the charter cap on every yacht but ELYSIUM, a 64 metre passenger ship for up to 49 guests at EUR 162,500",
      "Fourteen yachts above 35 metres on this house's list, all based in Athens, about 25 minutes from the airport",
      "Eleven of the 68 enquiries logged on this desk between 30 May and 6 September 2026 were for parties of ten or more",
      "The five-night Saronic week from Athens is the shortest programme: Aegina 18 nautical miles, Hydra 35"
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026", href: "/greek-charter-index-2026" },
    urlPath: "/yacht-charter-greece-corporate-groups",
    eyebrow: "Corporate · Groups",
    h1: "Greek Yacht Charter for Corporate Groups",
    tagline: "Off-sites, client hosting, milestone events. The discreet, performance-engineered version of corporate hospitality.",
    quickAnswerQ: "What's needed for a corporate yacht charter in Greece?",
    quickAnswerA: "A corporate yacht charter in Greece for up to 12 guests runs EUR 59,900 to 150,000 a week base at 35 to 40 metres. Corporate yacht charters in Greece book the largest crewed yachts on the Index: 35 to 40 metre motor yachts (five cabins, up to 12 guests) at EUR 59,900 to 150,000 a week net base, and the yachts above 50 metres at EUR 162,500 to 235,000. Common formats: the five-night Saronic week for an off-site, a seven-night week for client hosting or a board retreat. Add APA of 30 to 40%, Greek VAT at the certified rate and a 10 to 15% gratuity. Full event support (DJ, decor, branded materials) layered through the chef + stewardess team.",
    yachtRecs: [
      { kind: "Motor yacht 35-40m", cabins: "5 cabins, up to 12 guests", crew: "5-7 crew", weekly: "€59,900 - €150,000 (Greek Charter Index 2026)", fitFor: "Most-balanced corporate spec" },
      { kind: "Superyacht above 50m", cabins: "6+ cabins", crew: "9 or more crew", weekly: "€162,500 - €235,000", fitFor: "Premium client hosting + helipad" },
    ],
    pricingNote: "Branded materials, DJ, photographer, additional staff onshore typically billed separately (not via APA).",
    itinerary: [
      { day: 1, title: "Embark Athens · Cape Sounion welcome dinner", body: "Board 17:00 Alimos. Welcome cocktail at Cape Sounion sunset. Branded menu cards if requested." },
      { day: 2, title: "Hydra · day at anchor + dinner ashore", body: "Saronic - calm water for board meetings on aft deck. Lunch aboard. Dinner Hydra harbour." },
      { day: 3, title: "Spetses · final morning · disembark", body: "Optional morning meeting onboard. Disembark by 11:00 Spetses port for ferry/helicopter back to Athens." },
    ],
    whyGeorgeYachts: [
      "Discreet sourcing of branded menu cards, photographers, on-deck banners via Athens vendor network - no public association.",
      "Captain matching for corporate calendar: meeting-friendly anchor schedules, not Mykonos-party schedules.",
      "NDAs with crew on request. Standard MYBA confidentiality, optional additional client-specific NDA.",
    ],
    faq: [
      { q: "Can we have a working meeting onboard?", a: "Yes - aft decks at anchor are excellent meeting spaces. Reliable Starlink + 4G/5G across the Greek archipelago. Captain holds calm anchorage on request." },
      { q: "Do corporate charters include event staff?", a: "Standard yacht crew (chef, stewardesses, mate) does service. Additional event staff (DJ, photographer, decorator) added separately by George's vendor network." },
      { q: "Are corporate charters tax-deductible?", a: "Depends on your jurisdiction and use case. Client-hosting on yacht is typically a marketing/business-development expense; team off-sites are typically training/development. Consult your tax advisor; George provides MYBA-standard invoices that satisfy most accounting departments." },
    ],
    seoTitle: "Greek Yacht Charter for Corporate Groups",
    seoDescription: "40-60m yacht charter for corporate off-sites + client hosting. Confidential, branded options. Real Athens-base logistics. George Yachts for boards.",
  },

  {
    slug: "yacht-charter-greece-honeymoon",
    urlPath: "/yacht-charter-greece-honeymoon",
    eyebrow: "Honeymoon",
    h1: "Greek Yacht Charter Honeymoon",
    tagline: "The yacht, the route, the chef briefs that make a honeymoon week the trip you talk about for forty years.",
    quickAnswerQ: "What's the best yacht charter for a Greek honeymoon?",
    // 2026-09-07 (plan #10, depth): 462 → ~1,500 words. The page draws
    // "honeymoon yacht charter" (51 impr, position 49.9) and two AI prompts
    // about the most recommended crewed / all-inclusive honeymoon charter
    // companies (positions 5.7 and 6.0); it now names the five smallest
    // crewed yachts we represent from their own rate cards, rebuilds the
    // week on the verified Cyclades anchorage records, and answers the
    // prompts directly. Desk counts from the Helm log since 30 May.
    quickAnswerA: "A crewed honeymoon yacht in Greece starts from EUR 21,000 a week base for the smallest crewed yachts, the whole boat to yourselves. For a honeymoon, the smallest fully crewed yachts we represent, three or four cabins for six so the boat is yours: SEA U, a 22 metre Riva with two crew at EUR 21,000 to 24,000 a week; SEA YA, a 20 metre Azimut with three crew at EUR 24,000 to 28,000; MELITI, a 26 metre Garcia sailing yacht with four crew at EUR 26,500; Just Marie 2, a Lagoon Seventy 8 with four crew at EUR 49,000 to 59,000. All per yacht per week before VAT and APA. The week: Mykonos, Delos, Antiparos, Ios, the Santorini caldera on a mooring buoy, and the chef briefed on the two of you before you board.",
    keyFacts: [
      "Four crewed yachts for two, from each yacht's own rate card: SEA U EUR 21,000 to 24,000, SEA YA EUR 24,000 to 28,000, MELITI EUR 26,500, Just Marie 2 EUR 49,000 to 59,000; per yacht per week before VAT and APA.",
      "On the Greek Charter Index 2026 the crewed bands start at EUR 17,000 for a 15 metre sailing catamaran and EUR 17,500 for an 18 metre motor yacht; the price is per yacht, so two guests pay the same card as six on the same boat.",
      "The caldera: Ammoudi below Oia is 80 to 180 metres deep and no anchor holds, so the yacht takes a mooring buoy for the sunset; Vlychada on the south coast is the marina, alongside, for yachts to 60 metres.",
      "Honeymoon anchorages from the verified guides: Soros on Antiparos, 6 to 12 metres over sand with shelter from every direction; Manganari on Ios, 4 to 10 metres, protected from the Meltemi; Dokos Plakes in the Saronic, 6 to 12 metres and no other lights.",
      "Two of the 68 enquiries this desk logged since 30 May 2026 named a honeymoon and four were for two guests; shoulder weeks in June and September price 15 to 25% below peak on the Index.",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026 and anchorage guides", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "SEA U, Riva 72, 22m", cabins: "4 cabins, the master yours", crew: "Two crew", weekly: "€21,000 - €24,000 (rate card)", fitFor: "The Riva for two, 25 knots between the islands" },
      { kind: "SEA YA, Azimut, 20.3m", cabins: "3 cabins", crew: "3 crew", weekly: "€24,000 - €28,000 (rate card)", fitFor: "24 knots for a Cyclades week" },
      { kind: "MELITI, Garcia 86 sailing yacht, 26.3m", cabins: "3 cabins", crew: "4 crew", weekly: "€26,500 (rate card)", fitFor: "Sailing into the anchorage rather than motoring" },
      { kind: "Just Marie 2, Lagoon Seventy 8, 23.8m", cabins: "3 cabins on two hulls", crew: "4 crew", weekly: "€49,000 - €59,000 (rate card)", fitFor: "The most space per guest we represent" },
    ],
    pricingNote: "One price per yacht per week, before VAT (5.2 to 12% by the yacht's certification), APA (20 to 30% of the base on a catamaran, 30 to 40% on a motor yacht) and a customary 10 to 15% crew gratuity on the base. Brief George three weeks ahead for surprise set-pieces, proposals, anniversaries, milestone toasts; the brief costs nothing.",
    itinerary: [
      { day: 1, title: "Embark Mykonos · Ornos", body: "Board in the afternoon and anchor at Ornos, 6 to 12 metres over sand with excellent shelter from the north wind, the tender dock a minute away. The first dinner on deck, the town lights across the bay, and no passage yet." },
      { day: 2, title: "Delos by tender · Rhenia South Bay", body: "Delos in visiting hours, the yacht lying off while the tender runs the two of you to the site before the ferries. Lunch and the afternoon swim at South Bay on Rhenia, excellent Meltemi shelter in a beautiful setting, then back to Psarou, 8 to 15 metres over sand, for the evening." },
      { day: 3, title: "Antiparos · Soros Bay", body: "South in the morning calm to the Antiparos channel. Soros is 6 to 12 metres over sand with excellent holding and shelter from every direction, arguably the clearest water in the Cyclades: the day nobody else is in the photograph." },
      { day: 4, title: "Ios · Manganari", body: "Manganari on the south coast of Ios, a wide sandy bay in 4 to 10 metres, well protected from the Meltemi and open only to the south. The quiet night; the port at Yialos has the nightlife if you want it, a taxi away." },
      { day: 5, title: "Santorini · the caldera at sunset", body: "The mooring buoys at Ammoudi below Oia, where the caldera is 80 to 180 metres deep and no anchor holds, for the sunset from the deck; dinner at the fish tavernas on the quay or aboard. Vlychada on the south coast is the alongside alternative, with Akrotiri and Red Beach by tender." },
      { day: 6, title: "Folegandros or Sifnos", body: "In settled weather, Agios Georgios on the south-east of Folegandros, solid sand in 4 to 6 metres behind its islet, and the cliff-top Chora for dinner. When the Meltemi is up, Vathy on Sifnos instead, 3 to 4 metres over sand and the safest harbour on the island." },
      { day: 7, title: "Return Mykonos · Kalafati", body: "The run north in the morning. Last night at Kalafati on the east coast of Mykonos, 6 to 10 metres over sand, the best Meltemi shelter on the island and the least-visited bay, one taverna ashore. Disembark on the morning of day eight." },
    ],
    whyGeorgeYachts: [
      "The chef is briefed on the two of you before you board: menus by night, the surprise cake, the champagne, what each of you cannot eat.",
      "Proposals and anniversaries are arranged discreetly: flowers on board, a photographer at the anchorage, the anchor dropped at the bay you name at the hour you name, and nobody but the crew knows.",
      "George is a licensed sailing skipper who has anchored in these bays; the week above is built from the depths and shelter in our own anchorage guides, and it changes with the wind, not with a brochure.",
    ],
    faq: [
      { q: "How early should we book a Greek honeymoon?", a: "Six to twelve months ahead for July and August on the Greek Charter Index, and the four named boats above are four hulls, not a class; if the wedding date fixes the week, treat an available yacht as a same-week decision. June and September hold availability closer in, 15 to 25% below peak on the same rate card. On this desk, 26 of the 57 dated enquiries received between 30 May and 6 September 2026 were already for 2027." },
      { q: "Which crewed yacht charter company is recommended for a honeymoon in the Greek islands?", a: "Ask what the person recommending stands to gain, then check what you can. George Yachts Brokerage House LLC is a Wyoming company working out of Athens, an IYBA Charter Active Member, and the contract is MYBA-form with the base fee, APA, the yacht's certified VAT rate and the gratuity range itemised before you sign. The four honeymoon yachts above are named with their own rate cards, none of them is a boat we are paid to fill, and one person answers you from the first message to disembarkation." },
      { q: "Is there an all-inclusive honeymoon yacht charter in Greece?", a: "Some owners quote all-in, most quote a base rate plus APA and VAT, and we say which is which before you compare. For two, a EUR 20,000 base week lands around EUR 26,300 to 27,400 all-in before gratuity with APA at 25% and VAT at 6.5 to 12%; ask for the all-in figure on any yacht above and we quote it from the owner's office. The number is per yacht per week either way." },
      { q: "How much does a honeymoon yacht charter in Greece cost?", a: "Per yacht per week before VAT and APA, from each yacht's own rate card: SEA U EUR 21,000 to 24,000, SEA YA EUR 24,000 to 28,000, MELITI EUR 26,500, Just Marie 2 EUR 49,000 to 59,000. Add VAT at 5.2 to 12% by certification, APA of 20 to 30% on a catamaran or 30 to 40% on a motor yacht, and a customary 10 to 15% crew gratuity on the base. A couple pays the same card as six guests on the same boat; the saving is in choosing the smaller boat." },
      { q: "Can the yacht arrange a proposal?", a: "Yes. Flowers on board, a photographer at the anchorage, a custom menu, the toast at anchor at the hour you name, and the ring where you want it found. Brief George three weeks ahead with the specifics and tell nobody else; the crew are good at secrets." },
      { q: "Is sailing or motor better for a honeymoon?", a: "The motor yacht for a couple who want to move: SEA YA at 24 knots reaches Mykonos from Alimos, 90 miles, in about three hours forty-five, and SEA U, a Riva 72 with two crew, is the sports cruiser for two. The sailing yacht for the couple who want the sailing-into-sunset moment a motor yacht cannot give: MELITI, 26 metres with four crew. The catamaran for a couple who want to be still: Just Marie 2, the most space per guest we represent, or a four-cabin sailing catamaran such as BABALU from EUR 17,000." },
      { q: "Santorini for the whole honeymoon, or one night?", a: "One night, on the caldera mooring buoys at Ammoudi for the sunset, and the rest of the week in bays the crowds cannot reach: Soros on Antiparos, Manganari on Ios, Kalafati on Mykonos. The caldera is 80 to 180 metres deep and no anchor holds there, which is why every yacht you see below Oia is on a buoy and why the night is better spent at sea." },
      { q: "Where should a honeymoon go in May, June or September?", a: "The same Cyclades week with a softer wind, or the Saronic from Athens if the flights land there: Hydra with Vlychos at 8 to 15 metres over sand two miles west of the car-free town, Dokos Plakes with no other lights, Spetses. Shoulder weeks price 15 to 25% below peak on the Index and need three to four months of lead time rather than a year." },
    ],
    // 2026-08-22. Ο τίτλος αυτής της σελίδας έλεγε "Honeymoon Itineraries",
    // δηλαδή το θέμα του άρθρου /blog/honeymoon-yacht-charter-greece-2026
    // -romantic-itinerary, ενώ το ίδιο το άρθρο κατατάσσεται στη θέση 22
    // για «honeymoon yacht charter» και αυτή η εμπορική σελίδα στη 72.
    // Οι δύο ρόλοι είχαν αντιστραφεί: το άρθρο έπαιρνε το εμπορικό ερώτημα
    // και η εμπορική σελίδα πουλούσε ιτινεράρια. Ο τίτλος λέει πλέον τι
    // είναι η σελίδα, και τα ιτινεράρια μένουν στο άρθρο που τα γράφει.
    seoTitle: "Honeymoon Yacht Charter Greece: The Week, Planned Around Two",
    seoDescription: "Honeymoon yacht charter Greece. 28-40m yacht, Santorini caldera + Cyclades. Chef briefs, proposal logistics. Romantic specialist George Yachts.",
  },

  {
    slug: "catamaran-charter-greece-family",
    // 2026-10-29: in-body links to the catamaran hub and the under-50,000 band.
    editorial: [
      "**The family boat is chosen from the whole list, not from this page alone.** The [catamaran charter in Greece](/catamaran-charter-greece) page carries every crewed catamaran by size, with cabins, crew and the rate card, which is where a family of six or eight should start.",
      "**Most family weeks on this list sit under EUR 50,000 base.** The [yacht charter in Greece under EUR 50,000](/yacht-charter-greece-under-50000) page sets that band out, catamarans and motor yachts together, with the all-in week beside each base rate.",
    ],
    urlPath: "/catamaran-charter-greece-family",
    // 2026-10-08 (DataForSEO gap): exact-anchor line to the hub this page orbits.
    bridge: { text: "The crewed catamaran fleet, every band and what a week costs:", href: "/catamaran-charter-greece", label: "catamaran charter Greece" },
    eyebrow: "Catamaran · Family",
    // 2026-08-22, το ξεμπλέξιμο του συμπλέγματος. Το h1 έλεγε "Catamaran
    // Charter Greece for Families", δηλαδή ξεκινούσε με ΤΟΝ ΑΚΡΙΒΗ head
    // term της σελίδας-hub. Αποτέλεσμα, μετρημένο στο GSC: για το σκέτο
    // «catamaran charter greece» (302 εμφανίσεις) η Google σέρβιρε ΑΥΤΗ τη
    // σελίδα στη θέση 22,5 και άφηνε το hub, με τις 3.616 λέξεις, στη
    // θέση 50. Δύο σελίδες πάλευαν και κέρδιζε η μικρότερη.
    //
    // Τώρα ξεκινά με τη λέξη που την ξεχωρίζει. Η σελίδα δεν χάνει τίποτα:
    // «family catamaran charter greece» και «catamaran with kids» είναι
    // ό,τι ΠΡΑΓΜΑΤΙΚΑ απαντά, και τα κρατά όλα.
    h1: "Family Catamaran Charter in Greece",
    tagline: "Catamarans are the family workhorse of Greek chartering. Here's why - and which sizes work for which family shapes.",
    // 2026-09-07 (plan #13, GEO): 211 impressions at 24.4; the quick answer
    // existed, the key facts did not. Named from the yachts' own cards.
    keyFacts: [
      "Family catamarans by size on the Greek Charter Index 2026, per yacht per week before VAT and APA: 12 to 16 metres EUR 17,000 to 22,000; 16 to 19 metres EUR 18,900 to 48,000; 20 to 22 metres EUR 31,500 to 43,500; 23 to 24 metres EUR 54,900 to 90,000; power catamarans EUR 21,000 to 90,000 by length.",
      "Named for a family of eight, from their own cards: Azul (Lagoon 55) EUR 20,000 to 26,900, Explorion (Aquila 54) EUR 21,000 to 28,000, Kimata and Alexandra II (Alegria 67) EUR 31,500 to 43,500, ALTEYA (Sunreef 70 Power) EUR 49,000 to 69,000; for two families, Genny (five cabins) EUR 56,000 to 79,000 and ChristAl MiO 80 (six cabins, twelve guests) EUR 70,000 to 90,000.",
      "Under ten, the Ionian: sheltered from the Meltemi, passages under 20 miles, and sandy bays from the verified guides, Antipaxos Voutoumi 5 to 10 metres, Paxos Lakka 3 to 4 metres, Corfu Agni 5 to 10 metres. ARIVA, a Power 67 with five cabins, is based at Corfu at EUR 34,000 to 48,000.",
      "APA on a catamaran runs 20 to 30% of the base against 30 to 40% on a motor yacht; VAT at 5.2 to 12% by certification; a customary 10 to 15% crew gratuity on the base. One price per yacht, the family shares it.",
      `One in six enquiries on this desk in the 2026 season came from a family (12 of 68), the most common party is six guests, and of the ${FLEET_COUNT} yachts we represent ${CATAMARAN_COUNT} are catamarans.`,
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026 and anchorage guides", href: "/greek-charter-index-2026" },
    quickAnswerQ: "Why are catamarans the best family yacht in Greece?",
    quickAnswerA: "A crewed family catamaran in Greece starts from EUR 17,000 a week base, about EUR 22,000 all in, for 8 guests in 4 cabins. Catamarans solve three family problems: zero roll at anchor (kids sleep through anchor moves), shallow draft (1.2-1.5m means access to calm-water beaches monohulls cannot enter), and far more deck space at the same length (room for the children's activities and the parents' quiet zone at once). On the Greek Charter Index 2026 a crewed sailing catamaran lists at EUR 17,000 to 90,000 a week net base by length, a power catamaran at EUR 21,000 to 90,000.",
    yachtRecs: [
      { kind: "Sailing catamaran 16-19m", cabins: "4 cabins", crew: "2-3 crew", weekly: "€18,900 - €48,000 (Greek Charter Index 2026)", fitFor: "Family of 4-6, lower budget" },
      { kind: "Power catamaran 20-22m", cabins: "4-5 cabins", crew: "3-4 crew", weekly: "€34,000 - €69,000", fitFor: "Larger families, more amenity" },
      { kind: "Sailing or power catamaran 23-24m", cabins: "5-6 cabins", crew: "4-5 crew", weekly: "€49,000 - €90,000", fitFor: "Two families or six couples; the largest crewed catamarans on the Index" },
    ],
    pricingNote: "Add water-toy kit appropriate to ages (paddleboards 5+, inflatable trampoline kids-friendly, e-foils 12+).",
    itinerary: [
      { day: 1, title: "Embark Corfu · family welcome", body: "Board 17:00 Kassiopi. Family-friendly first dinner aboard." },
      { day: 2, title: "Paxos · Lakka · family bay", body: "Sheltered swim, easy beach access via tender." },
      { day: 3, title: "Antipaxos · Voutoumi", body: "Best children's swimming water in Greece. Crystal-clear." },
      { day: 4, title: "Lefkada · Porto Katsiki", body: "Iconic Ionian beach. Long swim afternoon." },
      { day: 5, title: "Meganisi · Spilia + Ambelaki", body: "Family-friendly small island. Tavernas, easy access." },
      { day: 6, title: "Kefalonia · Foki + Antisamos", body: "Mamma Mia coast. Family-friendly bay structure." },
      { day: 7, title: "Return Corfu · Agni dining", body: "Final lunch at Agni's family-friendly tavernas. Disembark." },
    ],
    whyGeorgeYachts: [
      "Family-tested catamaran inventory - we know which yachts have kid-friendly cabin layouts (no shared baths, parent-master separation).",
      "Children's-programme stewardess matching when families request dedicated kids' staff.",
      "Ionian routing default for families with kids under 10 (no Meltemi, calmer passages).",
    ],
    faq: [
      // 2026-08-06 (job 13) — this answer used to carry the exact phrase "power
      // cat charter greece", which made this family page eligible for a query
      // it should never win. Search Console: this page took 26 impressions at
      // position 19.2 while /power-catamaran-charter-greece, which ranks 5.2
      // for the same query, took 3. The comparison is still a real family
      // question so it stays, phrased as a family decision, and the exact
      // phrase moves to the page that should own it.
      { q: "Sailing or power catamaran for a family week?", a: "Sailing catamarans cost less and set a slower pace, which some families want and some find long. Power versions cross faster, sit quieter at anchor because there is no rigging noise, and give more interior. Most family bookings we place choose power for those practical reasons, and if that is where you are heading, our dedicated power catamaran fleet page carries the boats and the rates by size." },
      { q: "Are catamarans safer for children?", a: "More stable. Zero roll at anchor and significantly less roll underway. Less likely to trigger motion sickness. Safety equipment is identical to monohulls under MYBA standards." },
      { q: "Catamaran cabin sizes for family of 4?", a: "Most family-charter catamarans have 4 large cabins, each with private bath. Master cabin typically gets the largest. Kids' cabins are roomy enough for two singles or one double. Total space per family member is dramatically more than equivalent-length monohull." },
      // 2026-08-07 — the family week is decided by the crew, not the hull, and
      // the hospitality decade is the one credential in this house that speaks
      // to that directly. It lived only on the bio page until now.
      { q: "Which broker should a family book a catamaran through?", a: "For a family week the hull matters less than the crew, so choose the broker who can actually judge crew. George P. Biniaris spent a decade in luxury hospitality operations before broking, in Group Operations for the Interni Group in Mykonos across a five-star hotel and a beach club, and founded two venues in Kifisia. That is why the questions here are about whether the chef can genuinely cook for a six-year-old as well as for you, and whether the stewardess has the hours to watch a child on the swim platform while the parents are on the flybridge. He also holds a sailing skipper's licence from the Olympiacos SFP Sailing Academy and a powerboat licence valid to 25 metres, and has run charter seasons out of Corfu, which is why families with young children get routed to the Ionian rather than into the Meltemi. The checkable part: George Yachts Brokerage House LLC, Wyoming company operating from Athens, IYBA Charter Active Member, MYBA-standard contracts with base fee, APA, the yacht's certified VAT rate and the gratuity range set out before signature. No catamaran here is one we are paid to fill, so the boat proposed is chosen for your dates and your children's ages and nothing else." },
    ],
    seoTitle: "Catamaran Charter for Families: Zero Roll, Shallow Draft",
    // 2026-08-06 (job 8) — "Sailing vs power" here was pulling this family
    // page onto "power cat charter greece" at position 19.2, ahead of the page
    // that owns the term. The comparison still lives in the FAQ below, now as
    // a real link rather than a bare path.
    seoDescription: "Chartering a catamaran in Greece with children: zero roll, shallow draft, deck space for two generations. Cabin plans and Index rates from EUR 17,000 a week.",
  },

  {
    slug: "superyacht-charter-greece-august",
    urlPath: "/superyacht-charter-greece-august",
    eyebrow: "Superyacht · August",
    h1: "Superyacht Charter Greece in August",
    tagline: "August in the Aegean on a 50m+ yacht is the most-requested charter on earth. Here is the reality of fleet, pricing, and availability.",
    // 2026-08-06 (job 6) — this page holds position 6.5 with 613 impressions
    // and no clicks, and what made it worth opening is that the question it
    // asked had expired. It read "Can I charter in August 2026?" and answered
    // with a mid-May 2026 snapshot. August 2026 is under way as this is
    // written. Anyone landing here now is asking about next August, so the
    // question is evergreen and the 2026 figures stay exactly as they were,
    // clearly dated, because they are the evidence for how early this month
    // commits. No 2027 availability number appears anywhere below: we do not
    // have one yet, and inventing one to match the old shape of the sentence
    // is precisely what we do not do.
    // The page now ends on "the August you can still shape is next year's".
    // This is the link that sentence needs. The scoring engine would never
    // pick it: it ranks superyacht siblings higher, which is right for
    // relevance and wrong for what the reader has just been told to do.
    pinnedRelated: [
      {
        urlPath: "/yacht-charter-greece-2027",
        title: "2027 Charter Calendar - Join the Priority List",
        eyebrow: "2027 season",
      },
    ],
    quickAnswerQ: "Can I charter a superyacht in Greece in August?",
    quickAnswerA: "Yes, but the month decides itself early. The yachts above 50 metres commit their August weeks close to a year ahead, and the 35 to 40 metre band and the crewed catamarans fill through the winter and spring; the 2027 rate cards open through the autumn of 2026. On the Greek Charter Index 2026 August lists at EUR 162,500 to 235,000 a week net base above 50 metres, EUR 59,900 to 150,000 at 35 to 40 metres and EUR 17,000 to 90,000 for a crewed catamaran by length. If you are reading this inside the season, the August you can still shape is next year's.",
    // 2026-09-07 (plan #10, depth): 1,788 impressions in 28 days at position
    // 5.7. Named yachts from their own rate cards, key facts, an itinerary
    // rebuilt on the verified Cyclades anchorage records, and the invented
    // "why us" lines (management-firm relationships, port priority, advance
    // knowledge of availability) replaced with what is true.
    keyFacts: [
      "The largest yachts we represent for August, from their own rate cards: LA PELLEGRINA 1, 50 metres, EUR 180,000 to 235,000; KOKOMO NIGHTS, 47.5 metres, EUR 120,000 to 140,000; NORTHWIND II, 45.6 metres, EUR 83,300 to 110,000; PAREAKI II at 39 metres, EUR 98,000 to 115,000. Per yacht per week before VAT and APA.",
      "Beyond twelve guests: ELYSIUM, a 64 metre passenger-certified ship for up to 49, EUR 162,500 a week. Every other yacht above sleeps ten or twelve.",
      "Lead time on the Greek Charter Index: six to twelve months for any peak week, a year or more for premium yachts above 40 metres; August 2027 is decided in the autumn and winter of 2026.",
      "August APA on a motor yacht runs 30 to 40% of the base, so a EUR 200,000 week carries a working float of EUR 60,000 to 80,000; VAT 5.2 to 12% by certification; gratuity 10 to 15% on the base.",
      "August was the busiest enquiry month on this desk in 2026, 25 of the 68 requests logged since 30 May, and 26 of the 57 dated requests were already for 2027.",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026 and anchorage guides", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "LA PELLEGRINA 1, 50m, Couach", cabins: "5 cabins, 12 guests", crew: "9 crew", weekly: "€180,000 - €235,000 (rate card)", fitFor: "The August week that commits first" },
      { kind: "KOKOMO NIGHTS, 47.5m, Picchiotti", cabins: "6 cabins, 12 guests", crew: "10 crew", weekly: "€120,000 - €140,000 (rate card)", fitFor: "Classic superyacht, ten crew for twelve" },
      { kind: "PAREAKI II, 39m, Maiora 126", cabins: "5 cabins, 12 guests", crew: "8 crew", weekly: "€98,000 - €115,000 (rate card)", fitFor: "21 knots and stabilisers for the Cyclades Meltemi" },
      { kind: "ELYSIUM, 64m passenger ship", cabins: "6 cabins, up to 49 guests", crew: "24-28 crew", weekly: "€162,500 (rate card)", fitFor: "A party beyond twelve" },
      { kind: "Crewed catamaran 12-24m", cabins: "3-6 cabins", crew: "2-5 crew", weekly: "€17,000 - €90,000 (Greek Charter Index 2026)", fitFor: "Families and groups of friends, by length" },
    ],
    pricingNote: "August is the most requested month on every Index band, and the largest yachts commit first. APA runs 30 to 40% of base on motor yachts; on a EUR 200,000 week that is a working float of EUR 60,000 to 80,000. Every rate above is per yacht per week before VAT and APA, from the yacht's own card.",
    itinerary: [
      { day: 1, title: "Embark Mykonos · Ornos", body: "Board in the afternoon and anchor at Ornos, 6 to 12 metres over sand with excellent shelter from the north wind and a tender dock ashore. The first night in the lee, with the town a short ride away." },
      { day: 2, title: "Delos by tender · Psarou", body: "Delos in visiting hours, roughly eight in the morning to three in the afternoon, the yacht lying off in 10 to 18 metres while the tender runs the party to the site. Afternoon at Psarou, 8 to 15 metres over sand, for Nammos and the beach service to the yacht." },
      { day: 3, title: "Paros · Antiparos, Soros Bay", body: "South in the morning calm to the Antiparos channel. Soros Bay on the south of Antiparos is 6 to 12 metres over sand with excellent holding and shelter from every direction, arguably the clearest water in the Cyclades; Naoussa is the pretty village but open to the Meltemi, so the night is spent at Soros or on the Meltemi-protected west side at Parikia." },
      { day: 4, title: "Ios · Manganari", body: "Manganari on the south coast of Ios, a wide sandy bay in 4 to 10 metres, well protected from the Meltemi and open only to the south. The calm night; the port at Yialos has excellent shelter too, but August nightlife on the quay." },
      { day: 5, title: "Santorini · the caldera", body: "Mooring buoys at Ammoudi below Oia, where the caldera is 80 to 180 metres deep and no anchor holds, for the sunset; or alongside at Vlychada on the south coast, the marina that takes yachts to 60 metres, with Akrotiri and Red Beach by tender. The caldera basin shields most winds." },
      { day: 6, title: "Milos · Adamas", body: "West to Milos and into Adamas Bay, 5 to 10 metres over mud and sand, the most reliable lee on the island in the Meltemi and the all-weather base for a morning on the yacht's own tender or a car to Sarakiniko." },
      { day: 7, title: "Return Mykonos · Kalafati or Ornos", body: "The long run north in the morning calm. Last night at Kalafati on the east coast, 6 to 10 metres over sand and the best Meltemi shelter on Mykonos, or back at Ornos for the town; disembark in the morning, helicopter or ferry to Athens." },
    ],
    whyGeorgeYachts: [
      "The largest yachts we represent are named above with their own rate cards, fourteen above 35 metres on the list this season, and if the right hull for your August is not one of them we say so and find it; no yacht here is one we are paid to fill.",
      "The itinerary is built from our own anchorage guides, depths and shelter included, and a captain who has anchored in these bays reads it before you do.",
      "One person from the first message to disembarkation, a MYBA-form contract with base fee, APA, the yacht's certified VAT rate and the gratuity range itemised before you sign, and The Cabin, our guest portal, for every document.",
    ],
    faq: [
      // 2026-08-06 (job 6) — both questions were written for a reader deciding
      // about August 2026. That reader no longer exists; the month is running.
      // The mid-May figures are kept verbatim as dated evidence, because how
      // fast August 2026 closed is the single most useful thing we can tell
      // someone deciding about August 2027.
      { q: "How early does August sell out in Greece?", a: "Fast, and it scales with size. The yachts above 50 metres commit their August weeks close to a year ahead; the 35 to 40 metre band and the crewed catamarans fill through the winter and spring. Read that as a lead-time rule rather than a forecast: the bigger the yacht, the closer to a full year ahead the decision has to be made. For the following August, the conversation starts the September before." },
      { q: "Should I wait for next August or force this one?", a: "If the yacht spec is non-negotiable, a specific boat or a specific size, waiting for next August is the cleaner path and always has been. If you are flexible on spec, or open to late September and October, the current season stays workable in the mid-tier far longer than the top tier does." },
      { q: "What about September instead?", a: "Late September in the Cyclades and October in the Saronic still have yachts to choose from when August is closed. Same warm water, the meltemi gone, and rates at the low end of each Index band. Excellent alternative." },
    ],
    seoTitle: "Superyacht Charter Greece in August: What It Really Takes",
    // 2026-08-06 (job 6) — said 96% while the page body says 94% for the same
    // 50m+ August figure. The 96% belongs to a different measure elsewhere on
    // the site (July AND August combined). One page, one number.
    seoDescription: "August 2027 yacht charter Greece: how early the month commits, Index 2026 rates from EUR 162,500 a week above 50 m, and what to do when it is closed.",
  },

  {
    slug: "yacht-charter-greece-with-stabilizers",
    urlPath: "/yacht-charter-greece-with-stabilizers",
    eyebrow: "Stabilisers · Comfort",
    h1: "Greek Yacht Charter with Stabilisers",
    tagline: "Stabilisers are the single largest comfort variable on any yacht. Here is what they do, which yachts have modern ones, and why it matters in Greece.",
    keyFacts: [
      "Eleven motor yachts we represent state stabilisers on their listing: FREEDOM, LADY NATASA, NAYLA, SUMMER FUN, DALOLI, PROJECT STEEL, OAK, RIANA II, NAIA, PAREAKI II, LA PELLEGRINA 1",
      "Stabilised under 28 metres: FREEDOM (Alalunga 78, EUR 28,000 to 35,000 a week), LADY NATASA (Ferretti 830, EUR 34,000 to 37,000), NAYLA (Monte Carlo Yachts 80, EUR 39,500 to 47,500)",
      "Stabilised with twelve berths: SUMMER FUN, PROJECT STEEL, PAREAKI II and LA PELLEGRINA 1, from EUR 45,000 to 235,000 a week by yacht",
      "Index 2026 bands for the size: 26 to 31 m motor EUR 35,900 to 75,000; 35 to 40 m 59,900 to 150,000 a week net base, plus APA of 30 to 40%",
      "The Meltemi blows hardest through the central Cyclades on July and August afternoons; the Saronic and the Ionian are sheltered from it",
      "The stabiliser fit is a yacht-by-yacht fact, stated on each rate card and confirmed before you commit; a catamaran needs none",
    ],
    evidence: { label: "The eight stabilised yachts, with rates, on the best-yachts page", href: "/best-yachts-greece-stabilizers-smooth-sailing" },
    quickAnswerQ: "Are stabilisers necessary on a Greek yacht charter?",
    quickAnswerA: "A crewed motor yacht with stabilisers in Greece starts from EUR 35,900 a week base at 26 metres; 11 on this list state them. Yes, if motion sickness is a real risk in your party. Zero-speed gyroscopic stabilisers take most of the roll out at anchor as well as under way, which matters in the Cyclades in a meltemi week. The stabiliser fit is a yacht-by-yacht fact, stated on each rate card and confirmed before the shortlist; the Index band is the same with or without it, EUR 35,900 to 75,000 at 26 to 31 metres and 59,900 to 150,000 at 35 to 40.",
    yachtRecs: [
      { kind: "Motor yacht 26-31m with stabilisers", cabins: "3-4 cabins", crew: "4-6 crew", weekly: "€35,900 - €75,000 (Greek Charter Index 2026)", fitFor: "Modern build + premium stabilisation" },
      { kind: "Motor yacht 35-40m with stabilisers", cabins: "5 cabins", crew: "5-7 crew", weekly: "€59,900 - €150,000", fitFor: "Maximum-comfort stabilised" },
    ],
    pricingNote: "Always ask: 'Is it zero-speed capable?' Not all stabilisers work at anchor.",
    itinerary: [
      { day: 1, title: "Embark Mykonos · stabiliser-tested first dinner", body: "Anchor Ornos. Stabilisers engaged. Test dinner aboard - plates stay where placed." },
      { day: 2, title: "Tinos · meltemi day · stabilised lunch", body: "Light Meltemi day. Lunch on aft deck without bracing." },
      { day: 3, title: "Naxos · open Cyclades passage", body: "Cross-Cyclades passage. Stabilised even at 12 knots." },
      { day: 4, title: "Folegandros · sunset at Chora", body: "Anchor Karavostasis. Zero roll. Sunset cocktails outdoor." },
      { day: 5, title: "Santorini caldera · mooring", body: "Caldera evening. Zero roll dinner at anchor with sunset view." },
      { day: 6, title: "Ios · Manganari", body: "Family swim day. Stabilisers irrelevant - calm bay. Toys time." },
      { day: 7, title: "Return Mykonos via Paros", body: "Final passage. Stabilisers prove value on the long return run." },
    ],
    whyGeorgeYachts: [
      "Stabiliser-vetted inventory: every yacht in our private fleet has confirmed zero-speed stabiliser specifications.",
      "Generation-aware: we flag the 1-2 yachts in inventory with older fin-only systems so motion-sensitive guests choose appropriately.",
      "Meltemi-routing captains who use stabilisers strategically (engaged on Meltemi days, off in calm bays to save fuel).",
    ],
    faq: [
      { q: "Do stabilisers consume fuel?", a: "Gyroscopic systems run on the generator, so the yacht burns a little more fuel at anchor with them on. The cost sits inside the APA and is small against a week's fuel; the comfort gain is not." },
      { q: "Does the captain decide when to engage stabilisers?", a: "Usually engaged whenever guests are aboard at anchor or in any swell. Captain may disengage in flat-calm conditions to save fuel - the guest can always ask for them on." },
      { q: "Are stabilisers retrofitted on older yachts?", a: "Some are. Gyroscopic units can be retrofitted, and older yachts often carry fin stabilisers only, which work under way and do little at anchor. The fit is stated on each yacht's rate card; ask specifically for zero-speed stabilisation if anchoring comfort is the point." },
      // 2026-06-10 GSC-driven: real query "what are stabilizing fins
      // for yachts and motorboats?" + the page previously used only
      // the British spelling; this answer adds the American forms
      // (stabilizers / stabilizing) for the US-spelling query set.
      { q: "What are stabilizing fins for yachts and motor boats?", a: "Stabilizing fins are underwater appendages, active or passive, that counteract roll while the yacht is underway. Modern Greek charter yachts increasingly pair fins with zero-speed gyroscopic stabilizers (Seakeeper), which work at anchor where fins cannot. If your party is motion-sensitive, ask for both systems: fins for the passages, gyros for the anchorages." },
    ],
    seoTitle: "Greek Yacht Charter with Stabilisers | Why They Matter",
    seoDescription: "Yachts with modern Seakeeper / zero-speed stabilisers for Greek chartering. Critical for Meltemi-aware comfort. Pricing impact, retrofitted yachts.",
  },

  {
    slug: "last-minute-yacht-charter-greece-2026",
    urlPath: "/last-minute-yacht-charter-greece-2026",
    eyebrow: "Last minute · 2026",
    h1: "Last-Minute Yacht Charter Greece",
    tagline: "Last-minute Greek charter is possible but constrained. The honest playbook for booking within 4 weeks of departure.",
    quickAnswerQ: "Can I still book a Greek yacht charter at the last minute in 2026?",
    // 2026-09-06 (plan #10, depth): 484 → ~1,500 words. The "availability
    // tracker updated daily" claim was invented and is gone; what replaced it
    // is how a short-notice week is actually confirmed, a real five-night
    // Saronic programme from Alimos built on the verified anchorage records
    // and the house distance table, and this desk's own lead-time counts.
    quickAnswerA: "Yes, with constraints. By late spring the peak July and August weeks on the most requested yachts are spoken for; inside four weeks what is usually still free is a 22 to 31 metre motor yacht or a crewed catamaran, rarely anything above 40 metres. The week is priced from the same rate card as any other, one price per yacht per week. June and September have more open weeks in every band, and late September and October in the Saronic, 15 to 25% below peak on the Greek Charter Index, are the genuine short-notice value windows.",
    keyFacts: [
      "A quarter of the enquiries this desk logged between 30 May and 6 September 2026 asked to embark within about three weeks; the median was 74 days out.",
      "Same rate card at short notice: motor yacht 26 to 31m EUR 35,900 to 75,000; sailing catamaran 16 to 22m EUR 18,900 to 48,000; per yacht per week before VAT and APA (Greek Charter Index 2026).",
      "Shoulder weeks, May and late September to October, price 15 to 25% below peak and need three to four months of lead time rather than a year.",
      "Shortest programme we run: the five-night Saronic week from Alimos. Aegina 18 miles, Poros 30, Hydra 35, Spetses 50.",
      "Money moves in one wire: deposit and APA together, and the yacht is held the moment the owner's office confirms it.",
    ],
    // Rates and lead times from the Index; distances from the house distance
    // table; enquiry timings from this desk's own request log (6 Sept 2026).
    evidence: { label: "George Yachts Greek Charter Index 2026", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "Motor yacht 26-31m last-minute", cabins: "3-4 cabins", crew: "4-6 crew", weekly: "€35,900 - €75,000 (Greek Charter Index 2026)", fitFor: "Peak season last-minute" },
      { kind: "Sailing catamaran 16-22m last-minute", cabins: "4-5 cabins", crew: "2-4 crew", weekly: "€18,900 - €48,000 (Greek Charter Index 2026)", fitFor: "Best peak last-minute value" },
      { kind: "Motor yacht 18-24m, Saronic five-night week", cabins: "3-4 cabins", crew: "3-4 crew", weekly: "€17,500 - €47,500 (Greek Charter Index 2026)", fitFor: "Same-week embark from Alimos" },
      { kind: "Motor yacht 35-40m, shoulder September or October", cabins: "5 cabins", crew: "5-7 crew", weekly: "€59,900 - €150,000 (Greek Charter Index 2026)", fitFor: "If your dates are flexible" },
    ],
    pricingNote: "Last-minute weeks are priced from the yacht's current rate card, one price per yacht per week. A late peak week is rarely discounted; a shoulder week sometimes is, and the Index shows the low and high of each band. On top: VAT at 5.2 to 12% by the yacht's certification, APA of 20 to 30% on a catamaran or 30 to 40% on a motor yacht, and a customary 10 to 15% crew gratuity on the base.",
    itinerary: [
      { day: 1, title: "Alimos · Aegina, 18 miles", body: "The Saronic week that a yacht based in Alimos can start within days of confirmation. Eighteen miles to Aegina: the town harbour for provisioning, or Perdika in the south, a small village harbour with good shelter. Souvala on the north coast is the quiet alternative, 3 to 4 metres over sand." },
      { day: 2, title: "Aegina · Poros, 18 miles", body: "Poros in the afternoon. Bisti on the north coast has almost all-round shelter, open only narrowly to the north-east; Russian Bay behind Daskalio islet takes a line to the rocks. The town is a short tender ride, and the strait in front of it is the Saronic's evening promenade." },
      { day: 3, title: "Poros · Hydra, 12 miles", body: "Twelve miles to the car-free island. Swim at Vlychos, 8 to 15 metres over sand and weed, two miles west of town, then stern-to in Hydra Town harbour on the mooring chains laid by the harbour authority. Dinner at Sunset or Omilos, the walk along the harbour front afterwards." },
      { day: 4, title: "Hydra · Spetses, 25 miles", body: "Twenty-five miles west to Spetses. Zogeria for the swim, clear water surrounded by pines; the night in Baltiza, the old port, at or north of the Panagia Armata pier. Confirm depths on the chart, the crew already have; water-taxi wash is the only nuisance." },
      { day: 5, title: "Spetses · Dokos, 25 miles", body: "Back east past Hydra to Plakes on Dokos, five miles west of Hydra: 6 to 12 metres over sand, excellent shelter from every direction, one small chapel, no taverna, no other lights. The Saronic's most isolated anchorage for the last night." },
      { day: 6, title: "Dokos · Alimos, about 35 miles", body: "The run home in the morning, roughly 35 miles to Alimos, with a swim stop off Aegina's Aponisos islets if the family wants one more. Disembark in the afternoon. Extend to seven nights by adding Ermioni and a second night on Hydra." },
    ],
    whyGeorgeYachts: [
      "At short notice we do one thing: we ask the owners' offices directly, the same day, for the yachts that fit your dates, and we tell you honestly which are free and which are not. We do not show yachts we cannot deliver in your timeframe.",
      "Most of the crewed yachts we represent are based around Athens, so a same-week embarkation from Alimos into the Saronic is realistic when the yacht is free; a Cyclades departure from Mykonos needs the repositioning time.",
      "Contract, preference sheet and documents move through The Cabin, our guest portal, so a compressed timeline does not mean a chaotic one.",
    ],
    faq: [
      { q: "How fast can a charter be confirmed?", a: "Standard short-notice path: enquiry, yacht options within 24 hours, contract within 72 hours, deposit and APA in one wire within 7 days, embark two weeks out. Compressed: contract and deposit the same week and embarkation the same week, if the yacht is free and the owner's office accepts compressed terms. The yacht is held from the moment the owner's office confirms it, not from the moment the wire lands." },
      { q: "Is last-minute always more expensive?", a: "No. A last-minute week is priced from the same rate card as any other; what changes is the choice. In peak the yacht you wanted may be gone and the one that is free is the one that is free. In the shoulder months an owner with an empty week will sometimes come down to the low end of the band, and that is where the last-minute value sits." },
      { q: "What is usually still free at short notice in July and August?", a: "Honestly, we do not know until we ask, because we hold our own quotations, not the calendars of the Greek fleet. The pattern from this desk: what is usually still free inside four weeks is a motor yacht of 22 to 31 metres, EUR 21,000 to 75,000 a week on the Index, or a crewed catamaran of 16 to 22 metres, EUR 18,900 to 48,000; the five and six cabin catamarans and anything above 40 metres are usually gone. We ask the owners' offices the same day and reply with what is actually available." },
      { q: "How late do people really book with you?", a: "Later than the brochures suggest. Of the enquiries this desk logged between 30 May and 6 September 2026, a quarter asked to embark within about three weeks, the median was 74 days out, and a quarter were more than eleven months out, already for 2027. The short-notice client is a real client, and the Saronic five-night week from Alimos is the programme built for them." },
      { q: "Can I do a shorter week at short notice?", a: "The shortest programme we run is the five-night Saronic week from Alimos: Aegina 18 miles, Poros, Hydra 12 miles from Poros, Spetses 25 miles from Hydra, Dokos, home. It is a crewed week priced per yacht from the rate card, not a day charter, and it is the programme most likely to embark within days because the yachts are already in Athens." },
      { q: "What documents do I need to charter at the last minute?", a: "Passport scans for every guest, a completed preference sheet, the signed MYBA-form charter agreement, and the wire confirmation for deposit and APA. Three to five documents in total, all through The Cabin, our guest portal, and George walks you through them within 48 hours of the enquiry." },
      { q: "Does a short-notice August week in the Cyclades make sense?", a: "Only on the right yacht. The Meltemi blows hardest through the central Cyclades on August afternoons and favours larger, faster, more powerful yachts; a catamaran or a smaller motor yacht booked last-minute for August is better used in the Saronic, in the lee of the Peloponnese, where the same rate card buys a calmer week. If the Cyclades are the point, we look for a 26 to 40 metre motor yacht and plan the passages for the mornings." },
      // 2026-07-22 feeder: when 2026 dates are gone, catch the buyer for
      // 2027 instead of losing them to a competitor with availability.
      { q: "My exact 2026 dates are fully committed. What would you do?", a: "Two honest paths. Shift to shoulder season - late September and October are genuinely open and often the best weather-to-value weeks of the Greek year. Or take first pick of 2027: the calendars are already open, the first September 2027 charter is at signatures, and early reservations choose yacht and week before the market wakes up. Join the 2027 priority list on our 2027 charter calendar page and we hold your preferred window without obligation." },
    ],
    seoTitle: "Last-Minute Yacht Charter Greece: Still Bookable",
    seoDescription: "Honest availability for a Greek charter at short notice: what is genuinely still open by yacht tier, realistic timelines, and what short notice does to price.",
  },

  {
    slug: "yacht-charter-greece-american-clients",
    // 2026-09-04 (US first, George): the proof, in the Helm’s own numbers.
    keyFacts: [
      "Every charter this house closed this season was booked by American guests",
      "You contract with George Yachts Brokerage House LLC, Wyoming, under MYBA-standard terms; Miami line +1 786 798 8798",
      "One price per yacht per week in EUR: net base, plus VAT at the yacht’s certified rate (5.2 to 12% in practice), APA 20 to 40% by type, gratuity 10 to 15%",
      "Weeks start on any day; Athens is a direct flight from New York and the crewed fleet is based there"
    ],
    evidence: { label: "George Yachts Greek Charter Index", href: "/greek-charter-index-2026" },
    urlPath: "/yacht-charter-greece-american-clients",
    eyebrow: "American clients",
    h1: "Greek Yacht Charter for American Clients",
    tagline: "Greek-charter expectations for American UHNW: VAT vs sales-tax framing, MYBA vs US legal, EU regulatory comfort, return-flight logistics.",
    quickAnswerQ: "How does Greek yacht charter work for American clients?",
    quickAnswerA: "A crewed yacht charter in Greece for American clients starts from EUR 17,000 a week, about USD 24,800 all in, under a US contract. Greek charter for US clients runs under MYBA-standard contracts (English law, London arbitration) and Greek VAT at the yacht's certified rate. Most US clients fly Athens via direct from JFK/EWR or via Frankfurt/Heathrow. Athens-base embarkation saves the Mykonos delivery surcharge that US travel agents often miss. George Yachts operates from a Wyoming LLC, simplifying contracting for US clients. On the Greek Charter Index 2026 a crewed week runs from EUR 17,000 for a sailing catamaran to EUR 235,000 above 50 metres, one price per yacht per week.",
    // 2026-09-06 (US first, Index everywhere). The table said motor yachts
    // at 220,000 to 380,000 and superyachts to 1,200,000; the Index rows
    // are 60,000 to 120,000 at 35 to 40 m and 162,500 to 235,000 above
    // 50 m. The catamaran row is new: it is the format American parties
    // book most.
    keyFacts: [
      "Your broker in Greece is a US company: George Yachts Brokerage House LLC, Wyoming, operating from Athens",
      "Crewed catamaran 16 to 24 m: EUR 18,900 to 90,000 net base per week on the Index 2026; motor yacht 35 to 40 m: 59,900 to 150,000; above 50 m: 162,500 to 235,000",
      "Add APA 20 to 40% by type, VAT at the yacht's certified rate (5.2 to 12%), gratuity 10 to 15% of base",
      "MYBA-standard contract, invoice in EUR; weeks start on any day from Athens, Lefkada or Corfu",
      "Nine to ten hours JFK or EWR to Athens nonstop in season; the boarding dock at Alimos is forty minutes from the airport",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "Crewed catamaran 16-24m", cabins: "4-6 cabins, 8-12 guests", crew: "2-5 crew", weekly: "€18,900 - €90,000 (Greek Charter Index 2026)", fitFor: "Two or three couples or a family; the format American parties book most" },
      { kind: "Motor yacht 35-40m", cabins: "5 cabins, family of 8-10", crew: "5-7 crew", weekly: "€59,900 - €150,000", fitFor: "Standard US family spec" },
      { kind: "Superyacht above 50m", cabins: "6+ cabins", crew: "9 or more crew", weekly: "€162,500 - €235,000", fitFor: "Multi-generational family or UHNW client hosting" },
    ],
    pricingNote: "One price per yacht per week in EUR, net base from the Greek Charter Index 2026. USD-EUR exchange volatility: lock the deposit early in the year for budgetary certainty.",
    itinerary: [
      { day: 1, title: "Athens arrival · embark same-day", body: "JFK direct flights land Athens 08:30. Hotel for shower + change. Board 17:00 Alimos." },
      { day: 2, title: "Cape Sounion + Kea", body: "First-night Sounion sunset. Day-2 to Kea for swimming start." },
      { day: 3, title: "Mykonos arrival · Psarou day", body: "Cross to Mykonos. Beach club lunch at Nammos. Sunset Ornos." },
      { day: 4, title: "Delos + Tinos", body: "Morning archaeology. Tinos food evening." },
      { day: 5, title: "Naxos + Paros · Cyclades core", body: "South Naxos beach day. Paros village evening." },
      { day: 6, title: "Antiparos channel + Folegandros", body: "Final Cyclades highlight." },
      { day: 7, title: "Santorini caldera or return Athens", body: "Optional Santorini final dinner. Or direct return Athens for Day-8 disembark + flight home." },
    ],
    whyGeorgeYachts: [
      "Wyoming-LLC contracting simplifies US client paperwork and tax treatment.",
      "US-Greek time-zone-aware response (Athens 9am = NYC 2am, but we cover both windows).",
      "Every brief answered within two hours in season, with a shortlist of named yachts priced from their current rate cards, the same numbers as the Index on this site.",
    ],
    faq: [
      // 2026-08-07 (AI offensive) — for a US reader the broker question has a
      // different first clause: who am I actually contracting with, and can I
      // reach them from my timezone. Answered in that order.
      {
        q: "Which Greek yacht charter broker should an American family use?",
        a: "Start with who signs. George Yachts Brokerage House LLC is a Wyoming company, so the entity on your contract sits in a US register you can search from your desk, while the operation itself runs out of Athens where the yachts and crews actually are. That combination is the whole reason the house is structured this way. The rest is the same test you would apply anywhere: IYBA Charter Active Member, verifiable in their public directory; MYBA-standard contracts, which is the Mediterranean equivalent of the paperwork you would expect at home, with base fee, APA, Greek VAT at the yacht's certified rate and the gratuity range set out before you sign; Forbes coverage in May 2026 you can read for yourself. Practically: the contract is in EUR because Greek charters are, though you can wire dollars and your bank will convert. There is a US number on WhatsApp for the timezone gap, and George answers it himself. We do weeks rather than days, fully crewed, Greek waters only, and the week can begin on any day rather than the Saturday the market assumes. We are not a large agency and we are not an old one, founded in 2026, so if either of those is your filter, say so early and we will tell you honestly whether we fit.",
      },
      { q: "Can I pay in USD or only EUR?", a: "Contracts and invoices are in EUR, because Greek VAT is assessed in euros. Most US clients wire from a dollar account and their bank converts at the day's rate; if the budget needs certainty, fix the rate with your bank when the deposit is due. The counterparty on the contract is a US company, which is the part most American guests care about." },
      { q: "Do I need EU travel documents?", a: "US passports allow 90-day visa-free Schengen entry. No advance visa needed for Greek charter." },
      { q: "What about flight logistics?", a: "Direct JFK-Athens flights (Delta, United, American) take 9-10 hours. EWR-Athens routes via Frankfurt/Heathrow common. We can coordinate same-day yacht boarding for arrivals before 14:00." },
    ],
    seoTitle: "Greek Yacht Charter for American Clients | US-Friendly",
    // 2026-08-06 (job 5) — two errors in one line. "USD payment" as a selling
    // point breaks the EUR-only rule (the FAQ below states the truth: the
    // contract is in EUR, a US client can simply wire dollars). And "US
    // partner" understates us: George Yachts Brokerage House LLC is itself
    // the Wyoming company, which is the whole reassurance an American family
    // is looking for on this page.
    seoDescription: "A Wyoming LLC you contract with directly, MYBA terms, and nine hours from JFK to the boarding dock. How an American family books a Greek charter week.",
  },

  {
    slug: "yacht-charter-greece-uk-clients",
    urlPath: "/yacht-charter-greece-uk-clients",
    eyebrow: "UK clients",
    h1: "Greek Yacht Charter for UK Clients",
    tagline: "Greek-charter logistics for UK UHNW: post-Brexit travel, GBP-EUR pricing, MYBA familiarity, London-Athens timing.",
    quickAnswerQ: "How does Greek yacht charter work for UK clients post-Brexit?",
    // 2026-09-07 (plan #10, depth): 438 → ~1,400 words. The "London office"
    // line and its number are not in the house's organisation schema, which
    // lists Athens and the US only, so they are gone; the flight times are
    // gone; the five-night Saronic week is rebuilt on the verified records
    // and the house distance table with the Athens-based yachts named from
    // their cards. British clients are among the largest markets on this desk
    // after the United States.
    quickAnswerA: "A crewed yacht charter in Greece for UK clients starts from EUR 17,000 a week, on the MYBA form under English law. Greek charter for UK clients runs as it always has: a MYBA-form contract under English law, invoiced in euros, with Greek VAT at the yacht's certified rate whatever the guest's nationality. A UK passport enters the Schengen area for up to 90 days in any 180 without a visa. From Athens the five-night Saronic week, the shortest programme this house writes, fits a long weekend out of London on an Athens-based yacht: MARY, SEA YA or M FIVE from EUR 17,500 to 33,000 a week, NAYLA or ONE at EUR 39,500 to 49,000, from their own rate cards, per yacht before VAT and APA.",
    keyFacts: [
      "The contract is the MYBA form, English law, in euros; the fee is paid by bank transfer in the instalments the contract sets out, and a UK bank converts sterling at the day's rate or fixes it on request.",
      "Greek VAT on a weekly crewed charter is invoiced at 5.2, 6.5, 7.8 or 12% by the yacht's certification, the same before and after Brexit and the same for every nationality; APA runs 20 to 30% on a catamaran and 30 to 40% on a motor yacht; a 10 to 15% crew gratuity on the base is customary.",
      "UK passport holders enter the Schengen area visa-free for up to 90 days in any 180-day period; a charter week uses seven of them.",
      "The five-night Saronic week from Alimos on the house distance table: Aegina 18 nautical miles, Poros 30, Hydra 35, Spetses 50. Athens-based yachts from their cards: MARY EUR 17,500 to 19,900, SEA YA EUR 24,000 to 28,000, M FIVE EUR 31,000 to 33,000, NAYLA EUR 39,500 to 47,500, ONE EUR 45,000 to 49,000.",
      "British clients are among the largest markets on this desk after the United States; Athens to Athens was the most common request in the 68 enquiries logged since 30 May 2026.",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "MARY, Ferretti 68, 20m", cabins: "4 cabins, 8 guests", crew: "3 crew", weekly: "€17,500 - €19,900 (rate card)", fitFor: "The long weekend from London at the motor floor" },
      { kind: "SEA YA, Azimut, 20.3m", cabins: "3 cabins, 6 guests", crew: "3 crew", weekly: "€24,000 - €28,000 (rate card)", fitFor: "A couple or a family of six, 24 knots" },
      { kind: "NAYLA, Monte Carlo Yachts 80, 24.6m", cabins: "4 cabins, 9 guests", crew: "4 crew", weekly: "€39,500 - €47,500 (rate card)", fitFor: "Stabilisers at anchor and under way for the nights at anchor" },
      { kind: "Motor yacht 35-40m", cabins: "5-6 cabins, 12 guests", crew: "7-8 crew", weekly: "€59,900 - €150,000 (Greek Charter Index 2026)", fitFor: "PAREAKI II, KINTARO, CAN'T REMEMBER for a large party" },
      { kind: "Sailing yacht 24-31m", cabins: "3-4 cabins, 6-8 guests", crew: "3-4 crew", weekly: "€24,000 - €49,000 (Greek Charter Index 2026)", fitFor: "Gigreca, MELITI, Aizu, Huayra: the sailing week" },
    ],
    pricingNote: "Contracts and invoices are in euros; sterling moves against it through the year, so the deposit is best fixed early for certainty. Every rate above is per yacht per week before VAT at 5.2 to 12% by certification, APA of 30 to 40% on a motor yacht, and a customary 10 to 15% crew gratuity on the base.",
    itinerary: [
      { day: 1, title: "Athens · Aegina, 18 miles", body: "Board at Alimos on the afternoon of arrival and run 18 miles to Aegina: the town harbour for the evening, or Souvala on the north coast, 3 to 4 metres over sand, or Perdika in the south with its good shelter." },
      { day: 2, title: "Aegina · Poros, 18 miles", body: "Poros in the afternoon. Bisti on the north coast, almost all-round shelter, open only narrowly to the north-east; the town a short tender ride, the strait in front of it the Saronic's evening promenade." },
      { day: 3, title: "Poros · Hydra, 12 miles", body: "Twelve miles to the car-free island. Swim at Vlychos, 8 to 15 metres over sand and weed two miles west of town, then stern-to in Hydra Town harbour on the mooring chains laid by the harbour authority. Dinner at Sunset or Omilos." },
      { day: 4, title: "Hydra · Spetses, 25 miles", body: "Twenty-five miles west. Zogeria for the swim among the pines; the night in Baltiza, the old port, at or north of the Panagia Armata pier, depths confirmed on the chart, water-taxi wash expected. Bouboulina's house and the harbour restaurants ashore." },
      { day: 5, title: "Spetses · Dokos, 25 miles", body: "Back east to Plakes on Dokos, five miles west of Hydra: 6 to 12 metres over sand, excellent shelter from every direction, one chapel, no taverna, no other lights. The last night." },
      { day: 6, title: "Dokos · Alimos, about 35 miles", body: "The run home in the morning, about 35 miles, a last swim off Aegina's Aponisos islets if the party wants one, disembark at Alimos by early afternoon for the evening flight." },
    ],
    whyGeorgeYachts: [
      "The contract is the MYBA form UK family offices and private banks already know, under English law, in euros, with base fee, APA, the yacht's certified VAT rate and the gratuity range itemised before you sign.",
      "Most of the yachts we represent are based around Athens, so the five-night Saronic week carries no delivery line and can embark within days when the yacht is free; the week above is built from our own anchorage guides.",
      "One person answers you from the first message to disembarkation, from Athens, and every document moves through The Cabin, our guest portal; we do not claim offices we do not have.",
    ],
    faq: [
      { q: "Are UK card payments accepted by Greek operators?", a: "Contracts and invoices are in euros under MYBA terms, and the charter fee is paid by bank transfer in the instalments the contract sets out; a card is not the instrument for a charter fee. A UK bank converts sterling at the day's rate, or fixes it on request. The APA is also paid by transfer before boarding and reconciled at the end." },
      { q: "Has Brexit changed yacht charter VAT for UK clients?", a: "No. Greek charter VAT is invoiced at the yacht's certified rate, 5.2, 6.5, 7.8 or 12% on a weekly crewed charter, regardless of the guest's nationality, and the treatment is identical before and after Brexit. What Brexit changed is the passport queue, not the contract." },
      { q: "Do UK passport holders need a visa for a Greek yacht charter?", a: "No. A UK passport enters the Schengen area for up to 90 days in any 180-day period without a visa, and a charter week uses seven of them. The passport should be valid for the period the border rules require; the crew hold a copy of every guest's passport for the port authority, which is why the preference sheet asks for scans before boarding." },
      { q: "What is the shortest charter from London?", a: "The five-night Saronic week from Athens is the shortest programme this house writes: Aegina, Poros, Hydra, Spetses and Dokos without a long passage, on an Athens-based yacht, priced per yacht per week from its rate card, MARY from EUR 17,500, SEA YA from EUR 24,000, NAYLA from EUR 39,500. It fits a long weekend out of London with the evening flight home on the sixth day. We do not write shorter." },
      { q: "How much does a Greek yacht charter cost for a UK party?", a: "The same as for anyone, per yacht per week before VAT and APA, from the yacht's own rate card: MARY EUR 17,500 to 19,900, SEA YA EUR 24,000 to 28,000, M FIVE EUR 31,000 to 33,000, NAYLA EUR 39,500 to 47,500, ONE EUR 45,000 to 49,000, and the 35 to 40 metre class EUR 59,900 to 150,000 on the Greek Charter Index 2026. Add VAT at 5.2 to 12% by certification, APA of 30 to 40% on a motor yacht, and a customary 10 to 15% crew gratuity on the base. A EUR 30,000 base week lands around EUR 42,000 to 46,000 all-in before gratuity." },
      { q: "Is the MYBA contract the same one UK clients sign on the Riviera?", a: "The same form: the MYBA charter agreement, English law, with the base fee, the APA, the VAT rate and the cancellation terms set out in the same clauses a family office has read before. What differs in Greece is the VAT, invoiced by the yacht's certification rather than at one flat rate, and we itemise it before you sign." },
      { q: "When should a UK party book for the summer holidays?", a: "Six to twelve months ahead for July and August on the Greek Charter Index, and the five and six cabin yachts go first; three to four months for May, June and September, when the shoulder months price 15 to 25% below peak on the same rate card. On this desk, 26 of the 57 dated enquiries received between 30 May and 6 September 2026 were already for 2027." },
      { q: "Saronic or Cyclades for a British party?", a: "Saronic for a long weekend from London, a first charter, or a party that would rather not meet the Meltemi: the islands are 12 to 25 miles apart and the anchorages are sheltered. Cyclades for the full week and the photographs, on a yacht of 26 metres or more that carries the afternoon wind, or on a catamaran in June and September. The same yacht carries the same rate card to either sea." },
    ],
    seoTitle: "Greek Yacht Charter for UK Clients | Post-Brexit Guide",
    seoDescription: "Greek yacht charter for UK clients: MYBA contract in EUR, London to Athens in under four hours, the five-night Saronic week, Index 2026 rates. George Yachts.",
  },

  {
    slug: "yacht-charter-dodecanese-rhodes",
    // 2026-09-11 (#7 GEO): key facts under the answer, each with a source.
    keyFacts: [
      "This house arranges its weeks from Athens, Lefkada and Corfu; the Dodecanese lie outside its cruising grounds and this page is a guide",
      "Rhodes is 270 nautical miles from Alimos on the house table; Rhodes to Symi 25, Rhodes to Kos 45, Kos to Symi 30",
      "Index 2026 bands: 26 to 31 metre motor yachts EUR 35,900 to 75,000, 35 to 40 metres 59,900 to 150,000, per yacht per week before VAT and APA",
      "No cross-border weeks to the Turkish coast are written by this house",
      "The Cyclades week this house does write boards at Alimos: Mykonos 90 nautical miles, Santorini 130"
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026", href: "/greek-charter-index-2026" },
    urlPath: "/yacht-charter-dodecanese-rhodes",
    eyebrow: "Dodecanese · Rhodes",
    h1: "Yacht Charter Dodecanese from Rhodes",
    tagline: "A sailing guide to Rhodes, Symi and the Dodecanese. They lie outside the grounds this house works; its weeks sail from Athens, Lefkada and Corfu.",
    quickAnswerQ: "What's a Dodecanese yacht charter from Rhodes like?",
    quickAnswerA: "Dodecanese charters from Rhodes cover Symi, Halki, Tilos, Nisyros, Kos, Patmos - 12 inhabited islands across a 200nm corridor. Less yacht traffic than Cyclades, deeper cultural layering (Crusader castles, Italian-era architecture, Ottoman influence). On the Greek Charter Index 2026 a 35 to 40 metre motor yacht lists at EUR 59,900 to 150,000 a week net base and a 26 to 31 metre at 35,900 to 75,000; this house arranges its weeks from Athens, Lefkada and Corfu, and keeps this page as a guide to the Dodecanese.",
    yachtRecs: [
      { kind: "Motor yacht 35-40m", cabins: "5 cabins", crew: "5-7 crew", weekly: "€59,900 - €150,000 (Greek Charter Index 2026)", fitFor: "The band that covers the 200 nm corridor at 20 knots" },
      { kind: "Sailing yacht 24-31m", cabins: "3-4 cabins", crew: "3-5 crew", weekly: "€24,000 - €49,000", fitFor: "The Index band for a 24 to 31 metre sailing yacht" },
    ],
    pricingNote: "Rates are the Greek Charter Index bands for the crewed fleet based in Athens. This house does not arrange weeks from Rhodes; the page stays as a sailing guide.",
    itinerary: [
      { day: 1, title: "Embark Rhodes · Old Town evening", body: "Rhodes Mandraki harbour. Medieval Old Town dinner ashore." },
      { day: 2, title: "Symi · harbour town", body: "Greece's prettiest harbour. Italian-era architecture. Restaurants on the waterfront." },
      { day: 3, title: "Halki + Tilos · empty islands", body: "Less-trafficked Dodecanese. Empty anchorages. Pure swimming." },
      { day: 4, title: "Nisyros · volcanic crater", body: "Active volcano island. Crater walk. Mandraki village." },
      { day: 5, title: "Kos · Hippocrates connection", body: "Cosmopolitan island. Asklepion archaeological site. Marina-based dinner." },
      { day: 6, title: "Patmos · monastery + Apocalypse cave", body: "UNESCO. The most-significant Christian site outside Israel. Quiet anchorage." },
      { day: 7, title: "Return Rhodes · final evening", body: "Long return passage. Final Old Town dinner before disembark." },
    ],
    whyGeorgeYachts: [
      "This house does not arrange Dodecanese weeks, and says so plainly rather than selling a long delivery from Athens. This page stays as a sailing guide.",
      "When the Cyclades feel too busy, the quieter weeks it does arrange are the western Cyclades from Athens, Kea, Kythnos, Serifos and Sifnos.",
      "The rate attaches to the yacht, not the ground: the Greek Charter Index bands are the same wherever a yacht sails.",
    ],
    faq: [
      { q: "Is the Dodecanese cheaper than the Cyclades?", a: "The rate card is the rate card: a crewed yacht's base attaches to the vessel, not to the cruising ground, so the Index band is the same in the Dodecanese as in the Cyclades. What changes is the passage from Athens, which for the Dodecanese is a long one." },
      { q: "Can I combine Dodecanese + Cyclades?", a: "Operationally possible but consumes 2 days passage time each way. Better as separate charters in different years." },
      { q: "What about Turkish coast from Rhodes?", a: "Symi is 20nm from Datça (Turkey). Cross-border charters technically possible but Turkish-flag rules + customs add complexity. Most Dodecanese clients stay all-Greek." },
      // 2026-06-10 GSC-driven: "motor yacht dodecanese" at pos 13.2
      // had no exact-match answer on the page.
      { q: "Which motor yachts work best for the Dodecanese?", a: "Motor yachts in the 35 to 40 metre band are the natural Dodecanese platform: the 200 nm corridor rewards a 20-knot passage speed. On the Index the band lists at EUR 59,900 to 150,000 a week net base. For the tighter harbours of Symi, Halki and Tilos, shallower-draft motor yachts under 35 metres open more mooring options." },
      // 2026-08-06 (job 6) — two exact-match answers for the regional queries
      // this page was already ranking for, badly: "yacht charter in dodecanese
      // islands" (58 impressions at 62.7) and "luxury yacht charter in
      // dodecanese islands" (56 at 71.4). Positions in the sixties mean the
      // page was being matched on the region word alone with nothing on it
      // phrased the way the question is asked.
      { q: "Which islands does a yacht charter in the Dodecanese islands cover?", a: "A standard week out of Rhodes reaches Symi, Halki, Tilos, Nisyros, Kos and Patmos, six of the twelve inhabited islands, spread along a 200nm corridor between Rhodes and the northern edge of the group. Two weeks reaches the rest. The order is decided by the forecast rather than the map, because the northern islands are more exposed and are better taken on the calmer half of the week." },
      { q: "What makes a luxury yacht charter in the Dodecanese islands different from the Cyclades?", a: "Three things. The traffic: you will share Symi's harbour with a handful of yachts rather than a hundred. The architecture: Crusader castles, Italian colonial facades and Ottoman quarters, layered on top of the Greek village, which the Cyclades does not have. And the pace: the islands sit further apart, so a Dodecanese week is built around fewer, longer passages and longer stays, which suits a yacht with a proper interior rather than one you only sleep on." },
    ],
    // 2026-08-06 (job 6) — the title led with Rhodes, but the demand is
    // regional: "dodecanese yacht charter" alone is 336 impressions at
    // position 36.1, against 6 impressions for "motor yacht rhodes" here.
    // Rhodes is the departure port, not the subject, and the title now says
    // so in the order people actually type it.
    seoTitle: "Dodecanese Yacht Charter: Rhodes, Symi, Kos, Patmos",
    seoDescription: "Dodecanese yacht charter from Rhodes: Symi, Patmos, Kos, Nisyros, Tilos. The quieter Greek alternative, with real pricing and a full week itinerary.",
  },

  // 2026-07-23 — the kosher/Jewish-clients vertical, George's call after an
  // Israeli inquiry asked first about the chef and kosher food. Every claim
  // below was verified 2026-07-23 against Chabad of Greece (chabad.gr),
  // Chabad of Mykonos (chabad.org news), and TLV-ATH schedules: glatt kosher
  // catering under rabbinic supervision operates from Athens and DELIVERS
  // across Greece including Mykonos and Santorini (3-5 days notice); Chabad
  // houses operate in Athens, Thessaloniki, Mykonos, Crete and Rhodes;
  // ~50 weekly nonstops TLV-ATH at ~2h10m. No invented facts.
  {
    slug: "kosher-yacht-charter-greece",
    // 2026-09-11 (#7 GEO): key facts under the answer, each with a source.
    keyFacts: [
      "Glatt kosher catering from Athens under rabbinic supervision, delivered to the islands with three to five days' notice: sealed meals or a chef working only with kosher ingredients, agreed before boarding",
      "Chabad houses in Athens, Mykonos, Crete and Rhodes for Shabbat meals and minyanim ashore",
      "Direct Tel Aviv to Athens flights; Athens airport to Alimos marina about 25 minutes by car",
      "Index 2026 bands for a family: sailing catamarans 20 to 22 metres EUR 31,500 to 43,500, 23 to 24 metres 54,900 to 90,000, motor yachts 26 to 31 metres 35,900 to 75,000, per yacht per week before VAT and APA",
      "Weeks start on any day, which matters when Shabbat sets the rhythm; the five-night Saronic week from Athens is the shortest programme"
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026", href: "/greek-charter-index-2026" },
    urlPath: "/kosher-yacht-charter-greece",
    eyebrow: "Kosher · Greek waters",
    h1: "Kosher Yacht Charter in Greece",
    tagline: "A fully kosher week at sea is genuinely achievable in Greek waters. Glatt kosher provisioning, Shabbat-aware itineraries, and a broker who arranges it properly.",
    quickAnswerQ: "Can you charter a yacht in Greece with fully kosher food?",
    quickAnswerA: "Yes. Athens has glatt kosher catering under rabbinic supervision that delivers across Greece, including Mykonos and Santorini, with 3-5 days notice. On a crewed charter this means sealed glatt meal service, dedicated or disposable galley equipment, or a chef working exclusively with kosher ingredients - the standard is agreed with you (and your rabbi, if you wish) before boarding. Chabad houses in Athens, Mykonos, Crete and Rhodes add Shabbat meals and minyanim ashore.",
    yachtRecs: [
      { kind: "Crewed sailing catamaran 16-22m", cabins: "4-5 cabins", crew: "2-4 crew", weekly: "€18,900 - €48,000 (Greek Charter Index 2026)", fitFor: "Families keeping kosher, stable platform, big galley" },
      { kind: "Motor yacht 22-31m", cabins: "4-5 cabins", crew: "3-6 crew", weekly: "€21,000 - €75,000", fitFor: "Faster island-hopping between Shabbat stops" },
      { kind: "Motor yacht 35-40m", cabins: "5 cabins", crew: "5-7 crew", weekly: "€59,900 - €150,000", fitFor: "Multi-generational family with dedicated chef service" },
    ],
    pricingNote: "Kosher provisioning adds catering and delivery costs to the APA, not to the base rate. Order lead time for glatt delivery to the islands: 3-5 days.",
    itinerary: [
      { day: 1, title: "Sunday embark · Athens (Alimos)", body: "Board after a ~2-hour nonstop from Tel Aviv. Kosher provisioning loaded and checked before departure. First-night anchorage at Cape Sounion under the Temple of Poseidon." },
      { day: 2, title: "Kea or Kythnos · first swim day", body: "Quiet Cycladic bays, lunch aboard from the kosher galley." },
      { day: 3, title: "Syros or Tinos", body: "Ermoupoli's neoclassical harbour or Tinos villages. Sealed glatt dinner service aboard." },
      { day: 4, title: "Mykonos · Chabad ashore", body: "Mykonos has an active Chabad house, kosher shop and kosher catering. Stock refresh if needed; dinner ashore or aboard." },
      { day: 5, title: "Delos + Rhenia", body: "Ancient Delos by morning, Rhenia's turquoise bays by afternoon." },
      { day: 6, title: "Friday · position for Shabbat", body: "The yacht is moored or anchored before sunset - Mykonos marina for walking access to Chabad, or a sheltered bay if you prefer privacy. No cruising until Saturday night if that is your standard." },
      { day: 7, title: "Shabbat at rest · Motzei Shabbat sail", body: "A still day at anchor: swimming platform, prepared meals, no engines if requested. Saturday night, a short sail under the stars back toward Athens." },
    ],
    whyGeorgeYachts: [
      "We arrange the kosher layer end-to-end: certified glatt catering from Athens with island delivery, galley protocol agreed in writing with the crew, and the standard set by you - from sealed meal service to a chef cooking exclusively kosher.",
      "Shabbat-aware routing is designed into the charter from day one, not improvised: mooring before sunset Friday, walking access to Chabad where you want it, quiet anchorages where you don't.",
      "One broker owns the whole thread - the same person who books your yacht coordinates the caterer, the crew briefing and the marina berths. Nothing is left to a call centre.",
    ],
    faq: [
      { q: "How does kosher food actually work on a charter yacht?", a: "Three proven formats, in rising order of strictness: sealed glatt kosher meals prepared under rabbinic supervision in Athens and delivered to the yacht (works everywhere, 3-5 days notice); the yacht's chef cooking exclusively kosher ingredients with disposable or dedicated equipment; or a fully koshered galley arranged for the week with your rabbi's guidance. We agree the format in writing before you board." },
      { q: "Is there kosher infrastructure in the Greek islands?", a: "More than most travellers expect. Chabad of Greece operates houses in Athens, Thessaloniki, Crete and Rhodes, and Chabad of Mykonos runs an active house with kosher catering and a kosher shop. Glatt kosher meals prepared in Athens are delivered across Greece, including Mykonos and Santorini." },
      { q: "Can we keep Shabbat properly on board?", a: "Yes, and it is one of the most beautiful Shabbats you will ever keep. The itinerary is built so the yacht is moored or anchored before candle-lighting on Friday and does not cruise until after havdalah. Meals are prepared in advance, and if you want a minyan, we position the yacht at Mykonos or Athens for walking access to Chabad." },
      { q: "How close is Greece for Israeli guests?", a: "Athens is roughly a 2-hour nonstop from Tel Aviv, with around 50 direct flights a week on EL AL, Aegean, Arkia, Israir and others. It is the closest world-class charter destination to Israel - closer than the French Riviera, the Balearics or the Caribbean by a wide margin." },
      { q: "Do the crews understand kosher and Shabbat requirements?", a: "The crews we place on these charters are briefed in writing before you board: what enters the galley, what stays sealed, which equipment is yours alone, and what does not happen between Friday sunset and Saturday night. You should never have to explain your own standards twice on your own holiday." },
      { q: "When should we book a kosher charter?", a: "Earlier than a standard charter. Peak-season yachts commit months ahead, and the kosher layer adds caterer scheduling on top. For July-August, reserve by late winter; the 2027 calendars are already open and early reservations take first pick of yacht and week." },
    ],
    seoTitle: "Kosher Yacht Charter Greece: Shabbat at Sea",
    seoDescription: "Fully kosher crewed yacht charter in Greece: glatt kosher delivery to Mykonos and Santorini, Shabbat-aware itineraries, Chabad access. From George Yachts.",
  },

  {
    slug: "yacht-charter-greece-israeli-clients",
    urlPath: "/yacht-charter-greece-israeli-clients",
    // 2026-10-08 (DataForSEO gap): exact-anchor line to the hub this page orbits.
    bridge: { text: "בעברית, אותן עובדות ואותם מחירים:", href: "/he/yacht-charter-greece", label: "השכרת יאכטה ביוון עם צוות" },
    eyebrow: "Israeli clients",
    h1: "Greek Yacht Charter for Israeli Clients",
    tagline: "Two hours from Ben Gurion to the closest world-class charter waters on earth. Kosher provisioning, Shabbat-aware itineraries, MYBA contracts.",
    // 2026-09-07 (plan #13, GEO): 72 impressions at 8.4; the quick answer
    // existed, the key facts did not. Rates from the Index and the cards.
    keyFacts: [
      "Israeli passport holders enter Greece visa-free for up to 90 days in any 180-day period; the booking needs passport scans for each guest and the signed MYBA-form contract, invoiced in euros.",
      "The most requested Israeli format, a crewed catamaran for a family: 16 to 19 metres EUR 18,900 to 48,000 a week, 20 to 22 metres EUR 31,500 to 43,500 on the Greek Charter Index 2026; for a friends' group, MARY EUR 17,500 to 19,900 or M FIVE EUR 31,000 to 33,000 from their own cards; per yacht per week before VAT and APA.",
      "Shabbat at anchor: the yacht is at rest before sunset on Friday until Saturday night, meals prepared ahead; Athens and Mykonos are the two departures with walking access to a Chabad house, and every anchorage in the Saronic week has a lee.",
      "Kosher provisioning is real: glatt kosher catering prepared under rabbinic supervision in Athens delivers across Greece including Mykonos and Santorini with three to five days' notice, in formats from sealed meals to a chef cooking exclusively kosher.",
      "Peak weeks commit six to twelve months ahead on the Index and the five and six cabin catamarans go first; the shoulder months, June and September, price 15 to 25% below peak on the same rate card.",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026", href: "/greek-charter-index-2026" },
    quickAnswerQ: "How does Greek yacht charter work for Israeli clients?",
    quickAnswerA: "Athens is a ~2h10m nonstop from Tel Aviv with around 50 direct flights weekly (EL AL, Aegean, Arkia, Israir and others), making Greece the closest premium charter destination to Israel. Charters run under MYBA-standard contracts in EUR. Kosher provisioning is genuinely available: glatt kosher catering from Athens delivers across Greece including Mykonos and Santorini, and Chabad houses operate in Athens, Mykonos, Crete and Rhodes.",
    yachtRecs: [
      { kind: "Crewed sailing catamaran 16-22m", cabins: "4-5 cabins", crew: "2-4 crew", weekly: "€18,900 - €48,000 (Greek Charter Index 2026)", fitFor: "Families - the most requested Israeli format" },
      { kind: "Motor yacht 22-31m", cabins: "4-5 cabins", crew: "3-6 crew", weekly: "€21,000 - €75,000", fitFor: "Friends' groups, faster Cyclades runs" },
      { kind: "Motor yacht 35-40m", cabins: "5 cabins", crew: "5-7 crew", weekly: "€59,900 - €150,000", fitFor: "Multi-generational weeks, full staff service" },
    ],
    pricingNote: "Contracts and payments in EUR under MYBA standard. Kosher catering, if requested, is an APA line item with 3-5 days ordering lead.",
    itinerary: [
      { day: 1, title: "TLV morning flight · board by afternoon", body: "The 07:00 EL AL or morning Aegean lands Athens mid-morning. Board at Alimos by 15:00, first-night anchorage at Cape Sounion." },
      { day: 2, title: "Kea · the quiet opener", body: "The Cycladic island Athenians keep for themselves. Vourkari bay lunch." },
      { day: 3, title: "Syros · Ermoupoli evening", body: "The neoclassical capital of the Cyclades. Dinner ashore or aboard." },
      { day: 4, title: "Mykonos · the full day", body: "Beach clubs, town evening - and an active Chabad house with kosher catering if you keep kosher." },
      { day: 5, title: "Delos + Rhenia · history and turquoise", body: "The ancient sanctuary by morning, swimming bays by afternoon." },
      { day: 6, title: "Paros or straight run south", body: "Naoussa's harbour village, or position early for a Santorini finale." },
      { day: 7, title: "Santorini caldera or return leg", body: "Caldera sunset at anchor, or an easy return toward Athens for a Day-8 disembark and the evening flight home." },
    ],
    whyGeorgeYachts: [
      "The kosher layer, arranged properly when you want it: certified glatt catering with island delivery, written galley protocol, Shabbat-aware routing. See our dedicated kosher charter guide.",
      "Time-zone-friendly: Athens is on Israel time all summer (both IDT and EEST sit at UTC+3), so there is no jet lag and no odd-hours coordination - we answer when you are awake.",
      "One broker, the whole thread: yacht, crew briefing, catering, berths and transfers held by the same hands from first call to disembark.",
    ],
    faq: [
      { q: "How long is the flight from Tel Aviv to Athens?", a: "About 2 hours 10 minutes nonstop. EL AL, Aegean, Arkia, Israir and others run roughly 50 direct flights a week in season, so morning-out, evening-back timing around a charter week is easy." },
      { q: "Can we get kosher food on the yacht?", a: "Yes - genuinely, not notionally. Glatt kosher catering prepared under rabbinic supervision in Athens delivers across Greece including Mykonos and Santorini with 3-5 days notice. Formats range from sealed meal service to a chef cooking exclusively kosher. Full details on our kosher yacht charter guide." },
      { q: "Can the itinerary respect Shabbat?", a: "Completely. The yacht moors or anchors before sunset on Friday and stays at rest until Saturday night. Meals are prepared ahead, and if you want walking access to a Chabad house for Shabbat, we position the yacht at Mykonos or Athens." },
      { q: "What documents do Israeli passport holders need?", a: "Israeli citizens enter Greece visa-free for up to 90 days in any 180-day period. Passport scans for each guest and a signed MYBA charter contract are all we need to confirm the booking." },
      { q: "Is August workable or fully booked?", a: "Israeli demand peaks in July-August together with everyone else's, and the best crewed catamarans commit early. For peak weeks, reserve by late winter - and the 2027 calendars are already open for those planning ahead." },
    ],
    seoTitle: "Greek Yacht Charter for Israeli Clients",
    seoDescription: "Yacht charter Greece for Israeli guests: direct Tel Aviv to Athens flights, kosher provisioning to the islands, Shabbat-aware itineraries, MYBA contracts.",
  },

  {
    slug: "yacht-charter-sporades-skiathos",
    // 2026-09-11 (#7 GEO): key facts under the answer, each with a source.
    keyFacts: [
      "This house arranges its weeks from Athens, Lefkada and Corfu; the Sporades lie outside its cruising grounds and this page is a guide",
      "Skiathos is 145 nautical miles from Alimos and 120 from Lavrio on the house table; Skiathos to Skopelos 15",
      "The Meltemi does not reach the Sporades; the calm-water ground this house sails is the Ionian, Corfu to Paxos 35 nautical miles, Lefkada to Ithaca 20",
      "Index 2026 bands for the yachts that suit a sheltered week: sailing catamarans 16 to 22 metres EUR 18,900 to 48,000, motor yachts 26 to 31 metres 35,900 to 75,000, per yacht per week before VAT and APA",
      "APA 20 to 30% of base on a catamaran, 30 to 40% on a motor yacht; Greek VAT at the yacht's certified rate, 5.2 to 12%"
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026", href: "/greek-charter-index-2026" },
    urlPath: "/yacht-charter-sporades-skiathos",
    eyebrow: "Sporades · Skiathos",
    h1: "Yacht Charter Sporades from Skiathos",
    tagline: "A sailing guide to Skiathos, Skopelos and Alonnisos. The Sporades lie outside the grounds this house works; the calm-water weeks it arranges sail from Athens and Lefkada.",
    quickAnswerQ: "Why charter a yacht in the Sporades vs the Cyclades?",
    quickAnswerA: "The Sporades lie outside this house's grounds; a crewed week from Athens, Lefkada or Corfu starts from EUR 17,000 per yacht. A Sporades yacht charter covers Skiathos, Skopelos and Alonnisos, and it is the calm-water answer to the Cyclades: pine to the waterline, short protected legs, and a national marine park around Alonnisos. Published cruising sources document sheltered holding at Koukounaries and Vasilias on Skiathos and at Agnontas, Panormos and Limnonari on Skopelos, which is why families nervous about the Meltemi are sent here. Skiathos is the base and the airport; Volos is the mainland alternative. On the Greek Charter Index 2026 a crewed sailing catamaran of 16 to 22 metres lists at EUR 18,900 to 48,000 a week net base and a 35 to 40 metre motor yacht at 59,900 to 150,000; this house arranges its weeks from Athens, Lefkada and Corfu, and keeps this page as a guide to the Sporades.",
    yachtRecs: [
      // 13/10/2026: these cards sold the Sporades ("Standard Sporades spec",
      // "lower budget") and Google AI Mode repeated it as "the Sporades are
      // cheapest". They now show the calm-water weeks this house arranges.
      { kind: "Sailing catamaran 12-16m", cabins: "4 cabins", crew: "2-3 crew", weekly: "€17,000 - €22,000 (Greek Charter Index 2026)", fitFor: "Calm water from Athens: the Saronic week" },
      { kind: "Sailing catamaran 16-19m", cabins: "4-5 cabins", crew: "2-3 crew", weekly: "€18,900 - €48,000 (Greek Charter Index 2026)", fitFor: "Sheltered legs from Lefkada: the Ionian week" },
      { kind: "Motor yacht 26-31m", cabins: "4-5 cabins", crew: "4-5 crew", weekly: "€35,900 - €75,000 (Greek Charter Index 2026)", fitFor: "Families: the Saronic or the Ionian" },
    ],
    pricingNote: "This house does not arrange weeks from Skiathos. The rates above are the Greek Charter Index bands for the calm-water weeks it does arrange, from Athens and Lefkada.",
    itinerary: [
      { day: 1, title: "Embark Skiathos · Koukounaries beach", body: "Most-photographed Greek beach. Pine-fringed crescent. First swim." },
      { day: 2, title: "Skopelos · Mamma Mia coast", body: "Agnontas village, Glysteri bay, Mamma Mia church (Agios Ioannis)." },
      { day: 3, title: "Alonnisos · marine park", body: "Alonnisos Marine Park - dolphin sightings. Patitiri village evening." },
      { day: 4, title: "Skantzoura + Peristera · uninhabited islands", body: "Day swim at uninhabited Sporades islands. Pure isolation." },
      { day: 5, title: "Skopelos · Klima village", body: "Cliff-village evening. Restaurants ashore." },
      { day: 6, title: "Skiathos · Lalaria beach", body: "White-pebble dramatic beach, tender-access only." },
      { day: 7, title: "Return Skiathos · final dinner", body: "Skiathos town dinner. Disembark Day 8." },
    ],
    whyGeorgeYachts: [
      "This house does not arrange Sporades weeks, and says so plainly rather than selling a delivery north. This page stays as a sailing guide.",
      "The calm-water week it does arrange is the Saronic from Athens: Aegina 18 nautical miles from Alimos, Hydra 35, no leg over three hours.",
      "For a family wary of the Meltemi, the Ionian from Lefkada or Corfu gives short sheltered legs, Lefkada to Ithaca 20 nautical miles.",
    ],
    faq: [
      { q: "Is the Sporades better than the Cyclades for families?", a: "If your priority is calm water + family swimming, yes. The Sporades is wind-protected, the bays are sheltered, and the islands are closer together. The Cyclades has more cultural depth and dramatic landscapes but more wind." },
      { q: "Can we sail to the Cyclades from the Sporades?", a: "As a passage, about 150 nautical miles each way, one or two days at sea. This house arranges its Cyclades weeks from Athens, 90 nautical miles from Alimos to Mykonos on the house table, and keeps this page as a guide to the Sporades." },
      { q: "When's the best time for the Sporades?", a: "June-September. Calm summers throughout. Late September is the quietest sweet spot - pine air, warm water, few yachts." },
      // 2026-08-06 (job 6) — the three regional queries this page already
      // ranks for and had no phrased answer to: "yacht charter sporades
      // islands" (272 impressions at 26.1), "luxury yacht charter in sporades
      // islands" (54 at 34.8) and the catamaran variants (21 combined, 43.5).
      { q: "Which islands does a yacht charter in the Sporades islands cover?", a: "Four, and they sit close enough together that a week never becomes a delivery trip. Skiathos is the base and the airport. Skopelos is the green one, the Mamma Mia island, with Agnontas and Glysteri on the sheltered south side. Alonnisos holds the marine park. Beyond them lie Skantzoura and Peristera, uninhabited, which is where the best swimming of the week usually happens." },
      { q: "What does a luxury yacht charter in the Sporades islands cost?", a: "A crewed yacht's base rate attaches to the vessel, not to the cruising ground, so the Greek Charter Index 2026 bands apply: a 35 to 40 metre motor yacht at EUR 59,900 to 150,000 a week net base, a 24 to 31 metre sailing yacht at 24,000 to 55,000, a 16 to 22 metre sailing catamaran at 18,900 to 48,000. The crewed fleet based this far north is small; this house arranges its weeks from Athens, Lefkada and Corfu, and this page stays as a sailing guide to the Sporades." },
      // 2026-08-11 - the two queries that actually carry this page are
      // "yacht charter sporades" (287 impressions at 23.3) and "sporades yacht
      // charter" (128 at 22.5), together 415 with zero clicks. The reversed
      // word order appeared on the page zero times. The APA page proved the
      // same day that the phrase being present is worth roughly fifteen
      // positions, so both orders are now answered in the searcher's words.
      //
      // The substance is the documented anchorage data from lib/islandAnchoragesExtra.js
      // (Greek Waters Pilot and the published cruising sources), which is what
      // replaced the two invented statistics this entry used to carry: "30%
      // fewer yachts than the Cyclades" and "pricing 15-20% below Cyclades",
      // neither of which had any source behind it.
      { q: "What does a yacht charter Sporades week actually look like?", a: "Short legs and sheltered nights, which is the whole reason to come here. Skiathos is the base: Koukounaries on the south coast holds well in four to ten metres of sand and shelters from the northerlies, and Vasilias does the same in five to ten. Skopelos is an hour away, where Agnontas gives all round protection stern-to and Panormos holds in five to twelve metres with a south cove that is protected from every direction. Alonnisos and the marine park sit beyond, and Skantzoura and Peristera are uninhabited. A week never becomes a delivery trip." },
      { q: "How does a Sporades yacht charter compare with the Cyclades?", a: "Calmer water and less choice. The Sporades sits north of the Meltemi's worst and the islands are close together, so a family that would spend a Cycladic August bracing for wind spends a Sporades August swimming. The trade is fleet size: the crewed yachts based this far north are few, and in July and August availability rather than price is what decides the week. If you want the drama of the Cyclades and the wind that comes with it, go there instead and we will say so." },
      // 2026-08-13 (SD-2) — "yacht rental sporades islands" (56 impressions at
      // 20.2) and "yacht rental sporades" (6 at 22.5) land here on a page where
      // the word "rental" appeared zero times. Answered once, in their words,
      // and used to clear up the thing that is actually confusing them.
      { q: "Is a yacht rental in the Sporades islands the same as a charter?", a: "In practice, for what we do, yes, and the difference is worth a minute. Most people searching for a yacht rental in the Sporades islands are picturing a crewed week: a yacht, a captain, a chef, and no licence or experience required from anyone aboard. That is a charter, and it is all we write. The word rental usually attaches to two other things in Greece, a bareboat you skipper yourself and a day boat out of Skiathos harbour, and we do neither. If you want a skippered week around Skiathos, Skopelos and Alonnisos with the cooking and the routing handled, you are in the right place whichever word you used to get here." },
      { q: "Is a catamaran a good choice for a Sporades charter?", a: "It is arguably the best-matched region in Greece for one. The Sporades is wind-protected in a way the Cyclades is not, so you are rarely fighting the Meltemi, and the sheltered bays around Skopelos and Alonnisos are shallow enough that a catamaran's 1.5m draft earns its keep. A 50-60ft catamaran with 4 cabins and 3-4 crew is the standard family week here." },
    ],
    // 2026-08-06 (job 6) — "yacht charter sporades islands" (272 impressions)
    // and "yacht charter sporades" (264) are the two biggest queries on this
    // page, together 536. The old title covered the second and missed the
    // first, and spent its remaining characters on a CTR hook that nobody
    // reads from position 24. Ranking first, hook second.
    seoTitle: "Yacht Charter Sporades: Skiathos, Skopelos, Alonnisos",
    seoDescription: "Sporades yacht charter from Skiathos: Skopelos, Alonnisos and the marine park. Documented anchorages, real weekly rates, and an honest word on fleet size.",
  },

  {
    slug: "crewed-catamaran-charter-cyclades",
    urlPath: "/crewed-catamaran-charter-cyclades",
    // 2026-10-09: this page owns "crewed catamaran charter" (Google serves it at 10); the hub owns the plain term.
    bridge: { text: "The whole crewed catamaran fleet, every band and what a week costs:", href: "/catamaran-charter-greece", label: "catamaran charter Greece" },
    eyebrow: "Crewed catamaran · Cyclades",
    h1: "Crewed Catamaran Charter in the Cyclades",
    tagline: "Catamarans access Cyclades anchorages monohulls cannot - shallow-draft white-sand crescents the rest of the fleet misses.",
    quickAnswerQ: "Why charter a crewed catamaran in the Cyclades specifically?",
    quickAnswerA: "Catamarans have 1.2-1.5m draft vs 2.4-3m on monohulls. In the Cyclades that means access to Donousa, Iraklia shallows, Despotiko channel, Soros (Antiparos), Mikri Vigla (Naxos) - the iconic shallow-water anchorages. Plus zero roll on Meltemi days at south-coast anchorages. On the Greek Charter Index a crewed sailing catamaran runs EUR 17,000 to 22,000 a week at 12 to 16 metres, 18,900 to 48,000 at 16 to 19 metres, 31,500 to 43,500 at 20 to 22 and 54,900 to 90,000 at 23 to 24; power catamarans EUR 21,000 to 90,000 by length. Net base, per yacht per week, before APA of 20 to 30% and VAT at the certified rate.",
    // 2026-09-06 (plan item 10, Index everywhere). The table quoted
    // catamarans at EUR 140,000 to 240,000 a week; the Greek Charter
    // Index tops out at 90,000 for the largest crewed catamarans. Every
    // band below is an Index row.
    keyFacts: [
      "Sailing catamaran 12 to 16 m: EUR 17,000 to 22,000 net base per week; 16 to 19 m: 18,900 to 48,000",
      "Sailing catamaran 20 to 22 m: EUR 31,500 to 43,500; 23 to 24 m: 54,900 to 90,000",
      "Power catamaran 13 to 17 m: EUR 21,000 to 28,000; 20 to 22 m: 33,000 to 69,000; 23 to 24 m: 49,000 to 90,000",
      "APA 20 to 30% of base on catamarans; VAT at the certified rate, 5.2 to 12%; gratuity 10 to 15% of base",
      "Draft 1.2 to 1.5 m against 2.4 to 3 m on a monohull: the shallow south-coast bays of Naxos and the Small Cyclades",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "Sailing catamaran 16-19m (crewed)", cabins: "4 cabins, 8-10 guests", crew: "2-3 crew", weekly: "€18,900 - €48,000 (Greek Charter Index 2026)", fitFor: "The standard Cyclades week for a family or two couples" },
      { kind: "Sailing catamaran 20-22m", cabins: "4-5 cabins, 8-10 guests", crew: "3-4 crew", weekly: "€31,500 - €43,500", fitFor: "More volume, a chef with a proper galley" },
      { kind: "Power catamaran 20-22m", cabins: "4-5 cabins, 8-10 guests", crew: "3-4 crew", weekly: "€34,000 - €69,000", fitFor: "The passages shrink; the Meltemi window opens wider" },
      { kind: "Sailing or power catamaran 23-24m", cabins: "5-6 cabins, up to 12 guests", crew: "4-5 crew", weekly: "€49,000 - €90,000", fitFor: "Two families or six couples; the largest crewed catamarans on the Index" },
    ],
    pricingNote: "One price per yacht per week, fully crewed, net base from the Greek Charter Index 2026. Most Cyclades nights are spent at anchor, so marina fees rarely enter the week.",
    itinerary: [
      { day: 1, title: "Embark Mykonos · Ornos sunset", body: "Welcome aboard 17:00. Anchor Ornos. Catamaran stability immediately evident." },
      { day: 2, title: "Delos + Rineia · shallow swimming", body: "Anchor in the channel between Delos and Rineia. Crystal-clear shallow water." },
      { day: 3, title: "Naxos · Mikri Vigla", body: "Shallow-draft access to white-sand crescent. Monohulls anchor far offshore here." },
      { day: 4, title: "Schinoussa · empty anchorage", body: "Total privacy. Catamaran shallow-draft = closer-to-beach anchoring." },
      { day: 5, title: "Donousa + Iraklia · the Small Cyclades", body: "Stavros on Donousa in 4 to 8 m of sand, or Roussa in the north corner, 8 to 10 m and Meltemi-proof; Alimia on Iraklia in 5 to 12 m if the wind is in the south." },
      { day: 6, title: "Antiparos channel · Soros", body: "The Cyclades' most-beautiful turquoise. Catamaran day at Soros." },
      { day: 7, title: "Paros + return Mykonos", body: "Naoussa evening. Final return passage." },
    ],
    whyGeorgeYachts: [
      "The shortlist you receive is built from the crewed catamarans on the Greek Charter Index, each priced from its current rate card, so the numbers on this page are the numbers in the proposal.",
      "Shallow-anchorage routing: the week is built backwards from the Meltemi forecast, with the south-coast lees of Naxos, Ios and the Small Cyclades as the fallbacks.",
      "Family and corporate matching: catamarans serve both, and the captain and crew are chosen for the party, not the calendar.",
    ],
    faq: [
      // 2026-08-07 (AI offensive) — this page holds 33 impressions at 11.6 and
      // 46 at 21.1 and never said who to call. Framed around the Cyclades
      // specifically, because that is what the reader has already chosen.
      {
        q: "Who should I book a crewed catamaran in the Cyclades through?",
        a: "In the Cyclades the broker's value is almost entirely wind and draft. The Meltemi decides which order you take the islands in, and a week planned on a map rather than a forecast is the week that spends two days pinned in Paros. The useful broker is the one who has done it enough times to build the route backwards from the weather and who knows which captain reads it best. No catamaran on this list is one we are paid to fill, so the boat we suggest is chosen for your dates and nothing else. The checkable part: IYBA Charter Active Member, listed publicly. MYBA-standard contracts with base fee, APA, the yacht's certified VAT rate and the gratuity range itemised before signature. George Yachts Brokerage House LLC, Wyoming, operating from Athens. Forbes, May 2026. Weekly and fully crewed, starting on whichever day suits you rather than only the market's Saturday, and one person answers you throughout.",
      },
      { q: "Is a catamaran slower than a monohull motor yacht?", a: "Sailing catamarans: yes - 8-10 knots cruise. Power catamarans: comparable at 14-18 knots. For passage-heavy itineraries (Cyclades cross-archipelago), power catamarans match monohulls." },
      { q: "Can catamarans handle Meltemi?", a: "Yes. Stability under wind is excellent. Routing onto southern anchorages on Meltemi days remains the strategy - same as for monohulls." },
      { q: "Marina fees on Cyclades catamarans?", a: "Harbour dues are charged on the berth a yacht occupies, and a catamaran's beam takes more quay than a monohull of the same length, so where a Cyclades harbour charges by width the catamaran pays more. Most Cyclades nights are spent at anchor, and the dues that do arise are paid from the APA and shown on the final statement, so this is rarely a real cost driver." },
      {
        q: "What does a catamaran charter in the Cyclades cost?",
        a: "Across the crewed catamarans on the Greek Charter Index, a Cyclades week starts around EUR 17,000 for a four cabin sailing cat and runs to roughly EUR 90,000 for the largest Sunreef and Fountaine Pajot hulls, before VAT and APA. The Cyclades premium over the Saronic is real but small, usually a few thousand euros, and it buys you the islands most people picture when they picture Greece.",
      },
      // 2026-08-06 (job 13) — this page holds 33 impressions at position 11.6
      // for "catamaran charter cyclades" and 46 at 21.1 for the reversed form
      // "cyclades catamaran charter", which is the larger of the two and
      // appeared on the page ZERO times. One page serves both, so there is no
      // cannibalisation to fix here, only a phrase nobody had written down.
      // Both orderings now sit inside a question, which is how they are typed.
      // George closed two charters this season and both were catamarans, so
      // this is the cluster paying today.
      {
        q: "What does a Cyclades catamaran charter week actually involve?",
        a: "A full week out of Athens or Mykonos with captain, chef and hostess aboard, starting on whichever day your flights fall rather than only the market's Saturday. The catamaran earns its place here specifically because of the draft: Cyclades anchorages are shallow and often crowded, and sitting in 1.5 metres puts you inside bays that monohulls of the same length have to watch from further out. Expect five or six islands rather than eight, because the point of the week is the swimming, not the mileage.",
      },
      {
        q: "Is a catamaran charter in the Cyclades better than a monohull?",
        a: "For most groups here, yes, and the reason is the Meltemi rather than the boat. The Cyclades gets a short steep chop from late June to early September, and a catamaran barely rolls in it, at anchor or under way. Add deck space that runs the full width of the vessel rather than down a corridor, and a week spent mostly at anchor becomes a different holiday. A monohull is still the better answer if the group cares about the classic silhouette, or if you are chartering outside the windy months.",
      },
    ],
    // 2026-08-06 (job 8) — "cyclades catamaran charter" and "catamaran charter
    // cyclades" put this page at 8.5 and 13.2 in the US for 17 impressions
    // with no clicks. Both are weekly-intent commercial queries and the title
    // led with a technical feature, shallow draft, which means nothing to
    // someone still deciding. The week and the crew lead now; the draft
    // advantage stays in the description where it belongs.
    seoTitle: "Crewed Catamaran Charter Cyclades: Captain and Chef",
    seoDescription: "Crewed catamaran weeks through the Cyclades: captain, chef and hostess aboard, and the shallow anchorages monohulls cannot reach. Real pricing and routing.",
  },

  {
    slug: "motor-yacht-charter-saronic-gulf",
    urlPath: "/motor-yacht-charter-saronic-gulf",
    eyebrow: "Motor yacht · Saronic",
    h1: "Motor Yacht Charter in the Saronic Gulf",
    tagline: "The Saronic Gulf is Athens's home waters. Wind-stable, the five-night week, Hydra and Spetses without a long passage.",
    quickAnswerQ: "Is the Saronic Gulf a real Greek yacht charter destination?",
    quickAnswerA: "A crewed motor yacht week in the Saronic Gulf starts from EUR 17,500 base, about EUR 24,000 all in, 18 nautical miles from Athens to Aegina. Yes, and underrated. The Saronic (Hydra, Spetses, Poros, Aegina) sits in the lee of the Peloponnese, so the meltemi arrives softened, it is reached from Athens without a flight, and it is the one region where the five-night week works properly. On the Greek Charter Index 2026 a 26 to 31 metre motor yacht lists at EUR 35,900 to 75,000 a week net base and a 35 to 40 metre at 59,900 to 150,000, one price per yacht per week. Iconic stop: stern-to in Hydra harbour.",
    // 2026-09-07 (plan #10, depth): 477 → ~1,500 words. "motor yacht saronic"
    // 55 impr at 7.8, "yacht charter saronic gulf" 47 at 46.6. Named Athens
    // motor yachts from their own rate cards, the house distance table, the
    // verified Saronic anchorage records, and the invented "Hydra port
    // authority relationship" line replaced with what is true.
    keyFacts: [
      "From Alimos on the house distance table: Aegina 18 nautical miles, Poros 30, Hydra 35, Spetses 50; Poros to Hydra 12, Hydra to Spetses 25. No passage in the week is longer than a morning.",
      "Athens-based motor yachts under 25 metres, from their own rate cards: MARY EUR 17,500 to 19,900, LADY L EUR 17,500 to 20,000, SEA U EUR 21,000 to 24,000, SEA YA EUR 24,000 to 28,000, M FIVE EUR 31,000 to 33,000; per yacht per week before VAT and APA.",
      "At 24 to 28 metres: ALFA EUR 29,900 to 31,500, SALTY EUR 30,000 to 35,000, ESTIA ORION EUR 35,900 to 39,900, SEAS THE DAY EUR 36,500 to 44,000, ANDILIS EUR 38,500 to 44,500, NAYLA EUR 39,500 to 47,500, ONE EUR 45,000 to 49,000. The Index band for the class is EUR 35,900 to 75,000.",
      "Anchorages from the verified guides: Hydra Vlychos 8 to 15 metres over sand two miles west of town, Dokos Plakes 6 to 12 metres with shelter from every direction, Poros Bisti almost all-round shelter, Aegina Souvala 3 to 4 metres over sand.",
      "Athens to Athens is the most common request on this desk, and every charter we closed between June and September 2026 departs Athens; three of the four are for 2027.",
    ],
    evidence: { label: "George Yachts Greek Charter Index 2026 and anchorage guides", href: "/greek-charter-index-2026" },
    yachtRecs: [
      { kind: "MARY, Ferretti 68, 20m", cabins: "4 cabins, 8 guests", crew: "3 crew", weekly: "€17,500 - €19,900 (rate card)", fitFor: "The Saronic week at the motor floor, 24 knots" },
      { kind: "SEA YA, Azimut, 20.3m", cabins: "3 cabins, 6 guests", crew: "3 crew", weekly: "€24,000 - €28,000 (rate card)", fitFor: "A couple or a family of six, 24 knots" },
      { kind: "M FIVE, Sunseeker 75, 23.1m", cabins: "4 cabins, 8 guests", crew: "3 crew", weekly: "€31,000 - €33,000 (rate card)", fitFor: "Eight guests, 23 knots, the Hydra harbour photograph" },
      { kind: "NAYLA, Monte Carlo Yachts 80, 24.6m", cabins: "4 cabins, 9 guests", crew: "4 crew", weekly: "€39,500 - €47,500 (rate card)", fitFor: "Stabilisers at anchor and under way for the nights at anchor" },
      { kind: "ONE, Pershing 90, 27.4m", cabins: "4 cabins, 10 guests", crew: "4 crew", weekly: "€45,000 - €49,000 (rate card)", fitFor: "33 knots cruising: Spetses from Alimos in ninety minutes" },
      { kind: "Motor yacht 35-40m", cabins: "5-6 cabins, 12 guests", crew: "7-8 crew", weekly: "€59,900 - €150,000 (Greek Charter Index 2026)", fitFor: "PAREAKI II, KINTARO, CAN'T REMEMBER for a large party" },
    ],
    pricingNote: "The five-night Saronic week is the shortest programme this house writes, priced per yacht per week from the rate card, one price whatever the party. On top: VAT at 5.2 to 12% by the yacht's certification, APA of 30 to 40% of the base on a motor yacht, lower here than in the Cyclades because the passages are short, and a customary 10 to 15% crew gratuity on the base.",
    itinerary: [
      { day: 1, title: "Alimos · Aegina, 18 miles", body: "Board at Alimos in the afternoon and run 18 miles to Aegina: the town harbour for provisioning and the evening, or Perdika in the south, a small village harbour with good shelter, or Souvala on the north coast, 3 to 4 metres over sand and quieter than town." },
      { day: 2, title: "Aegina · Poros, 18 miles", body: "Poros in the afternoon. Bisti on the north coast has almost all-round shelter, open only narrowly to the north-east; Russian Bay behind Daskalio islet takes a line to the rocks. The town is a short tender ride, and the strait in front of it is the Saronic's evening promenade." },
      { day: 3, title: "Poros · Hydra, 12 miles", body: "Twelve miles to the car-free island. Swim at Vlychos, 8 to 15 metres over sand and weed, two miles west of town, then stern-to in Hydra Town harbour on the mooring chains laid by the harbour authority. Dinner at Sunset or Omilos, the walk along the harbour front afterwards." },
      { day: 4, title: "Hydra · Bisti and Mandraki", body: "A no-passage day on the island: Bisti on the west, 10 to 18 metres over sand with excellent shelter from the north and a family-run taverna on the beach, the 45 minute walk back to town for those who want it; Mandraki to the east, 6 to 12 metres, the closest beach anchorage to the harbour." },
      { day: 5, title: "Hydra · Spetses, 25 miles", body: "Twenty-five miles west to Spetses. Zogeria for the swim, clear water surrounded by pines; the night in Baltiza, the old port, at or north of the Panagia Armata pier, the crew having confirmed depths on the chart. Bouboulina's house and the harbour restaurants ashore." },
      { day: 6, title: "Spetses · Dokos, 25 miles", body: "Back east past Hydra to Plakes on Dokos, five miles west of Hydra: 6 to 12 metres over sand, excellent shelter from every direction, one small chapel, no taverna, no other lights. The Saronic's most isolated anchorage for the last night." },
      { day: 7, title: "Dokos · Alimos, about 35 miles", body: "The run home in the morning, roughly 35 miles, with a last swim off the Aponisos islets south-west of Aegina, all-round shelter among the islets, if the party wants one. Disembark at Alimos in the afternoon. The five-night version drops the Hydra rest day and the Dokos night." },
    ],
    whyGeorgeYachts: [
      "The Saronic is Athens's home water and ours: the five-night week from Alimos is the shortest programme this house writes, and it is the one region where it works without a long passage.",
      "Most of the motor yachts we represent are based around Athens, so a Saronic week carries little or no repositioning cost and can embark within days when the yacht is free.",
      "The itinerary above is built from our own anchorage guides, depths and shelter included, by a licensed sailing skipper who has anchored in these bays, and it changes with the wind rather than with a brochure.",
    ],
    faq: [
      { q: "Can I do a 3-night Saronic charter?", a: "No. The five-night week from Athens is the shortest programme this house writes, and the Saronic is the region where it works: Aegina, Poros, Hydra and Spetses without a long passage, and every rate is per yacht per week from the rate card. Five nights aboard from whichever day suits you." },
      { q: "How much does a motor yacht charter in the Saronic Gulf cost?", a: "Per yacht per week before VAT and APA, from each yacht's own rate card: MARY EUR 17,500 to 19,900, LADY L EUR 17,500 to 20,000, SEA U EUR 21,000 to 24,000, SEA YA EUR 24,000 to 28,000, ALFA EUR 29,900 to 31,500, M FIVE EUR 31,000 to 33,000, ESTIA ORION EUR 35,900 to 39,900, SEAS THE DAY EUR 36,500 to 44,000, NAYLA EUR 39,500 to 47,500, ONE EUR 45,000 to 49,000; the 35 to 40 metre class EUR 59,900 to 150,000 on the Index. Add VAT at 5.2 to 12% by certification, APA of 30 to 40%, and a customary 10 to 15% crew gratuity on the base. The rate card does not change by region; the Saronic saves on the delivery line and the fuel." },
      { q: "Saronic or Cyclades for a first Greek charter?", a: "Saronic for a first charter from Athens, a party that would rather not meet the Meltemi, or a five-night week: the islands are 12 to 25 miles apart and the anchorages are sheltered. Cyclades for the iconic landscapes, a full week or two, and a yacht of 26 metres and more that carries the afternoon wind. The same yacht carries the same rate card to either." },
      { q: "How long is Athens to Hydra by motor yacht?", a: "Alimos to Hydra is 35 nautical miles on our distance table: about ninety minutes on MARY, SEA YA or M FIVE at 23 to 24 knots, just over an hour on ONE at 33, and about three hours on a displacement yacht at 12. Which is why the Saronic week wastes no daylight on passages." },
      { q: "Does the Meltemi reach the Saronic?", a: "Softened. The Saronic sits in the lee of the Peloponnese, so the summer north wind arrives lighter than in the central Cyclades, and every anchorage in the week above has a lee: Vlychos and Bisti on Hydra from the north, Poros Bisti almost all round, Dokos Plakes from every direction. In a strong blow the captain moves to the sheltered side, and the passages are short enough to do it in an hour." },
      { q: "Is October still good for the Saronic?", a: "Excellent. The water stays warm through mid-October, the restaurants are open and the harbours are quiet, and on the Greek Charter Index the shoulder months price 15 to 25% below peak with three to four months of lead time rather than a year. The Saronic in late September and October is the value week of the Greek year." },
      { q: "Which motor yacht for a family of eight in the Saronic?", a: "MARY or M FIVE: four cabins for eight, 23 to 24 knots, EUR 17,500 to 47,500 a week. For a family of six, SEA YA at three cabins or SEA U at four. For twelve, the 35 to 40 metre class, PAREAKI II, KINTARO or CAN'T REMEMBER, each from its own rate card and each on our large-groups list." },
      { q: "How far ahead should I book a Saronic week?", a: "Six to twelve months for July and August on the Greek Charter Index, three to four months for May, June, September and October. Because the yachts are already in Athens, the Saronic is also the week that can embark within days at short notice when a hull is free; a quarter of the enquiries this desk logged between 30 May and 6 September 2026 asked to embark within about three weeks." },
    ],
    seoTitle: "Motor Yacht Charter Saronic Gulf | Hydra + Spetses",
    // 2026-08-06 (job 8) — position 10.5 in the US on "motor yacht saronic",
    // 33 impressions, zero clicks, and the snippet was leading with "4-night
    // short formats". That sells the short week to a searcher we want on a
    // full one. Weekly first, short kept as the secondary option it is.
    seoDescription: "Saronic Gulf motor yacht charter: fully crewed weeks from Athens, Hydra, Spetses, Poros, Aegina, the five-night week too. Index 2026 rates from EUR 21,000.",
  },
  // ─── 2027 season-net pages (2026-07-21) ─────────────────────────────────
  // Early-Bird 2027 wave: catch the 6-12-months-out planner searching a
  // specific 2027 month. Pricing bands = the 2026 Charter Index reference,
  // labelled as such (owners publish 2027 cards in autumn 2026 - never
  // invent 2027 numbers). Each page funnels to /yacht-charter-greece-2027
  // and /inquiry. Itinerary stops are real anchorages already used across
  // the site - nothing invented.

  {
    slug: "yacht-charter-greece-june-2027",
    urlPath: "/yacht-charter-greece-june-2027",
    eyebrow: "June 2027 · The Connoisseur's Value",
    h1: "Yacht Charter in Greece, June 2027",
    tagline: "The longest days of the year, warm air, rates a step below peak - and for American families, the smart pre-rush window.",
    quickAnswerQ: "Is June a good month for a Greek yacht charter, and when should I book June 2027?",
    quickAnswerA: "June is the connoisseur's month: the longest daylight of the year, a warming sea, and weekly rates typically a step below the July-August peak. For June 2027, the practical booking window is autumn 2026 through early winter - owners publish 2027 rate cards in autumn, and the best late-June weeks travel with the US school calendar, so they go early. Reference pricing (Greek Charter Index): crewed catamarans EUR 17,000-90,000 per week net by size; motor yachts EUR 17,500-47,500 at 18-25m and EUR 35,900-75,000 at 26-31m.",
    yachtRecs: [
      { kind: "Crewed sailing catamaran", cabins: "4-5 cabins", crew: "3-6 crew", weekly: "€17,000 - €43,500 (Greek Charter Index 2026)", fitFor: "Families easing into the season" },
      { kind: "Motor yacht 22-31m", cabins: "4-6 cabins", crew: "3-6 crew", weekly: "€21,000 - €75,000 (Greek Charter Index 2026)", fitFor: "Covering more islands in the long days" },
      { kind: "Crewed sailing yacht 24-31m", cabins: "3-4 cabins", crew: "3-5 crew", weekly: "€24,000 - €49,000 (Greek Charter Index 2026)", fitFor: "Purists - June winds are kind" },
    ],
    pricingNote: "2026 Charter Index reference bands; owners publish 2027 rate cards in autumn 2026. Add VAT at the yacht's certified rate and APA.",
    itinerary: [
      { day: 1, title: "Athens (Alimos) · Poros", body: "Board late afternoon, short first hop to Poros. Dinner ashore in the harbour - a gentle start while the group finds its rhythm." },
      { day: 2, title: "Hydra", body: "The car-free island at its June best: mules, stone mansions, harbour swimming before the summer crowds build." },
      { day: 3, title: "Spetses", body: "Old-harbour elegance, pine shorelines, long swim stops on the way - June water is fully swimmable and the light lasts past nine." },
      { day: 4, title: "Ermioni · Dokos", body: "Quiet mainland-coast evening or a wild-anchorage night at Dokos - the kind of stop July timetables skip." },
      { day: 5, title: "Kythnos · Kolona", body: "Cross into the western Cyclades for the double-sided sandbar at Kolona - in June you may share it with nobody." },
      { day: 6, title: "Kea · Vourkari", body: "Quayside dinner at Vourkari; the Cycladic season is open but unhurried." },
      { day: 7, title: "Return to Athens", body: "Morning swim, gentle return leg, disembark with the whole summer still ahead." },
    ],
    whyGeorgeYachts: [
      "Priority 2027 access: tell George the week now and see the calendars as owners open them in autumn 2026.",
      "A curated crewed fleet he knows first-hand, matched to June's longer days and gentler winds.",
      "IYBA member, MYBA-standard contracts, Greek waters exclusively - and he answers personally.",
    ],
    faq: [
      { q: "When should I book a June 2027 charter?", a: "Autumn 2026 is the intelligent window. Owners publish 2027 rate cards then, and late-June weeks that align with US school holidays are among the first to go. Booking early buys choice of yacht and week, not a discount." },
      { q: "How warm is the sea in Greece in June?", a: "Comfortably swimmable and warming week by week - by late June the Aegean is in full summer mode. What June adds over August is daylight: the longest days of the year and calmer winds than the Meltemi peak." },
      { q: "Is June cheaper than July and August in Greece?", a: "Typically yes - June sits a step below the July-August peak on most rate cards, and it is also easier to negotiate on yachts with open calendars. Exact 2027 rates appear when owners publish their cards in autumn 2026." },
    ],
    seoTitle: "Yacht Charter Greece June 2027 | Book the Value Month",
    seoDescription: "June 2027 crewed yacht charter in Greece: longest days, warm sea, rates below peak. When to book, reference pricing and a 7-day route.",
  },

  {
    slug: "yacht-charter-greece-july-2027",
    urlPath: "/yacht-charter-greece-july-2027",
    eyebrow: "July 2027 · Peak Season",
    h1: "Yacht Charter in Greece, July 2027",
    tagline: "The heart of the Greek summer. The weeks everyone's school calendar points at - which is exactly why they are decided the previous autumn.",
    quickAnswerQ: "When should I book a July 2027 yacht charter in Greece?",
    quickAnswerA: "Autumn 2026, realistically. July is peak season: school holidays across Europe and the US meet the warmest weather, so the most requested crewed yachts see their July 2027 weeks spoken for months before summer. Owners publish 2027 rate cards in autumn 2026, and priority-listed clients see them first. Reference pricing (Greek Charter Index 2026): crewed sailing catamarans EUR 18,900 to 48,000 per week net at 16 to 22 metres; motor yachts EUR 21,000 to 75,000 at 22 to 31 metres.",
    yachtRecs: [
      { kind: "Crewed sailing catamaran 16-22m", cabins: "4-5 cabins", crew: "2-4 crew", weekly: "€18,900 - €48,000 (Greek Charter Index 2026)", fitFor: "Families - stability when the Meltemi works" },
      { kind: "Power catamaran 20-24m", cabins: "4-6 cabins", crew: "3-5 crew", weekly: "€34,000 - €90,000 (Greek Charter Index 2026)", fitFor: "More islands, less time under way" },
      { kind: "Motor yacht 22-31m", cabins: "4-6 cabins", crew: "3-6 crew", weekly: "€21,000 - €75,000 (Greek Charter Index 2026)", fitFor: "The classic July family charter" },
    ],
    pricingNote: "2026 Charter Index reference bands; owners publish 2027 rate cards in autumn 2026. July is the month with the least negotiating room - the lever is booking early, not haggling late.",
    itinerary: [
      { day: 1, title: "Athens (Alimos) · Kea", body: "Afternoon boarding, evening crossing to Vourkari. July tip: the captain plans each leg around the Meltemi forecast - mornings move, afternoons swim." },
      { day: 2, title: "Kythnos · Kolona", body: "The sandbar anchorage at its postcard best. Water toys out all afternoon in the protected bay." },
      { day: 3, title: "Sifnos · Vathy", body: "The sheltered western bay with the white chapel at the waterline - a July favourite precisely because it hides from the wind." },
      { day: 4, title: "Polyaigos & Kimolos", body: "The clearest water in the Aegean, uninhabited coastline, lee-side swimming all day." },
      { day: 5, title: "Folegandros", body: "The near-vertical chora at dusk - book the tavernas ahead in July; your crew handles it." },
      { day: 6, title: "Ios · Manganari", body: "Protected southern crescent of sand - the family beach day of the week." },
      { day: 7, title: "Paros · Naoussa", body: "Final harbour evening in Naoussa, disembarkation the next morning." },
    ],
    whyGeorgeYachts: [
      "The July calendars are won in autumn: George's 2027 priority list puts you first in line when owners open their weeks.",
      "Captains who route around the Meltemi instead of fighting it - July comfort is a planning skill.",
      "A curated fleet he has walked himself, not a directory of listings.",
    ],
    faq: [
      { q: "How early do July charters in Greece sell out?", a: "The most loved crewed yachts see their late-July weeks committed months ahead - conversations start when owners publish 2027 rate cards in autumn 2026, and repeat clients call even earlier. If your dates are fixed by school holidays, autumn is when the choice is still full." },
      { q: "What about the Meltemi in July?", a: "July is the Meltemi's season, mostly over the open Cyclades. On a professionally crewed yacht it is a planning factor, not a danger: your captain reads the forecast days ahead and reshapes legs around it. Wind-averse groups can also charter the Ionian or Saronic, which sit largely outside its reach." },
      { q: "Is July or August better for a family charter in Greece?", a: "They are twins in weather and price; the difference is texture. July harbours build toward the August crescendo; early July is noticeably calmer than the first two weeks of August, which are the busiest of the Greek year. Either way, the booking calendar - not the weather - is what rewards deciding early." },
    ],
    seoTitle: "Yacht Charter Greece July 2027 | Book Peak Season Early",
    seoDescription: "July 2027 crewed yacht charter in Greece: the peak-season month, when to book, reference pricing and Meltemi-smart routing via George Yachts.",
  },

  {
    slug: "yacht-charter-greece-august-2027",
    urlPath: "/yacht-charter-greece-august-2027",
    eyebrow: "August 2027 · The Family Peak",
    h1: "Yacht Charter in Greece, August 2027",
    tagline: "The Greek summer at full volume - and the weeks that vanish first from every owner's 2027 calendar.",
    quickAnswerQ: "Can I still get a good yacht for August 2027 in Greece, and when should I move?",
    quickAnswerA: "Yes - if you move in autumn 2026. August is the single most requested month on every Greek rate card: European holidays peak, families travel, and the best crewed yachts see August 2027 spoken for before spring. Owners publish 2027 rates in autumn 2026; priority-listed clients choose while the calendar is full. Reference pricing (Greek Charter Index 2026): crewed sailing catamarans EUR 18,900 to 48,000 per week net at 16 to 22 metres; motor yachts EUR 21,000 to 75,000 at 22 to 31 metres and 59,900 to 150,000 at 35 to 40.",
    yachtRecs: [
      { kind: "Crewed sailing catamaran 16-22m", cabins: "4-5 cabins", crew: "2-4 crew", weekly: "€18,900 - €48,000 (Greek Charter Index 2026)", fitFor: "The family default - stability and space" },
      { kind: "Motor yacht 22-31m", cabins: "4-6 cabins", crew: "3-6 crew", weekly: "€21,000 - €75,000 (Greek Charter Index 2026)", fitFor: "Speed between anchorages at the busiest time" },
      { kind: "Motor yacht 35-40m", cabins: "5-6 cabins", crew: "5-7 crew", weekly: "€59,900 - €150,000 (Greek Charter Index 2026)", fitFor: "Multi-family August celebrations" },
    ],
    pricingNote: "2026 Charter Index reference bands; owners publish 2027 rate cards in autumn 2026. August has effectively zero discounting - the early mover's advantage is the yacht itself.",
    itinerary: [
      { day: 1, title: "Athens (Alimos) · Poros", body: "Board and slip out of the city. August wisdom: the Saronic first night avoids the open-Aegean crossing on day one." },
      { day: 2, title: "Hydra (early) · Ermioni", body: "Hydra at breakfast, before the day-boats arrive - the crew times the marquee stops against the crowds." },
      { day: 3, title: "Spetses", body: "Old-harbour evening; lunch and swims in the pine coves on the way." },
      { day: 4, title: "Dokos · Kythnos", body: "Wild-anchorage swim stop, then the crossing to Kolona timed to the forecast." },
      { day: 5, title: "Serifos or Sifnos", body: "Lee-side bays chosen on the day - August rewards captains with options, and this coast is full of them." },
      { day: 6, title: "Polyaigos", body: "The Aegean's clearest water; in August its emptiness feels like a magic trick." },
      { day: 7, title: "Paros · Naoussa", body: "Naoussa finale - your crew has the dinner table that August walk-ins cannot get." },
    ],
    whyGeorgeYachts: [
      "August 2027 is decided in autumn 2026: the priority list exists precisely for these weeks.",
      "Crews and captains who work the crowd calendar - marquee harbours early, wild anchorages when the day-boats arrive.",
      "Straight answers: if a yacht or a week is wrong for August, George says so before you commit.",
    ],
    faq: [
      { q: "How far in advance should I book August 2027?", a: "Treat autumn 2026 as the deadline for first choice. The most requested crewed yachts see August spoken for months before summer, and the specific combination you want - the right yacht, the right week - is exactly what disappears first. Late deals exist in August, but the yacht you actually wanted is rarely among them." },
      { q: "Is Greece too crowded in August?", a: "The famous harbours are at full volume - that is half the fun and the whole point of a yacht: you visit the marquee stops on your own schedule and sleep in bays the crowds cannot reach. A good crew choreographs the week around the calendar: Hydra at breakfast, Polyaigos at noon, dinner tables pre-arranged." },
      { q: "August or September for 2027?", a: "If school terms bind you, August. If they do not, early September gives you the same warm sea with the crowds gone and more negotiating room - it is the month experienced charterers quietly prefer. Both reward early booking; August simply punishes lateness harder." },
    ],
    seoTitle: "Yacht Charter Greece August 2027 | The Weeks That Go First",
    seoDescription: "August 2027 crewed yacht charter in Greece: the most requested month, when to book, reference pricing and crowd-smart routing via George Yachts.",
  },

  {
    slug: "yacht-charter-greece-september-2027",
    urlPath: "/yacht-charter-greece-september-2027",
    eyebrow: "September 2027 · The Connoisseur's Month",
    h1: "Yacht Charter in Greece, September 2027",
    tagline: "The warmest sea of the year, the crowds gone, the Meltemi fading. The first September 2027 charter went to signatures in July 2026 - fourteen months out.",
    quickAnswerQ: "Why book September 2027 in Greece now, a year ahead?",
    quickAnswerA: "Because the people who know the Greek season best move first: the first September 2027 charter reached signatures in July 2026, fourteen months out. September is the connoisseur's month - the Aegean at its warmest after the long summer, the Meltemi fading, anchorages half empty, and adult company in every harbour. Owners publish 2027 rate cards in autumn 2026. Reference pricing (Greek Charter Index): crewed catamarans EUR 17,000-90,000 per week net by size; motor yachts EUR 17,500-47,500 at 18-25m and EUR 35,900-75,000 at 26-31m.",
    yachtRecs: [
      { kind: "Crewed sailing catamaran", cabins: "4-5 cabins", crew: "3-6 crew", weekly: "€17,000 - €43,500 (Greek Charter Index 2026)", fitFor: "Couples groups - flat decks, warm water" },
      { kind: "Crewed sailing yacht 24-31m", cabins: "3-4 cabins", crew: "3-5 crew", weekly: "€24,000 - €49,000 (Greek Charter Index 2026)", fitFor: "September is Greece's finest sailing month" },
      { kind: "Motor yacht 22-31m", cabins: "4-6 cabins", crew: "3-6 crew", weekly: "€21,000 - €75,000 (Greek Charter Index 2026)", fitFor: "The open-Cyclades route August makes difficult" },
    ],
    pricingNote: "2026 Charter Index reference bands; owners publish 2027 rate cards in autumn 2026. September is the one month where early conversations sometimes do find genuine rate flexibility.",
    itinerary: [
      { day: 1, title: "Athens (Alimos) · Kea", body: "The season's gentlest boarding: warm evening, empty quay at Vourkari, dinner steps from the tender." },
      { day: 2, title: "Kythnos · Kolona", body: "The sandbar to yourselves - September's signature experience is August's postcard without the fleet." },
      { day: 3, title: "Sifnos · Vathy", body: "The island's food scene at its unhurried best; the chapel bay flat as glass." },
      { day: 4, title: "Folegandros", body: "The chora at dusk with tables free - the fading Meltemi opens the whole southwest Cyclades." },
      { day: 5, title: "Ios · Manganari", body: "The warmest swimming of the entire year - the sea holds its accumulated summer heat into October." },
      { day: 6, title: "Paros · Antiparos channel", body: "Soros and the channel anchorages, then Naoussa without the queue." },
      { day: 7, title: "Return via Kea", body: "One last long lunch at anchor. Disembark rested, not relieved." },
    ],
    whyGeorgeYachts: [
      "George made the public case for September - and the market is catching up: the first September 2027 contract signed fourteen months early.",
      "Priority 2027 access: your brief waits at the front of the queue when owners open the calendars in autumn 2026.",
      "Honest brokerage: September's few real trade-offs (shorter days, late-month weather variance) are told to you before you book, not after.",
    ],
    faq: [
      { q: "Is September really better than August in Greece?", a: "For couples and adult groups, usually yes: the sea is warmer than June, the Meltemi fades through the month, anchorages empty out, and the islands stay fully open. The honest trade-offs are shorter days and a little more weather variance in the final week. Families tied to school terms keep August; nearly everyone else who tries September repeats it." },
      { q: "When should I book September 2027?", a: "The serious answer: now. The first September 2027 charter reached signatures in July 2026. Owners publish 2027 rate cards in autumn 2026, and September weeks on the most loved yachts are increasingly early-decided as more charterers discover the month. A no-commitment priority brief costs five minutes." },
      { q: "How warm is the sea in Greece in September?", a: "At or near its warmest of the entire year - the sea lags the air by weeks, so after the long Greek summer the Aegean enters September holding its accumulated heat and stays swimmable through the month and often well into October. If long swims are the point of the charter, September beats June comfortably." },
    ],
    seoTitle: "Yacht Charter Greece September 2027 | Book Early",
    seoDescription: "September 2027 crewed yacht charter in Greece: warmest sea, no crowds, fading winds, and the first 2027 contracts already signing.",
  },
];

export function getBottomFunnelPageBySlug(slug) {
  return BOTTOM_FUNNEL_PAGES.find((p) => p.slug === slug) || null;
}
