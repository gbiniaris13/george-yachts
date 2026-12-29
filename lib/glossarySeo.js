// Glossary / Definitions Hub  -  Phase 7 Round 15 (2026-05-12).
// Single source of truth for the UHNW yacht-charter definitions
// that power /glossary and /glossary/[slug] (37 terms as of
// 2026-06 — the GLOSSARY array below is the source of truth).
//
// Why this exists: definition pages are the highest-leverage content
// type for both Google featured snippets AND AI-engine citations
// (ChatGPT, Perplexity, Claude, Gemini). When a UHNW buyer asks "what
// is APA in yacht charter" the LLM looks for an authoritative,
// well-structured, schema-marked definition source. This file gives
// us all of those at one stroke.
//
// Data contract per entry:
//   slug             string   -  URL slug at /glossary/[slug]
//   term             string   -  canonical display name
//   alsoKnownAs      [string]  -  synonyms / acronyms  -  improves rankings
//                                for variations of the same query
//   category         string   -  pricing | charter-types | yacht-types
//                                | operations | crew | specs | legal
//   shortDefinition  string   -  ≤220 chars. Featured-snippet target.
//                                Must answer the "what is X" query in
//                                one declarative sentence.
//   longDefinition   string   -  200-400 words of expanded context with
//                                concrete numbers, real-world examples.
//   whyItMatters     string   -  UHNW-specific framing: why a buyer
//                                cares about this term.
//   examples         [{title, body}]  -  1-2 realistic scenarios
//   faq              [{q, a}]  -  4-6 follow-up questions
//   relatedTerms     [string]  -  slugs of 3-5 related definitions
//   relatedPages     [{title, url}]  -  internal links to existing pages
//   seoTitle         string
//   seoDescription   string
//   canonical        string

export const GLOSSARY_TERMS = [
  // ─────────────────────────────────────────────────────────────
  // PRICING & CONTRACTS
  // ─────────────────────────────────────────────────────────────
  {
    slug: "apa",
    term: "APA (Advance Provisioning Allowance)",
    // 2026-08-15 GSC strike: "advanced provisioning allowance" (15 imp,
    // pos 18.1) and "advanced provisioning allowance in yachting" (9 imp,
    // pos 18.0) are the misspelling searchers actually type. It was not
    // listed anywhere on the page.
    alsoKnownAs: [
      "Advance Provisioning Allowance",
      "Advanced Provisioning Allowance",
      "Provisioning Allowance",
    ],
    category: "pricing",
    shortDefinition:
      "APA is an upfront sum, and the MYBA contract fixes how it works rather than what it costs: in practice it runs from about 20% of the base charter fee on a sailing yacht to about 40% on a motor yacht, because the figure tracks fuel burn. It is paid before embarkation to cover the yacht's running expenses during your charter: fuel, food, drink, port fees, and laundry.",
    longDefinition:
      "The Advance Provisioning Allowance is the single most misunderstood line item in yacht chartering. It is not a deposit, a tip, or a tax. It is a working float held by the captain in trust to pay the operating expenses of the yacht while it is under your command. " +
      "On a Greek charter the MYBA contract fixes the mechanism, not the rate: in practice APA runs at **20 to 30% of the base charter fee on a sailing yacht or catamaran and 30 to 40% on a motor yacht**, because the figure tracks fuel burn (a 50 metre motor yacht at 20 knots burns a great deal more than a 24 metre sailing yacht under canvas). " +
      "What APA covers: diesel, gasoline for the tender, drinking water, food and beverages provisioned to your preferences, port and marina fees, harbour clearance, customs costs, communications, and laundry. What APA does NOT cover: the crew gratuity (separate), personal expenses ashore, dive certifications, and any third-party services the captain books on your behalf (e.g. a private chef ashore). " +
      "At the end of the charter the captain produces a full reconciliation. If you spent less than the APA, the balance is refunded in cash or wire. If you spent more, you settle the difference on the day of disembarkation. UHNW buyers should expect to see every receipt  -  a serious captain hands over a folder, not a verbal summary.",
    whyItMatters:
      "APA is the difference between a quoted charter price and the actual cash you will commit. A 35 to 40 metre motor yacht at EUR 59,900 to 150,000 a week on the Greek Charter Index 2026 carries an APA of 30 to 40% of that base before you board, EUR 18,000 to 48,000 held by the captain. If your broker is not framing APA, season, and gratuity in the same conversation as the base fee, you are not talking to a broker who prices whole weeks.",
    examples: [
      {
        title: "Motor yacht, 26 to 31 metres, Athens to the Cyclades, 7 nights",
        body: "Index 2026 band: EUR 35,900 to 75,000 a week. APA at 30 to 40%, EUR 10,800 to 30,000, wired before embarkation. Fuel first, then food, drink and berths; the unspent balance refunded against receipts on the morning you step off.",
      },
      {
        title: "Sailing catamaran, 20 to 22 metres, Ionian, 7 nights",
        body: "Index 2026 band: EUR 31,500 to 43,500 a week. APA at 20 to 30%, EUR 6,300 to 13,050. A sheltered week under sail burns the least fuel of any yacht type, and most of the float comes back.",
      },
    ],
    faq: [
      {
        q: "Is APA refundable if I spend less than the deposit?",
        a: "Yes. Any APA not consumed during the charter is refunded to you at disembarkation, in cash or by bank wire soon after. The captain provides a full receipt-backed reconciliation.",
      },
      {
        q: "Can the captain ask for additional APA mid-charter?",
        a: "Yes, if the yacht's consumption exceeds the initial estimate (long passages, heavy guest hospitality, premium spirits). A professional captain flags this well before the float runs down and shows the running ledger before requesting a top-up.",
      },
      {
        q: "Is APA the same on a sailing yacht as on a motor yacht?",
        a: "No. Sailing yachts and catamarans burn less fuel and run on 20 to 30% APA. Motor yachts run 30 to 40%, with the fast planing hulls and the yachts above 50 metres at the top of that band.",
      },
      {
        q: "Who controls how APA is spent?",
        a: "The captain spends APA in line with your stated preferences, agreed in the preference sheet before embarkation. You can request specific wines, brands, dietary restrictions, fuel limits  -  the captain is bound by your direction but has full discretion within it.",
      },
      {
        q: "Is APA paid to the broker or directly to the yacht?",
        a: "Under the MYBA contract the APA goes to the stakeholder, the agency named on page one to hold the money, and it is made available to the captain before you board. If it reaches the broker first, the broker has to pass it on right away.",
      },
      // 2026-08-15 GSC strike: the bare-acronym cluster. "advance
      // provisioning allowance" (35 imp, pos 13.1), "apa yachting" (20 imp,
      // pos 12.1), "apa in yachting" (18 imp, pos 13.8), "apa charter
      // meaning" (7 imp, pos 8.7). The page defined APA at length but no
      // single block answered the acronym question on its own, which is
      // what a featured snippet and an AI citation both need.
      {
        q: "What does APA stand for in yachting?",
        a: "APA stands for Advance Provisioning Allowance. It is often written as Advanced Provisioning Allowance, but Advance is the correct MYBA term. It is the sum you wire before embarkation so the captain has working funds for everything the yacht consumes during your week: fuel, food and drink, port and marina fees, water, customs clearance and laundry. It is not a deposit, not a tip, and not a tax. On a Greek charter it is set at 20 to 30% of the base charter fee on a sailing yacht or catamaran and 30 to 40% on a motor yacht, and whatever is left unspent is returned to you at disembarkation against receipts.",
      },
      // 2026-08-15 GSC strike: "apa charter" (25 imp, pos 10.2), "apa boat"
      // (18 imp, pos 13.7), "apa water charter" (13 imp, pos 5.1). Plain
      // -language variants from people who have just seen APA on a quote.
      {
        q: "What is APA on a boat charter, in plain terms?",
        a: "Think of it as the yacht's running-costs float, paid up front and spent on your behalf. Your quoted charter fee buys the yacht and its crew. It does not buy the diesel you burn, the food and wine you drink, the berths you take in Mykonos or Hydra, or the laundry. Those are paid from the APA, which the captain holds and spends against the preference sheet you fill in before the charter. At the end of the week he hands over a full reconciliation with receipts: underspend comes back to you, overspend is settled on the morning you step off.",
      },
    ],
    relatedTerms: ["gratuity", "myba-contract", "charter-fee", "greek-vat", "provisioning"],
    relatedPages: [
      { title: "Complete 2026 Greek charter pricing guide", url: "/greek-yacht-charter-2026-complete-pricing-guide" },
      { title: "Charter cost calculator", url: "/tools/charter-cost-calculator" },
    ],
    seoTitle: "What Is APA? Advance Provisioning Allowance Explained",
    seoDescription:
      "APA is an upfront sum, 20-40% of base by yacht type, covering running costs: fuel, food, port fees. Full breakdown with real Greek-market numbers.",
    canonical: "https://georgeyachts.com/glossary/apa",
  },

  {
    slug: "gratuity",
    // 2026-10-07: the door from the fact to the week (app/components/BridgeLine.jsx).
    bridge: { text: "To see the week the gratuity sits on:", href: "/crewed-catamaran-charter-cyclades", label: "crewed catamaran charter in Greece, from EUR 17,000 a week" },
    term: "Gratuity (Crew Tip)",
    alsoKnownAs: ["Crew Gratuity", "Yacht Tip", "Crew Tip"],
    category: "pricing",
    shortDefinition:
      "Gratuity is a separate cash tip paid to the yacht's crew at the end of a successful charter, customarily 10-15% of the base charter fee. It is not included in the charter fee or the APA. On a crewed catamaran from EUR 17,000 a week, this house shows the gratuity as a separate line on the proposal, so the all-in figure of about EUR 22,000 is known before you sign.",
    longDefinition:
      "Crew gratuity is the most personal cost line of a yacht charter and the one most often left out of comparison spreadsheets. The convention this house quotes, and the one the Greek market works to, is **10 to 15% of the base charter fee, at the guest's discretion**, never of the total invoiced amount (which includes APA, VAT and any positioning fee). " +
      "What sets the percentage: service quality, crew size, charter length, and the guest's own benchmark. Within the band the guest decides; the top of it, 15%, says the crew transformed the week. The percentage is of the base rate on the Greek Charter Index 2026. " +
      "How to pay: cash to the captain at disembarkation, in euros, in a sealed envelope. The captain distributes among the crew according to the yacht's own arrangement. One envelope, to the captain, is the form; splitting it by hand undermines the captain's authority. " +
      "Bank transfer is acceptable on long charters or where cash logistics are difficult, but cash on the morning of disembarkation is the convention and what crews remember.",
    whyItMatters:
      "Gratuity is the line item that determines whether the crew remembers your name and gives you priority next season. The Greek charter community is small, captains talk to each other, and a reputation for fair gratuity opens doors to yachts that are nominally booked out.",
    examples: [
      {
        title: "Motor yacht, 26 to 31 metres, 7 nights, crew of four or five",
        body: "Index 2026 band: EUR 35,900 to 75,000 a week. Gratuity at 10 to 15% of the base: EUR 4,000 to 9,750, in cash, one envelope to the captain, who distributes it among the crew.",
      },
      {
        title: "LA PELLEGRINA 1, 50 metres, 7 nights, nine crew",
        body: "Rate card: EUR 180,000 to 235,000 a week. Gratuity at 10 to 15% of the base: EUR 18,000 to 35,250. The top of the band is for the week the crew made: the shore excursions nobody asked for, the birthday nobody mentioned, the anchorage nobody knew.",
      },
    ],
    faq: [
      {
        q: "Is the gratuity included in the charter fee?",
        a: "No. The base charter fee covers the yacht and its crew's salaries. Gratuity is a separate, voluntary tip paid by the charterer to the crew at the end of the charter.",
      },
      {
        q: "What's the standard tip for a Greek yacht charter?",
        a: "10 to 15% of the base charter fee, at your discretion. The top of the band is for a crew that made the week; the percentage is of the base rate, never of the APA or the VAT.",
      },
      {
        q: "Do I tip in cash or by bank transfer?",
        a: "Cash in euros on the morning of disembarkation is convention. Bank transfer is acceptable on long charters but loses the personal moment with the captain.",
      },
      {
        q: "Do I tip the crew individually or as a group?",
        a: "One envelope to the captain, who distributes among the crew. Tipping individual crew members directly is considered poor form and undermines the captain's authority.",
      },
      {
        q: "Is gratuity taxable in Greece?",
        a: "The gratuity sits outside the charter fee and the APA and does not appear on the charter invoice; it is handed to the crew, not to the yacht's operating company. How the crew declare it is a matter for them and their flag state, and this house does not advise on tax.",
      },
    ],
    relatedTerms: ["apa", "myba-contract", "charter-fee", "captain", "stewardess"],
    relatedPages: [
      { title: "Complete 2026 Greek charter pricing guide", url: "/greek-yacht-charter-2026-complete-pricing-guide" },
      { title: "How a Greek yacht charter works", url: "/how-it-works" },
    ],
    seoTitle: "Yacht Charter Crew Gratuity: How Much to Tip",
    seoDescription:
      "Crew gratuity is 10 to 15% of the base charter fee, at your discretion, paid in cash to the captain at disembarkation. Full etiquette guide from George Yachts.",
    canonical: "https://georgeyachts.com/glossary/gratuity",
  },

  {
    slug: "delivery-fee",
    term: "Delivery Fee",
    alsoKnownAs: ["Repositioning Fee", "Yacht Delivery Charge", "Positioning Fee"],
    category: "pricing",
    shortDefinition:
      "A delivery fee is a charge billed when the yacht must travel from its home base to your chosen embarkation port  -  and back afterwards  -  usually invoiced at the yacht's daily running cost or a flat negotiated rate.",
    longDefinition:
      "Most yachts in Greece are based in three home ports: Athens (Alimos, Lavrion, Olympic Marine), Corfu, and Rhodes. If your itinerary embarks elsewhere  -  say, you want to start from Mykonos  -  the yacht has to travel there before you board and return after you disembark. That cost is the delivery fee. " +
      "Two common models. **(1) Time charter at daily rate**: the yacht runs to your start point and you pay 1/7th of the weekly charter fee per delivery day. A 24-hour passage from Athens to Mykonos at a yacht's €150,000/week rate costs about €21,500 each way. " +
      "**(2) Negotiated flat fee**: smaller and mid-tier yachts often quote a fixed delivery  -  e.g. €4,000 each way from Athens to Mykonos. Always cheaper than the time-charter model but only available with operators that have flexible scheduling. " +
      "When delivery is waived: if the yacht is already in your start port (often the case in peak season as the fleet redistributes), or if your itinerary ends back at the home base, the delivery may be cancelled or halved. A good broker checks the yacht's pre/post-charter calendar before quoting and negotiates the waiver.",
    whyItMatters:
      "Delivery is the cost line where unsophisticated brokers cost their clients €15-30k unnecessarily. A UHNW buyer should be told before signing where the yacht is positioned and whether the delivery can be eliminated by adjusting the embarkation port by 30 nautical miles. That conversation separates a transactional broker from a relationship broker.",
    examples: [
      {
        title: "Yacht based Athens, charter embarks Mykonos",
        body: "Alimos to Mykonos is 90 nautical miles on the house table: four to five hours on a planing hull at 22 to 25 knots, about ten at a displacement nine. The delivery is quoted per yacht by the owner on the delivery line, usually the yacht's daily rate for the days at sea plus fuel, and it is a figure to ask for on the specific yacht rather than to estimate.",
      },
      {
        title: "Yacht based Corfu, charter embarks Kefalonia",
        body: "Time at sea: ~6 hours each way. Often waived entirely on Ionian-based yachts since the fleet expects to reposition for charters across the chain.",
      },
    ],
    faq: [
      {
        q: "Is the delivery fee always charged?",
        a: "No. If the yacht is already positioned at your embarkation port, or if your start and end are at its home base, delivery is typically waived.",
      },
      {
        q: "Can I negotiate a delivery fee?",
        a: "Yes  -  and you should. Delivery is one of the most negotiable items in a charter contract. A skilled broker can often eliminate or halve it by adjusting embarkation timing or routing.",
      },
      {
        q: "Does the delivery fee come with VAT?",
        a: "Yes. In Greece in 2026 delivery is invoiced at the same VAT rate as the charter fee, whatever certified rate applies to that yacht.",
      },
      {
        q: "Who pays the fuel for the delivery passage?",
        a: "The fuel cost for delivery is part of the delivery fee under a flat-rate model, or drawn from the APA if the delivery is treated as a charter day.",
      },
    ],
    relatedTerms: ["apa", "charter-fee", "embarkation", "greek-vat", "myba-contract"],
    relatedPages: [
      { title: "Complete 2026 Greek charter pricing guide", url: "/greek-yacht-charter-2026-complete-pricing-guide" },
    ],
    seoTitle: "What Is a Yacht Charter Delivery Fee?",
    seoDescription:
      "Delivery fees cover repositioning the yacht to your embarkation port. Often negotiable, sometimes waivable, with real Greek-market numbers.",
    canonical: "https://georgeyachts.com/glossary/delivery-fee",
  },

  {
    slug: "greek-vat",
    term: "Greek VAT on Yacht Charters",
    alsoKnownAs: ["Greek Charter VAT", "Charter VAT 5.2-13%", "Greek Yacht Tax"],
    category: "pricing",
    shortDefinition:
      "Greek charter VAT has two statutory rates: 13% for commercial crewed charters longer than 48 hours (every weekly charter) and 24% for short, static or bareboat arrangements. In practice most weekly charters are invoiced BELOW the statutory figure: 2026 rate sheets show 5.2%, 6.5%, 7.8% or 12% depending on the yacht's certification and itinerary. Your written quote states the exact rate for the specific yacht.",
    longDefinition:
      "Greece sets a **reduced statutory VAT rate of 13% on commercial crewed yacht charters that exceed 48 hours** (Law 5073/2023), with the **standard 24%** applying to short charters of 48 hours or less, static charters and bareboat. On top of that sits a licence-based reduction system: yachts holding the relevant certification (the Protocol of General Inspection classification) are invoiced on a reduced taxable value, cutting the effective rate by 40 to 60% depending on the certification and the itinerary. " +
      "**What 2026 rate sheets actually show, yacht by yacht:** 5.2% on large yachts certified for international cruises (we see it on 44 to 50 metre charters), 6.5% on yachts certified for Greek-waters cruises (common on crewed catamarans and certified motor yachts of every size), 7.8% on some short-range Argosaronic itineraries, and 12% on yachts invoiced from the 24% base with a 50% reduction (common on motor yachts without the lower certification). The same model of yacht can carry a different rate than her sister ship, because the rate follows the individual yacht's papers, not the type. " +
      "**What VAT applies to:** the base charter fee, the delivery fee, and any extras invoiced through the yacht's operating company. **What VAT does NOT apply to:** the APA reconciliation (the spend itself carries its own VAT in the captain's receipts), the gratuity, and any direct payments to external vendors (a private chef ashore, a helicopter transfer arranged outside the yacht). " +
      "Even at the statutory ceiling, Greece is one of the most favourable charter VAT regimes in the Mediterranean: level with Croatia's 13% and well below Spain (21%) and Italy (22%). With the certification reductions, the invoiced Greek rate is frequently the lowest in the Mediterranean outright.",
    whyItMatters:
      "VAT is a real five-figure line item on a luxury charter, and the certified rate is money in your pocket: on a €150,000 week, 6.5% instead of 13% is €9,750 back. A broker who quotes every yacht at one flat rate, any flat rate, is not reading the yacht's papers. George quotes the exact certified rate for each yacht in writing before you commit.",
    examples: [
      {
        title: "€150,000 weekly crewed charter on a yacht certified at 6.5%",
        body: "VAT at 6.5%: €9,750. Total invoice: €159,750 + APA + gratuity. The same week on a 12% yacht carries €18,000 of VAT, and the statutory ceiling of 13% would be €19,500. The certification difference is real money.",
      },
      {
        title: "Short charter of 48 hours or less, or a static charter",
        body: "These fall under the standard 24% statutory rate rather than 13%, before any certification-based reduction. A day charter or a yacht hired while it stays on the berth does not qualify for the weekly crewed treatment.",
      },
    ],
    faq: [
      {
        q: "Is Greek charter VAT 13%, 12% or 6.5%?",
        a: "All of these exist, plus 5.2% and 7.8%, because the invoiced rate follows the individual yacht's certification and itinerary. The statutory rates are 13% for crewed charters over 48 hours and 24% otherwise; licence-based reductions of 40 to 60% then produce the invoiced figures. On 2026 rate sheets, weekly charters run from 5.2% on large internationally certified yachts, through 6.5% and 7.8%, to 12%. Your quote states the exact rate for your yacht.",
      },
      {
        q: "Is VAT included in the charter quote?",
        a: "Some brokers quote pre-VAT (cleaner for comparison), some quote inclusive. Always ask: 'Is this number gross or net of VAT, and at which certified rate?' The difference between 5.2% and 13% matters at scale.",
      },
      {
        q: "Can I reclaim Greek VAT as a non-EU resident?",
        a: "Generally no on charter services consumed in Greece. VAT recovery on services for personal consumption is not available under EU rules, regardless of resident status.",
      },
      {
        q: "Does the APA also get VAT?",
        a: "The APA itself does not. The expenses paid from APA do, every receipt the captain provides will show local VAT on fuel, food, port fees, all already paid by the time you settle the reconciliation.",
      },
      {
        q: "Is there a way to legally reduce Greek VAT on a charter?",
        a: "Yes, and it is built into the system rather than a trick: charter a yacht whose certification carries the reduced taxable value. That is the difference between 13% and 6.5% or 5.2% on the invoice, and it is one of the specific things George checks when shortlisting yachts for you. The rate is set by the yacht's papers and the itinerary, and it is stated in your contract.",
      },
    ],
    relatedTerms: ["apa", "charter-fee", "delivery-fee", "myba-contract"],
    relatedPages: [
      { title: "Complete 2026 Greek charter pricing guide", url: "/greek-yacht-charter-2026-complete-pricing-guide" },
      { title: "Greek yacht charter vs Mediterranean alternatives 2026", url: "/blog" },
    ],
    seoTitle: "Greek Charter VAT: The Rate That Lands on Your Invoice",
    seoDescription:
      "Greek charter VAT in practice: 5.2%, 6.5%, 7.8% or 12% by the yacht's certification, under the statutory 13%/24%. What 2026 rate sheets actually show.",
    canonical: "https://georgeyachts.com/glossary/greek-vat",
  },

  {
    slug: "myba-contract",
    // 2026-10-07: the door from the fact to the week (app/components/BridgeLine.jsx).
    bridge: { text: "To charter on this form, with every line itemised before you sign:", href: "/crewed-yacht-charter-greece", label: "crewed yacht charter in Greece, from EUR 17,000 a week" },
    term: "MYBA Charter Contract",
    alsoKnownAs: ["MYBA Agreement", "MYBA Standard", "MYBA Form"],
    category: "legal",
    shortDefinition:
      "The MYBA Charter Agreement is the industry-standard contract for luxury yacht charters worldwide, published by the Mediterranean Yacht Brokers Association. It governs deposit, APA, cancellation, liability, and crew obligations. This house writes every Greek charter week on this form, with the base fee, the APA, the yacht's certified VAT rate and the gratuity set out line by line before you sign; crewed weeks from EUR 17,000.",
    longDefinition:
      "MYBA  -  the **Mediterranean Yacht Brokers Association**  -  publishes the standard form charter agreement that most crewed charters in the Mediterranean use, and every charter this house writes. The MYBA form is the equivalent of an ISDA in finance: a known, predictable, lawyer-tested document that protects both charterer and yacht owner, and that no serious broker would deviate from without explicit reason. " +
      "**What MYBA covers:** the base charter fee, the deposit schedule (50% on contract signing, 50% 30 days before embarkation is most common), the APA percentage, the duration, the cruising area, exclusions (e.g. 'no waters east of longitude X'), force majeure, owner's cancellation rights, weather-day mechanics, and the post-charter inventory reconciliation. " +
      "**Why MYBA over a bespoke contract:** your counsel will recognise MYBA, and a bespoke contract costs review time the form does not. Owners prefer the form because it protects their asset under a known liability regime, and it has been refined over decades of real-world disputes, so most edge cases are already resolved on the page. " +
      "**MYBA vs alternatives:** YACOA (Yacht Charter Operators Association) publishes a similar form used in some non-Mediterranean markets. Caribbean brokers occasionally use the CYBA (Charter Yacht Brokers Association) form. For Greece in 2026, MYBA is the standard George Yachts uses on every charter  -  anything else should raise a question.",
    whyItMatters:
      "MYBA is the moat between you and a six-figure problem. If something goes wrong  -  a force majeure cancellation, a mid-charter weather event, an injury aboard  -  the MYBA form has the answer. Without it, you are in court in a foreign jurisdiction. UHNW charterers should ask one question before any contract signing: 'Is this MYBA-standard?' If the answer is anything but yes, walk.",
    examples: [
      {
        title: "Standard deposit schedule on a €200,000 charter",
        body: "Contract signing: 50% (€100,000). 30 days before embarkation: 50% balance + 30% APA = €160,000. Total wired before boarding: €260,000.",
      },
      {
        title: "Force majeure clause activation",
        body: "If a government-imposed shutdown or extreme weather event prevents charter, MYBA Clause 19 governs whether the charter is postponed, refunded, or partially refunded. Most 2020 COVID charters were postponed without penalty under this clause.",
      },
    ],
    faq: [
      {
        q: "Is the MYBA contract negotiable?",
        a: "Some clauses yes  -  the cancellation schedule, the cruising area, the inclusion or exclusion of specific items. The core liability framework is rarely modified because doing so undermines the protections that make MYBA valuable.",
      },
      {
        q: "Who drafts the MYBA contract?",
        a: "The broker drafts using MYBA's published template, populating with the specific yacht, dates, fees, and itinerary. Both charterer and yacht owner (or their representatives) sign.",
      },
      {
        q: "Do I need a lawyer to review a MYBA contract?",
        a: "Your own counsel will recognise the form, and a lawyer familiar with MYBA spots non-standard amendments quickly. This house sends the completed agreement before signature so you can have it reviewed if you wish; the decision is yours and nothing moves until you are comfortable.",
      },
      {
        q: "What happens if the yacht is double-booked?",
        a: "MYBA's Clause 6 addresses this: if the yacht is unable to deliver, the owner refunds 100% of deposits and APA, and is liable for the charterer's reasonable costs of finding equivalent alternative chartering  -  capped per the clause. In practice serious brokers prevent double-booking via the yacht's central calendar.",
      },
      {
        q: "Is MYBA recognised in Greek courts?",
        a: "Yes. MYBA contracts are typically governed by English law with arbitration in London, but Greek courts recognise the choice-of-law clause for charter disputes. The form is well-tested across European jurisdictions.",
      },
    ],
    relatedTerms: ["apa", "gratuity", "charter-fee", "delivery-fee"],
    relatedPages: [
      { title: "How a Greek yacht charter works", url: "/how-it-works" },
      { title: "Charter timeline", url: "/charter-timeline" },
    ],
    seoTitle: "MYBA Charter Contract: The Standard Agreement",
    seoDescription:
      "MYBA is the standard charter contract of the Mediterranean and of every charter this house writes. Clauses, deposits and protections explained.",
    canonical: "https://georgeyachts.com/glossary/myba-contract",
  },

  {
    slug: "charter-fee",
    term: "Charter Fee (Base Fee)",
    alsoKnownAs: ["Base Charter Rate", "Weekly Rate", "Charter Hire Fee"],
    category: "pricing",
    shortDefinition:
      "The charter fee is the base weekly rate paid for the use of the yacht and its crew. It excludes APA, VAT, delivery fees, and crew gratuity  -  all of which are billed separately.",
    longDefinition:
      "When a yacht is quoted at '€150,000 per week,' that figure is the **charter fee** alone. It is the cost of renting the vessel and retaining its full crew for seven days within an agreed cruising area. The charter fee includes the yacht itself, the crew's wages, insurance, normal maintenance and consumables (linens, cleaning products, basic galley equipment), and use of the standard onboard amenities (tenders, water toys, sun beds). " +
      "**What the charter fee does NOT include  -  the four other cost buckets:** (1) APA at 20-40% of the charter fee by yacht type, covering fuel, food, drink, and port fees; (2) Greek VAT at the yacht's certified rate (5.2-13%) on the charter fee + delivery; (3) Delivery fee if the yacht must reposition; (4) Crew gratuity at 10-15% of the charter fee, paid at disembarkation. " +
      "**Charter-fee anatomy by yacht type, from the Greek Charter Index 2026 (weekly, base only):** motor yachts 22 to 25 m EUR 21,000 to 47,500, 26 to 31 m 35,900 to 75,000, 35 to 40 m 59,900 to 150,000, above 50 m 162,500 to 235,000; crewed sailing yachts 24 to 31 m 24,000 to 55,000; catamarans from 17,000 at 15 m, 18,900 to 48,000 at 16 to 19 m, 31,500 to 43,500 at 20 to 22 m, 54,900 to 90,000 at 23 to 24 m. The Index carries no gulet band. " +
      "**Seasonal multipliers on the base fee:** July-August carries the highest rate (the published number). The Greek Charter Index puts the shoulder months, May and late September to October, at 15 to 25% below peak pricing, and April and late October lower still on many rate cards. May and shoulder-September are the sweet spot for value-quality balance.",
    whyItMatters:
      "Comparing two yachts by charter fee alone misleads. A 26 to 31 metre motor yacht at EUR 35,900 to 75,000 on the Greek Charter Index 2026 carries APA of 30 to 40%; a 20 to 22 metre catamaran at 31,500 to 43,500 carries 20 to 30%; the VAT depends on each yacht's certification, 5.2 to 12%; a positioning fee, where one applies, is quoted per yacht by the owner. The all-in figure is the one to compare, and the calculator produces it for any band.",
    examples: [
      {
        title: "Full cost of a 26 to 31 metre motor yacht week at the top of its band",
        body: "Charter fee: EUR 65,000. APA at 35%: EUR 22,750. VAT on the fee at a 6.5% certification: EUR 4,225 (the 13% ceiling would be 8,450). Gratuity at 12%: EUR 7,800. **All-in before any positioning fee: about EUR 99,775.** Positioning, where the yacht must move to meet you, is quoted per yacht by the owner.",
      },
      {
        title: "Same yacht in June, 20% below peak on the Index",
        body: "Charter fee: EUR 52,000. APA at 35%: EUR 18,200. VAT at 6.5%: EUR 3,380. Gratuity at 12%: EUR 6,240. **All-in: about EUR 79,820**, the shoulder saving on the Index, same yacht, same crew, same islands.",
      },
    ],
    faq: [
      {
        q: "Why isn't APA included in the charter fee?",
        a: "Because APA covers consumables that vary wildly between charterers  -  a guest list of 12 vs 4, premium spirits vs house wine, long passages vs short hops. Pooling APA with the base fee would force every charter to pay average  -  which means light users subsidise heavy users.",
      },
      {
        q: "Are the crew's wages included in the charter fee?",
        a: "Yes. The crew is paid by the yacht owner from the charter fee. Crew gratuity at the end is additional and goes directly to the crew.",
      },
      {
        q: "Is the charter fee negotiable?",
        a: "On standard yachts in peak season (July and August), rarely. On shoulder dates and on yachts with open calendars some owners move; any reduction is the owner's decision, quoted per yacht, never assumed. A broker who never asks is not advocating for you.",
      },
      {
        q: "What's the difference between weekly charter fee and daily rate?",
        a: "Crewed charters are quoted weekly because the seven-night week is the operational standard and the Index is built on it. The five-night Saronic week, the shortest programme this house writes, is quoted by the owner from the weekly rate. Anything shorter is day hire, a different business with different operators.",
      },
    ],
    relatedTerms: ["apa", "gratuity", "delivery-fee", "greek-vat", "myba-contract"],
    relatedPages: [
      { title: "Complete 2026 Greek charter pricing guide", url: "/greek-yacht-charter-2026-complete-pricing-guide" },
      { title: "Charter cost calculator", url: "/tools/charter-cost-calculator" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Yacht Charter Fee: What's Included & What's Not",
    seoDescription:
      "The charter fee is only one of five cost buckets in a yacht charter. Full breakdown of fee, APA, VAT, delivery, and gratuity with Greek-market 2026 numbers.",
    canonical: "https://georgeyachts.com/glossary/charter-fee",
  },

  // ─────────────────────────────────────────────────────────────
  // CHARTER TYPES
  // ─────────────────────────────────────────────────────────────
  {
    slug: "crewed-charter",
    term: "Crewed Charter",
    alsoKnownAs: ["Fully Crewed Charter", "Term Charter", "Full Service Charter"],
    category: "charter-types",
    shortDefinition:
      "A crewed charter is a yacht hire that includes a professional crew  -  captain, chef, deckhands, stewards  -  who run the vessel and serve the guests. It is the standard model for luxury Mediterranean chartering.",
    longDefinition:
      "On a crewed charter, the yacht arrives at your embarkation port with a full professional crew aboard. The captain handles navigation, mooring, and the safety of the vessel. The chef plans the menu in advance based on your preference sheet and cooks every meal. Stewardesses serve, manage your cabins, and tend bar. Deckhands operate tenders and water toys, dive lessons, fishing tackle. " +
      "**Crew sizes by yacht length, from the rate cards of the yachts this house represents:** 15 to 16 metre crewed catamarans carry two or three, a captain with a cook-hostess or with a cook and hostess; 20 to 24 metre catamarans three to five crew; 24 to 28 metre motor yachts four to five (NAYLA four, FREEDOM four); 30 to 40 metres six to eight (SUMMER FUN seven, PAREAKI II eight); 45 to 50 metres nine to ten (NORTHWIND II nine, KOKOMO NIGHTS ten, LA PELLEGRINA 1 nine); ELYSIUM, 64 metres, 24 to 28. The crew count is on every card. " +
      "**What a crewed charter is NOT:** it is not a hotel-on-water with rigid service. The crew tailors every day to your preferences. You set the itinerary at the morning briefing (or via preference sheet pre-charter), choose the menu, decide whether to anchor for swimming or push to the next port. The captain advises on weather and routing but the guest principal directs. " +
      "**Crewed vs bareboat:** crewed is the UHNW standard. Bareboat (you skipper, no crew) is a different product targeting experienced sailors on small sailing yachts and catamarans, typically 40-55 feet. A crewed superyacht and a bareboat are not in the same market. " +
      "**The long answer:** what a crewed luxury charter is, who is aboard and what a week in Greece costs all-in from EUR 30,000, with the yachts named, is set out in [the crewed luxury yacht charter article](/blog/crewed-luxury-yacht-charter-explained). The rates by yacht type and the fleet itself are on [crewed yacht charter Greece](/crewed-yacht-charter-greece), the page this definition supports.",
    whyItMatters:
      "Crewed chartering is what makes a yacht week feel like a luxury hotel without the constraints. UHNW buyers comparing 'yacht charter vs villa' usually find that a crewed yacht  -  with chef-quality food, full bar, and the ability to move between islands daily  -  at €150k/week is comparable to a five-star villa at €40k/week once you add catering, drivers, transfers, and staff.",
    examples: [
      {
        title: "Seven nights on PAREAKI II, 39 metres, twelve guests",
        body: "Crew of eight. Daily routine: breakfast on demand, morning swim or shore excursion, lunch aboard or ashore, afternoon on the toys, sunset cocktails, dinner aboard. The guest principal sets every variable; the captain sets the anchorage.",
      },
      {
        title: "Seven nights on EFFIE STAR, a 15.6 metre Lagoon 51 for ten",
        body: "Captain and cook-hostess aboard, from EUR 17,000 a week on the Index: the smallest crewed week this house places, the same preference sheet, the same chef at the table, on a scale where the captain also drives the tender.",
      },
    ],
    faq: [
      {
        q: "Do I tip the crew on a crewed charter?",
        a: "Yes. Crew gratuity of 10-15% of the base charter fee is paid in cash at disembarkation. See our Gratuity glossary entry for the full convention.",
      },
      {
        q: "Can I bring my own chef on a crewed charter?",
        a: "Technically yes, but the yacht's chef will refuse to cook in parallel and the dynamic becomes awkward. If you have a specific dietary need or want your private chef for special meals, brief the yacht's chef well in advance  -  most accommodate.",
      },
      {
        q: "Does the crew live on the yacht with us?",
        a: "Yes. Crew quarters are separate from guest cabins, usually in the bow or amidships below deck. Guests rarely see the crew off-duty.",
      },
      {
        q: "Can the captain refuse to take us somewhere?",
        a: "Yes  -  the captain has final authority for safety. If wind, sea state, or guest fitness levels make a passage unsafe, the captain redirects. Force majeure clauses in MYBA address this.",
      },
      // 2026-07-27 GSC strike: "crew coordination luxury yacht charter"
      // (38 impressions, position 28.6) ranked here with no answer on how
      // crew coordination actually works before and during the week.
      {
        q: "Who coordinates the crew on a luxury yacht charter?",
        a: "The captain runs the crew aboard; the broker runs the coordination before you board. It works in three stages. Before the charter, you complete a preference sheet (menus, allergies, drinks, bed configuration, celebrations, children's ages, water toys, pace) and the broker passes it to the captain and chef so provisioning is bought against your answers, not a generic list. On embarkation day the captain holds a short briefing: safety, the week's weather picture, and the shape of day one. During the week, the daily rhythm is set at breakfast between you and the captain, and the crew reorganises around it. You never task individual crew members; one conversation with the captain moves the whole boat.",
      },
      {
        q: "How far ahead should the crew be briefed?",
        a: "Fourteen days before embarkation is the working standard, and it is the difference between a good week and a seamless one. Specialist requests need longer: certified kosher provisioning wants 3 to 5 days' ordering lead on top, a children's programme or a dive instructor is a crew-placement question best raised at booking, and specific water toys (e-foils, Seabobs) have to be on the yacht before she leaves her home port.",
      },
    ],
    relatedTerms: ["bareboat-charter", "captain", "stewardess", "yacht-chef", "myba-contract"],
    relatedPages: [
      { title: "How a Greek yacht charter works", url: "/how-it-works" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    // 2026-08-06 (job 19) — this page carries 182 impressions across
    // "what is a crewed luxury yacht charter", its question-mark variant, and
    // "what is a crewed yacht charter", at positions 17.1, 19.7 and 45.6, and
    // it has taken ZERO clicks in 90 days. Two reasons, both in the snippet.
    // The searcher types "luxury" and the title did not contain it. And the
    // description opened by dating itself to 2026, which is the wrong year to
    // wave at someone in August planning next summer. "The Standard" told
    // nobody anything; the crew ladder is the thing worth clicking for.
    seoTitle: "What Is a Crewed Luxury Yacht Charter? Captain, Chef, Crew",
    seoDescription:
      "A crewed luxury yacht charter comes with its crew already aboard: captain, chef, stewardesses. What each does, and how crew scales from 3 to 25 by yacht size.",
    canonical: "https://georgeyachts.com/glossary/crewed-charter",
  },

  {
    slug: "bareboat-charter",
    term: "Bareboat Charter",
    alsoKnownAs: ["Bareboat Hire", "Self-Skippered Charter", "No-Crew Charter"],
    category: "charter-types",
    shortDefinition:
      "A bareboat charter is a yacht hire without a professional crew  -  the charterer or a friend skippers the vessel themselves. It requires recognised sailing certifications and is limited to smaller sailing yachts and catamarans.",
    longDefinition:
      "Bareboat chartering puts the charterer in the captain's chair. You collect the yacht from the base, you navigate, you cook, you anchor every evening. The yacht-management company hands over the keys after a technical briefing and you bring it back at the end of the week. " +
      "**Certifications required in Greece:** at least one person aboard must hold an internationally recognised sailing qualification  -  typically RYA Day Skipper or above, ASA 104, IYT Bareboat, or equivalent. A second crew member must hold at least Competent Crew or hold a Greek-recognised radio operator's licence. The Greek Coast Guard checks these documents on departure. " +
      "**What yachts are available bareboat:** sailing yachts 30-55 feet, catamarans 38-50 feet, motor yachts under 50 feet (rare in Greece). Above these sizes, bareboat is not offered  -  the yacht's value and complexity require professional crewing. " +
      "**Bareboat vs crewed cost:** the bareboat operators publish their own weekly rates, per boat, and they sit below a crewed week because you are the crew. On the Greek Charter Index 2026 the smallest crewed week, a 15 metre catamaran with captain and cook-hostess, lists from EUR 17,000. The saving is real, but only if the charterer is genuinely qualified and willing to do the work, because bareboat is a vacation that includes labour.",
    whyItMatters:
      "Bareboat is a different product than crewed chartering. UHNW buyers who say 'I want to bareboat' usually want a low-stress crewed week on a smaller yacht  -  in which case they should look at a 15 to 16 metre crewed catamaran with captain and cook, EUR 17,000 to 22,000 a week on the Index (EFFIE STAR, BABALU), not a bareboat. Asking the right qualifying question is the broker's job.",
    examples: [
      {
        title: "Standard bareboat, 45-foot sailing yacht, Cyclades, 7 nights",
        body: "Charter fee: quoted by the bareboat operator, per boat per week. APA: not applicable, you provision yourselves. Fuel and marina fees: paid as you go. The cost is the fee plus your time, your qualifications and the work.",
      },
      {
        title: "Crewed instead: a 15.6 metre catamaran from Athens, 7 nights",
        body: "EFFIE STAR, a Lagoon 51 with captain and cook-hostess: EUR 17,000 to 22,000 a week on the Greek Charter Index 2026, plus APA of 20 to 30% and Greek VAT at the certified rate. Nobody in the party stands a watch, anchors the boat or cooks.",
      },
    ],
    faq: [
      {
        q: "Can I bareboat charter a superyacht?",
        a: "No. Above 50 feet, yachts are exclusively crewed. The skipper certifications required for vessels above this size (Yachtmaster Offshore minimum, often Master 200 commercial) are not held by typical charterers.",
      },
      {
        q: "What licences do I need to bareboat in Greece?",
        a: "At minimum: RYA Day Skipper or equivalent ICC for the skipper, plus VHF radio licence. A crew member with Competent Crew is also normally required.",
      },
      {
        q: "Is bareboat insurance included?",
        a: "Bareboat operators include basic hull insurance with a deductible and sell a waiver against it; both figures are theirs to quote. On a crewed charter under the MYBA form the owner's insurance covers the yacht and the crew, and the charterer's exposure is the security deposit.",
      },
      {
        q: "Can I hire a skipper for a bareboat yacht?",
        // 2026-08-21 (section 5). This answered "yes" and then quoted the
        // daily rate, which is a how-to-buy for a product this house does
        // not broker. The term still gets defined, because that is what a
        // glossary is for; what it no longer does is tell somebody how to
        // arrange one and leave them assuming we would.
        a: "Bareboat operators generally can, and the arrangement is usually called a skippered charter: a professional aboard to run the boat, without the chef and interior crew of a full charter. It is not something George Yachts brokers. This house writes fully crewed weeks only, so if that is what you are after a Greek bareboat operator is the right call and we will say so.",
      },
    ],
    relatedTerms: ["crewed-charter", "day-charter", "cabin-charter", "sailing-yacht"],
    relatedPages: [
      { title: "Sailing yacht charter Greece", url: "/sailing-yacht-charter-greece" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Bareboat Yacht Charter Greece: Rules & Costs",
    seoDescription:
      "Bareboat chartering means renting a yacht without crew: you skipper, and need sailing certifications. Full guide to the Greek bareboat market.",
    canonical: "https://georgeyachts.com/glossary/bareboat-charter",
  },

  // 2026-07-23 — kosher vertical (George's call after an Israeli inquiry).
  // Facts verified against chabad.gr + chabad.org the same day; see the
  // /kosher-yacht-charter-greece pillar for the full sourcing note.
  {
    slug: "kosher-charter",
    term: "Kosher Charter",
    alsoKnownAs: ["Kosher Yacht Charter", "Glatt Kosher Charter", "Shomer Shabbat Charter"],
    category: "charter-types",
    shortDefinition:
      "A kosher charter is a crewed yacht charter where the galley, provisioning and often the itinerary are arranged to meet Jewish dietary law (kashrut) and, when requested, Shabbat observance. In Greece this is genuinely achievable: glatt kosher catering from Athens delivers across the country, including Mykonos and Santorini.",
    longDefinition:
      "A kosher charter adapts three layers of a normal crewed charter. **The food:** options range from sealed glatt kosher meals prepared under rabbinic supervision and delivered to the yacht (3-5 days ordering lead), to the yacht's chef cooking exclusively kosher ingredients with disposable or dedicated equipment, up to a fully koshered galley arranged with the guest's rabbi. **The crew briefing:** what enters the galley, which equipment is reserved, and what does not happen between Friday sunset and Saturday night, all agreed in writing before boarding. **The itinerary:** for Shabbat-observant guests the yacht moors or anchors before candle-lighting on Friday and does not cruise until after havdalah, with the route planned around that rest day rather than against it. " +
      "Greece is unusually well suited to kosher chartering: Chabad houses operate in Athens, Thessaloniki, Mykonos, Crete and Rhodes; Mykonos has a kosher shop and kosher catering; and Athens is roughly a 2-hour nonstop flight from Tel Aviv with about 50 direct flights weekly in season.",
    whyItMatters:
      "For observant families the kosher layer decides whether a charter happens at all. A broker who arranges certified provisioning, briefs the crew in writing and designs the route around Shabbat removes the single biggest barrier between an observant family and a week in the Cyclades - and Greece's real kosher infrastructure makes it work in practice, not just on paper.",
    examples: [
      {
        title: "Shabbat-aware Cyclades week, crewed catamaran",
        body: "Sunday embark from Athens after the morning Tel Aviv flight. Kea, Syros, Mykonos midweek with a Chabad evening ashore, Delos and Rhenia, then moored at Mykonos before Friday sunset. Shabbat at rest, Saturday-night sail, Athens disembark.",
      },
      {
        title: "Sealed glatt meal service on a 30m motor yacht",
        body: "Glatt kosher meals prepared in Athens under rabbinic supervision, delivered sealed to the yacht before departure and restocked at Mykonos. The galley serves the rest of the party normally; the kosher service stays sealed end-to-end.",
      },
    ],
    faq: [
      {
        q: "Can a non-kosher yacht serve kosher food?",
        a: "Yes, with the right format. Sealed glatt meal service works on any yacht because nothing is cooked aboard. Stricter standards - dedicated equipment or a koshered galley - are arranged case by case and agreed with the guest (and their rabbi, if desired) before the charter.",
      },
      {
        q: "Does a kosher charter cost more?",
        a: "The yacht's base rate does not change. Kosher catering and island delivery are provisioning costs that run through the APA, and lead time matters more than money: glatt delivery to the islands needs 3-5 days notice.",
      },
      {
        q: "Can the yacht sail on Shabbat?",
        a: "That is the guest's call, not the broker's. For Shabbat-observant parties the itinerary is designed so the yacht is moored or anchored before Friday sunset and stays at rest until Saturday night; other guests simply enjoy a slower mid-charter day.",
      },
    ],
    relatedTerms: ["crewed-charter", "apa", "preference-sheet", "charter-fee"],
    relatedPages: [
      { title: "Kosher yacht charter in Greece - the full guide", url: "/kosher-yacht-charter-greece" },
      { title: "Greek charter for Israeli clients", url: "/yacht-charter-greece-israeli-clients" },
      { title: "2027 charter calendar - join the priority list", url: "/yacht-charter-greece-2027" },
    ],
    seoTitle: "Kosher Charter Meaning: How It Works in Greece",
    seoDescription:
      "What a kosher yacht charter is, how glatt provisioning and Shabbat-aware itineraries work aboard, and why Greece is the most kosher-capable option.",
    canonical: "https://georgeyachts.com/glossary/kosher-charter",
  },

  {
    slug: "day-charter",
    term: "Day Charter",
    alsoKnownAs: ["Daily Yacht Charter", "Day Hire", "Single-Day Charter"],
    category: "charter-types",
    // 2026-08-06 (George's call) — the site is coming out of day charter
    // entirely. We broker weekly fully crewed charters, and a site that also
    // appears to sell day hire is a site that reads as a general boat agency
    // to both a reader and a language model. The URL stays, because it holds
    // real search visibility and because a glossary that refuses to define a
    // common term is a worse glossary. What changes is the position: this
    // defines the term, states plainly that it is not our product, and shows
    // the arithmetic that sends a serious buyer to the week.
    shortDefinition:
      "A day charter in Greece is a yacht hired for eight to twelve hours, leaving and returning to the same port on the same day, booked directly with a day-hire operator. George Yachts Brokerage House writes fully crewed weeks only, from EUR 17,000 a week for a catamaran with her crew, and the five-night Saronic programme from Athens is the shortest week it writes. If you are in Greece for a week, George sends two or three real yachts with their rate cards within 24 hours; WhatsApp +1 786 798 8798.",
    // 2026-10-07 (George, from the recovery plan): rebuilt as an explanation.
    // What a day charter is, why this house writes weeks only, the five-night
    // Saronic week as the shortest programme, the weekly entry price. No
    // day-rate table: this house holds no day-hire cards and quotes none.
    longDefinition:
      "**What a day charter is.** A yacht with her crew for a single day. You board in the morning, usually from Alimos, Flisvos or one of the Athens Riviera marinas, cruise to a bay or two, swim, take lunch aboard or at a taverna ashore, and are back on the quay by evening. It is sold by day-hire operators, per boat per day, and the price rises with the length of the boat and with the month. Nobody sleeps aboard, the menu is the operator's, and the route is whatever can be sailed and returned from in eight to twelve hours. " +
      "**Why George Yachts writes weeks only.** A crewed week is a different product, not a longer day. The yacht becomes the hotel: you wake in a bay no road reaches, the chef cooks from the preference sheet you filled in before you flew, and the itinerary is written around your party rather than around the return to base. A day hire and a crewed week share a quay and nothing else, and a house that sells both reads as a general boat agency, to a reader and to a search engine alike. So this house writes fully crewed weeks in Greek waters, the Saronic, the Cyclades and the Ionian, boarding on whichever day suits you, and points a day-hire enquiry to the operators who do that well. " +
      "**The shortest programme: the five-night Saronic week.** From Alimos to Aegina, Poros, Hydra and Spetses, Aegina 18 nautical miles out, Poros 30, Hydra 35 on the house table, every night aboard, and back in Athens on the sixth day. It is the programme for a party with five or six days in Greece who would otherwise book two or three day hires and sleep in a hotel between them. " +
      "**The weekly entry price.** A fully crewed catamaran in Greece starts from EUR 17,000 a week for the yacht and her crew, about EUR 22,000 all in with APA and VAT, and a crewed motor yacht from EUR 17,500; one price per yacht per week, never by the head, from the Greek Charter Index 2026. The five-night programme is quoted by the owner from that weekly rate, and the crew gratuity stays separate and at your discretion.",
    whyItMatters:
      "Most people who ask for a day charter are in Greece for a week and have not yet been told what a crewed week costs. Two or three day hires in one trip cost more than the five-night Saronic week and give none of the nights aboard, none of the chef, none of the waking up somewhere new. The honest first question is not how much for a day, but how many days you are in Greece.",
    examples: [
      {
        title: "The arithmetic from Athens",
        body: "Three day hires from the Athens Riviera in one week, each back at base by evening, against the five-night Saronic week from Alimos: Aegina 18 nautical miles, Poros 30, Hydra 35 on the house table, every night aboard, the chef cooking from the APA, the five nights quoted by the owner from the weekly Index rate.",
      },
      {
        title: "The Mykonos comparison",
        body: "A day hire on a 35 metre motor yacht in July is quoted by its operator per day. The same class on the Index lists at EUR 59,900 to 150,000 for a week with the crew, and for a party already on the island the week reaches Delos, Paros, Naxos and Santorini, 80 nautical miles south, which no day trip returns from.",
      },
    ],
    faq: [
      // 2026-07-14 - Brand Radar missed query: "Athens private boat tour
      // 1 day with skipper" had no exact-match answer on the site.
      // 2026-08-06 (George's call) — this answer used to open with "Yes." and
      // read as an offer. George Yachts brokers weekly fully crewed charters
      // and does not broker day hire. The page keeps its glossary duty, which
      // is to define the term accurately and to be citable, but it no longer
      // sells something we do not sell. The tax point stays because it is a
      // real and useful difference most day-hire buyers are never told.
      {
        q: "Can I book a private one-day boat tour from Athens?",
        a: "Not through us. George Yachts brokers weekly fully crewed charters, and day hire is a different business with different operators, so we would be the wrong introduction. If a single day is genuinely what you want, book directly with a day-hire operator out of Alimos, Flisvos or the Athens Riviera marinas. One thing worth knowing before you do: charters of 48 hours or less carry Greek VAT at the standard 24%, while a weekly crewed charter is taxed at its yacht's reduced certified rate, so the per-day cost gap is wider than the headline prices suggest.",
      },
      // 2026-08-01 SD-1 — cannibalization fix. GSC July: "motor yacht
      // charter greece prices" ranked BOTH /weekly-yacht-charter-rates-greece
      // (11.7) and this glossary page (19.6), splitting the signal. This FAQ
      // answers the weekly-intent visitor honestly and hands the exact-match
      // anchor to the page that should own the query.
      {
        q: "I searched for weekly prices and landed here - where is the weekly rate card?",
        a: "This page covers single-day hire. For weekly figures, our motor yacht charter Greece prices are published on the weekly rate card at /weekly-yacht-charter-rates-greece, listed by yacht size and season from the live rate cards of the yachts here, with the APA, VAT and gratuity layers broken out so the all-in number is visible before you inquire.",
      },
      // 2026-08-01 SD-1.1 — "day yacht" (22 impressions, pos 10.7) was in
      // the mined table and got skipped in batch #1; George's honesty check
      // caught the silent omission.
      {
        q: "What is a day yacht?",
        a: "A day yacht is simply a yacht set up for single-day hire: crewed, provisioned for a day's running, and back at base by evening. In Greece that fleet runs from small motor boats to 40m superyachts. We do not place day yachts. The reason is not snobbery, it is that the two products are not comparable: if you book a day yacht more than twice in the same trip you have already spent more than a short crewed charter would have cost, and you have had none of the week.",
      },
      {
        q: "Can I sleep aboard on a day charter?",
        a: "No. A day charter explicitly excludes overnight accommodation. If you want to sleep aboard, you book a crewed charter; the shortest this house writes is the five-night Saronic week from Athens.",
      },
      {
        q: "What is the difference between a day charter and a term charter?",
        a: "A day charter embarks and disembarks the same day. A term charter is nights aboard, typically seven, with the crew, the menu and the itinerary written around your party; the five-night Saronic week from Athens is the shortest programme this house writes, and a crewed catamaran starts from EUR 17,000 a week.",
      },
      {
        q: "Is a day charter cheaper than a week charter divided by 7?",
        a: "No. A day-hire operator prices the crew time, the fuel and the week he cannot sell into the single day, so a day is a far larger share of a weekly rate than one seventh. The weekly rate on the Greek Charter Index 2026 is one price per yacht with the crew included.",
      },
      // 2026-07-22 feeder: GSC shows day-intent queries landing here (991
      // impressions) while the business sells weeks — answer the question
      // they haven't asked yet.
      {
        q: "We are in Greece for a week anyway. Is one day on a yacht the right call?",
        a: "Honestly, usually not. If you have five to seven days in Greece, two or three day charters cost more than the five-night Saronic week where you sleep aboard, wake in a different bay, and the chef cooks to your taste. Tell us your dates and party size and we will price the week, with no obligation. The 2027 weekly calendars are already open for those planning ahead.",
      },
      {
        q: "Can I do a day charter on a superyacht?",
        a: "Some superyachts accept day charters, with very high minimums set by the owner and only outside the peak. In July and August the yachts above 35 metres are on weekly contracts; on the Greek Charter Index 2026 that class lists at EUR 59,900 to 150,000 a week and above 50 metres at 162,500 to 235,000.",
      },
    ],
    relatedTerms: ["crewed-charter", "bareboat-charter", "charter-fee", "tender"],
    relatedPages: [
      { title: "2027 charter calendar - join the priority list", url: "/yacht-charter-greece-2027" },
      // SD-1: the crawlable exact-match anchor for the query this page was
      // cannibalizing from the weekly rate card (FAQ text alone is not a link).
      { title: "Motor yacht charter Greece prices - weekly rate card", url: "/weekly-yacht-charter-rates-greece" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
      { title: "Charter cost calculator", url: "/tools/charter-cost-calculator" },
    ],
    // 2026-08-06 (job 8) — third cannibalisation of the day. This page was
    // ranking 17.8 on "motor yacht charter greece prices", a weekly-intent
    // query, purely because its title carried a price range with no unit.
    // /weekly-yacht-charter-rates-greece owns that query and sits at 11.1.
    // "Per Day" makes the unit explicit so the two stop overlapping, and it is
    // a better title for its own term either way.
    // 2026-08-06 — first attempt dropped the phrase "Day Yacht Charter
    // Greece" from this title entirely. That was wrong and George caught the
    // principle: this page holds 1.860 impressions and 11 clicks at position
    // 11.2, and that phrase is what holds them. Goal one is the ranking. So
    // the matching phrase stays at the front and the weekly frame follows it,
    // which changes what the reader is told without throwing away the
    // position that lets us tell them anything at all.
    seoTitle: "Day Yacht Charter Greece vs a Full Week: The Arithmetic",
    seoDescription:
      "What a day charter in Greece is, why this house writes crewed weeks only, the five-night Saronic week as the shortest programme, and the weekly entry price.",
    canonical: "https://georgeyachts.com/glossary/day-charter",
  },

  {
    slug: "cabin-charter",
    term: "Cabin Charter",
    alsoKnownAs: ["Per-Cabin Charter", "Cabin Booking", "Shared Charter"],
    category: "charter-types",
    shortDefinition:
      "A cabin charter is a yacht booking where the charterer rents one or more cabins (not the entire yacht), sharing the vessel with other unrelated guests. Common on gulets and a small subset of catamarans.",
    longDefinition:
      "Cabin chartering inverts the standard yacht-charter business model. Instead of one party paying for the whole yacht, multiple unrelated parties each pay for their cabins and share the saloons, sun decks, and dining. It is closer to a cruise ship cabin than a yacht charter in the traditional sense. " +
      "**Where cabin charter operates in Greece:** principally on **gulets** (traditional Turkish-built wooden yachts, 25-35 metres, 6-8 cabins), and on a handful of larger catamarans and small expedition vessels. Almost no luxury motor yacht offers cabin charter  -  the model conflicts with privacy expectations. " +
      "**Cabin-charter pricing in Greece, 2026:** gulet cabins €700-€2,200 per person per week in peak season, including meals and a fixed group itinerary. The price per cabin is dramatically lower than chartering the whole yacht, but the experience is fundamentally different: you do not control the route, the menu, the music, or who you eat dinner with. " +
      "**Cabin charter vs villa share:** cabin chartering is the yacht-world equivalent of booking a single room in a boutique hotel rather than renting the whole villa. Right for solo travellers, young couples on tight budgets, and anyone whose priority is exposure to a region rather than privacy or curation.",
    whyItMatters:
      "Cabin chartering is not a UHNW product. If a buyer is comparing cabin charter to whole-boat charter, they are not yet in the luxury charter market. The product George Yachts brokers is exclusively whole-yacht (term) chartering. Knowing the difference protects the buyer from booking the wrong product for their expectations.",
    examples: [
      {
        title: "Gulet cabin charter, 8 cabins, Bodrum-Symi-Rhodes, 7 nights",
        body: "Per-person rate: €1,400 including breakfast, lunch, dinner aboard. Whole-boat charter of the same gulet: €11,200 base + extras. Cabin model attracts ~8 unrelated guests.",
      },
    ],
    faq: [
      {
        q: "Can I cabin-charter a superyacht?",
        a: "No. Superyacht owners do not allow cabin chartering  -  the privacy mismatch is total. Cabin charter is a gulet-and-small-catamaran product.",
      },
      {
        q: "Who sets the itinerary on a cabin charter?",
        a: "The operator sets a fixed published itinerary in advance. As a cabin charterer you choose the dates and route from their published options, not bespoke routing.",
      },
      {
        q: "Will I share meals with strangers?",
        a: "Yes. All meals are served at a common table. If you want private dining, you need whole-yacht (term) charter, not cabin charter.",
      },
      {
        q: "Is cabin charter the cheapest way to experience a luxury yacht?",
        a: "It is the cheapest way to spend nights on a yacht, but it is not a 'luxury yacht experience'  -  the service, food, and privacy levels are categorically different from term chartering on a comparable yacht.",
      },
    ],
    relatedTerms: ["crewed-charter", "day-charter", "gulet", "charter-fee"],
    relatedPages: [
      { title: "Gulet charter Greece", url: "/gulet-charter-greece" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Cabin Yacht Charter: What It Is & Pricing",
    seoDescription:
      "Cabin charter is renting a single cabin on a shared yacht, common on gulets. Full breakdown of pricing, limitations, and when it's the right choice.",
    canonical: "https://georgeyachts.com/glossary/cabin-charter",
  },

  // ─────────────────────────────────────────────────────────────
  // YACHT TYPES
  // ─────────────────────────────────────────────────────────────
  {
    slug: "superyacht",
    term: "Superyacht",
    alsoKnownAs: ["Luxury Yacht", "Mega Yacht"],
    category: "yacht-types",
    shortDefinition:
      "A superyacht is any private yacht of 24 metres (78 feet) or longer. Above 50 metres the term 'megayacht' is sometimes used, and above 80 metres the vessel is regulated as a commercial-passenger ship in many flag states.",
    longDefinition:
      "The 24-metre threshold for 'superyacht' status is not a marketing convention  -  it is a regulatory line. At 24m and above (gross tonnage typically 200+ GT) a yacht falls under the **Large Yacht Code (LY3)** in MCA-registered jurisdictions, requires a commercial-grade captain, must hold expanded liability insurance, and is subject to safety equipment requirements (life raft capacity, fire suppression, navigation redundancy) that smaller yachts are not. " +
      "**Superyacht size brackets, market vocabulary 2026:** 24-35m  -  'small superyacht' or 'compact superyacht'; 35-50m  -  'mid-size superyacht'; 50-70m  -  'megayacht'; 70-100m  -  'large megayacht' or 'gigayacht'; 100m+  -  'gigayacht' exclusively. " +
      "**What distinguishes a superyacht from a yacht in chartering terms:** dedicated crew quarters (so guests never share corridors with crew), full beam master suite, multiple decks, on-board tender garage, swim platform, water-toy storage, often a beach club and spa. Below 24m many of these are compressed or absent. " +
      "**Superyacht charter market, Greece 2026:** on the Greek Charter Index the yachts above 50 metres list at EUR 162,500 to 235,000 a week net base and the 35 to 40 metre band at EUR 59,900 to 150,000; the largest hulls that visit Greek waters are quoted on request rather than listed.",
    whyItMatters:
      "Calling a yacht a 'superyacht' commits to a service standard, a regulatory regime, and a price ceiling. UHNW buyers who say 'superyacht' usually mean 'discreet, private, with full crew'  -  but the term has technical meaning. Knowing where the line is matters for legal review, insurance disclosure, and matching expectations.",
    examples: [
      {
        title: "Entry to the class: SUMMER FUN, 30.8 metres",
        body: "Admiral 101, six cabins for twelve, seven crew, stabilised at anchor and under way, EUR 45,000 to 65,000 a week on the rate card: the volume of a superyacht at the price of the 26 to 31 metre Index band.",
      },
      {
        title: "The top of the Greek list: LA PELLEGRINA 1, 50 metres",
        body: "Couach 164, five cabins for twelve, nine crew, EUR 180,000 to 235,000 a week. Above her, ELYSIUM at 64 metres is certified for up to 49 guests at EUR 162,500. The yachts above 70 metres are rare in Greek waters and mostly base in Monaco or Antibes; this house does not pretend to represent them.",
      },
    ],
    faq: [
      {
        q: "What's the difference between a superyacht and a megayacht?",
        a: "Convention only. 'Superyacht' covers 24m+; 'megayacht' is informally used for 50m+. There is no regulatory definition of 'megayacht'  -  both are superyachts under maritime law.",
      },
      {
        q: "Is every 24m+ yacht a 'superyacht' for charter purposes?",
        a: "Not necessarily for marketing  -  older or workmanlike 24m yachts may not present as 'luxury'. But regulatorily, yes, every 24m+ vessel is a superyacht under MCA and equivalent codes.",
      },
      {
        q: "Are superyachts more expensive per metre than smaller yachts?",
        a: "Generally yes. Cost per metre scales superlinearly because crew size, fuel, and complexity scale faster than length. A 60m superyacht does not cost 2x a 30m  -  it costs 5-8x.",
      },
      {
        q: "How fast can a superyacht charter book in peak season?",
        a: "The top 20 Greek superyachts in July-August are typically committed 12-18 months in advance. Booking by January for the following July is the realistic window. The fleet's deeper tier (40-55m, lower mileage) has more late availability.",
      },
    ],
    relatedTerms: ["megayacht", "motor-yacht", "sailing-yacht", "captain", "myba-contract"],
    relatedPages: [
      { title: "Superyacht charter Greece", url: "/superyacht-charter-greece" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "What Is a Superyacht? Definition & Sizes",
    seoDescription:
      "A superyacht is any yacht 24m or longer  -  a regulatory line, not just marketing. Full breakdown of size brackets, costs, and how to charter one in Greece.",
    canonical: "https://georgeyachts.com/glossary/superyacht",
  },

  {
    slug: "megayacht",
    term: "Megayacht",
    alsoKnownAs: ["Gigayacht (100m+)", "Large Superyacht"],
    category: "yacht-types",
    shortDefinition:
      "A megayacht is an informal market term for a superyacht of 50 metres or more. Above 100 metres the term 'gigayacht' applies. Megayachts represent the top 5% of the global charter fleet.",
    longDefinition:
      "'Megayacht' has no regulatory definition  -  it is a market term that captures the visual and operational distinctiveness of yachts above 50 metres. Above this length a yacht has multiple guest decks, a dedicated beach club, often a helipad, owner's apartment with private terrace, a tender garage that swallows two large tenders plus jet skis and water toys, and crew quarters separated by a deck and a half from guest spaces. " +
      "**Megayacht charter economics 2026:** weekly rates €450,000 to €1,800,000 in the 50-80m range. APA scales to 25-30% (the absolute APA number can hit €450,000+). Crews of 12-25. Charter availability in Greece is shallow  -  most yachts at this size keep a French Riviera home base and only enter Greek waters for booked charters. " +
      "**Why megayachts cluster in the Mediterranean rather than the Caribbean:** the Mediterranean has shorter port-to-port distances (so the yacht uses less fuel proportionally), better marina infrastructure for vessels above 60m, and the UHNW client base that books these yachts is summered in Europe. The Caribbean megayacht season is shorter and yacht counts thinner. " +
      "**Megayacht service standard:** the differentiator vs a 35m superyacht is not the food (both have a chef-quality kitchen) but the service ratios. A 70m megayacht with 16 crew serving 12 guests means a 1.3:1 staff-to-guest ratio  -  closer to a five-star hotel than a yacht.",
    whyItMatters:
      "Megayacht is a different market than mid-tier chartering. UHNW buyers comparing a 35m superyacht to a 60m megayacht should know they are comparing two different products  -  the 60m delivers fundamentally more privacy, more amenity, and more service redundancy, not just 'more boat.'",
    examples: [
      {
        title: "Standard megayacht charter, 60m, 7 nights, peak Greek summer",
        body: "Charter fee: €650,000. APA 30%: €195,000. VAT at the 13% ceiling: €84,500 (many yachts this size certify at 5.2%, €33,800). Gratuity 12%: €78,000. Total fully loaded: €1,007,500.",
      },
      {
        title: "Gigayacht charter, 100m+, 7 nights",
        body: "Charter fee €2,200,000+. Limited Greek fleet  -  typically chartered through Monaco-based central agents. APA can exceed €600,000.",
      },
    ],
    faq: [
      {
        q: "What's the largest megayacht available for charter in Greece?",
        a: "As of 2026 the largest yachts regularly available in Greek waters are in the 70-95m range. Yachts above 100m can be chartered to Greece on request but typically position from Monaco or Naples on a delivery basis.",
      },
      {
        q: "How many guests can a megayacht host?",
        a: "Under the 12-passenger rule, no charter-licensed yacht hosts more than 12 overnight guests regardless of size. A 70m megayacht with cabins for 16 guests will only sleep 12 on a charter  -  the extra cabins are for crew overflow or private-use owner family.",
      },
      {
        q: "Are megayachts faster than mid-size superyachts?",
        a: "Generally not. Most megayachts cruise at 12-15 knots, the same speed as a mid-size displacement-hull motor yacht. Speed comes from planing-hull design, which is rare above 50m due to fuel inefficiency at scale.",
      },
      {
        q: "Can I charter a megayacht for less than a week?",
        a: "Some owners accept 4-5 night charters in shoulder seasons. In July-August megayachts are essentially weekly-only. Short charters below 7 nights run at a 25-40% premium per day vs the weekly rate.",
      },
    ],
    relatedTerms: ["superyacht", "twelve-passenger-rule", "captain", "motor-yacht"],
    relatedPages: [
      { title: "Superyacht charter Greece", url: "/superyacht-charter-greece" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Megayacht Charter: What Defines a Megayacht",
    seoDescription:
      "A megayacht is an informal term for 50m+ superyachts. Above 50 metres the Greek Charter Index lists EUR 162,500 to 235,000 a week net base.",
    canonical: "https://georgeyachts.com/glossary/megayacht",
  },

  {
    slug: "motor-yacht",
    term: "Motor Yacht",
    alsoKnownAs: ["Power Yacht", "M/Y"],
    category: "yacht-types",
    shortDefinition:
      "A motor yacht is a yacht propelled entirely by engines, with no sailing capability. Motor yachts dominate the luxury charter market because they offer more space, higher speed, and better stabilisation than equivalent-length sailing yachts.",
    longDefinition:
      "Motor yachts are the default luxury charter platform. Without a mast taking up centre-of-vessel volume, a motor yacht of any length has roughly 30-40% more usable interior space than a sailing yacht of the same length. Engines (twin diesel typically, increasingly hybrid-diesel-electric on new builds) provide consistent speed regardless of wind, which means itineraries can be planned to the hour. " +
      "**Hull types:** **displacement hulls** (most yachts above 30m) cruise at 12-15 knots, very fuel efficient, exceptional stability  -  the standard for week-long charters. **Semi-displacement** and **planing hulls** (some yachts in the 24-40m range, common on Sunseekers, Princesses, Pershings) reach 25-35 knots top speed but burn dramatically more fuel and are less stable at anchor. " +
      "**Why most luxury charterers prefer motor yachts to sailing yachts:** speed flexibility (Mykonos to Santorini in 4 hours instead of 12), interior volume, full air-conditioning capacity, stabilisation systems (gyroscopic stabilisers  -  Seakeeper, Quantum  -  eliminate roll at anchor), and the absence of the technical complexity of sailing. " +
      "**When sailing yachts win over motor yachts:** smaller groups (under 8 guests), buyers who want the sailing experience itself, slower-paced itineraries, and budget-conscious charters (sailing yachts run 30-40% cheaper for equivalent length).",
    whyItMatters:
      "Motor yacht vs sailing yacht is the first technical choice a buyer makes after setting budget and dates. UHNW first-time charterers default to motor without knowing why  -  usually correctly. Experienced sailing-cruise buyers know what they want. The buyer who is genuinely undecided should be qualified into motor for groups of 8+ and for any itinerary with fixed shore-side commitments (weddings, restaurants booked at specific times).",
    examples: [
      {
        title: "Mid-tier motor yacht charter, 30m, 7 nights, Cyclades",
        body: "Charter fee: €110,000. 5 cabins, 4 crew. Cruise speed 13 knots, top speed 16 knots. Stabilisers fitted (zero roll at anchor). Total fully loaded: ~€175,000.",
      },
      {
        title: "High-speed motor yacht, 24m planing hull, Athens Riviera",
        body: "Charter fee: €55,000. Top speed 32 knots, range to Hydra in 90 minutes. Burns 200 litres/hour at cruise  -  higher APA proportionally. Right for buyers who want Athens Riviera + Saronic in 4 nights.",
      },
    ],
    faq: [
      {
        q: "Are motor yachts louder than sailing yachts?",
        a: "Under engine power yes  -  but most luxury motor yachts have excellent insulation. Onboard noise levels at 13 knots are typically 55-60 dBA in the saloon, equivalent to a quiet office. At anchor (engines off, generator running) you hear nothing.",
      },
      {
        q: "Do motor yachts go everywhere sailing yachts go?",
        a: "Mostly yes, and faster. Some shallow anchorages (Donousa, parts of Antiparos) suit sailing yachts with shallower draft. Most published charter anchorages accommodate both.",
      },
      {
        q: "Are motor yachts more expensive than sailing yachts to charter?",
        a: "Yes  -  typically 30-40% more for the same length. The premium covers higher build cost, larger crew (often), and more onboard amenity.",
      },
      {
        q: "What's the most fuel-efficient motor yacht for chartering?",
        a: "Displacement-hull yachts of 30-45m running at 11-13 knots are the efficiency sweet spot. Planing-hull yachts can burn 3-4x the fuel for marginal speed gain, which is why most luxury charterers prefer displacement.",
      },
    ],
    relatedTerms: ["sailing-yacht", "catamaran-charter", "superyacht", "displacement-hull", "flybridge"],
    relatedPages: [
      { title: "Motor yacht charter Greece", url: "/motor-yacht-charter-greece" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "What Is a Motor Yacht? Speed, Range, Stabilisers",
    seoDescription:
      "Motor yachts dominate luxury chartering  -  more space, more speed, full stabilisation. Full guide to motor yacht charter options in Greek waters.",
    canonical: "https://georgeyachts.com/glossary/motor-yacht",
  },

  {
    slug: "sailing-yacht",
    term: "Sailing Yacht",
    alsoKnownAs: ["S/Y", "Sailboat", "Sailing Vessel"],
    category: "yacht-types",
    shortDefinition:
      "A sailing yacht is a yacht equipped with masts and sails as its primary propulsion. Modern luxury sailing yachts also have auxiliary engines and full hotel-grade amenity. They charter at 30-40% lower rates than equivalent-length motor yachts.",
    longDefinition:
      "Modern luxury sailing yachts are not the spartan sailboats of decades past. A 45m sailing yacht charters with a full air-conditioned interior, owner's suite with private terrace, professional chef galley, and the same stabilisation and entertainment systems as a comparable motor yacht. The mast and sail plan add an aesthetic and an experience  -  the option to cross the Aegean under canvas at 9 knots with the engines off  -  that no motor yacht can replicate. " +
      "**Sailing-yacht categories:** **performance sailing yachts** (Wally, Baltic, Hoek) emphasise speed and sailing purity, often with smaller guest accommodation relative to length. **Cruising sailing yachts** (Oyster, Swan, Royal Huisman cruisers) prioritise comfort and amenity, accept lower performance. **Sailing catamarans** are technically sailing yachts but treated as a separate category. " +
      "**Sailing-yacht charter economics:** weekly rates from €25,000 (28m) to €450,000+ (60m+ performance sailing yacht). APA typically 25%  -  sailing reduces fuel consumption significantly. Crew sizes similar to motor yachts of the same length. " +
      "**Why sailing yachts are a different product:** the experience is the sailing. A weekend at anchor on a sailing yacht with the boom hoisted and the boat heeling 10 degrees under canvas is a sensory experience absent from motor yachts. Buyers who specifically want this experience will pay the time penalty (slower passages) for the trade.",
    whyItMatters:
      "Sailing yacht vs motor yacht is partly about money (sailing is cheaper) and partly about temperament. Buyers who want the sailing experience know it. Buyers who don't know they want it should be steered toward motor yachts  -  a forced sailing experience without preference leaves charterers grumbling about slow passages.",
    examples: [
      {
        title: "Cruising sailing yacht, 30m, 7 nights, Ionian",
        body: "Charter fee: €58,000. 4 crew, 4 cabins. Average passages 30-40nm/day at 7-8 knots under canvas. Total fully loaded: ~€90,000  -  40% cheaper than equivalent motor yacht.",
      },
      {
        title: "Performance sailing yacht, 50m, 7 nights, Cyclades",
        body: "Charter fee: €260,000. 9 crew, 5 cabins. Cruise speed under sail 12-15 knots, can pass cruising motor yachts. Premium-segment sailing yachting.",
      },
    ],
    faq: [
      {
        q: "Do I need to know how to sail to charter a sailing yacht?",
        a: "On a crewed sailing yacht, no. The professional crew handles every aspect of sailing  -  you can be entirely a passenger. If you want to take the helm, the captain will teach you in a few hours.",
      },
      {
        q: "Are sailing yachts safer or less safe than motor yachts?",
        a: "Equally safe under professional crewing. Sailing yachts handle heavy weather differently (more comfortable in big seas with sails balancing the boat) but both vessel types meet the same MCA safety standards above 24m.",
      },
      {
        q: "Can a sailing yacht do an island-hopping itinerary like a motor yacht?",
        a: "Yes, with slightly longer passages. Mykonos-Santorini in a motor yacht: 4 hours. Same passage in a sailing yacht at 8 knots: 9 hours. Itineraries need to compress 1-2 stops or extend the charter to give the sailing yacht equivalent coverage.",
      },
      {
        q: "What about catamarans  -  are they sailing yachts?",
        a: "Sailing catamarans yes  -  they're a sub-category. Power catamarans (engine-only) are motor yachts. The catamaran-vs-monohull distinction is separate from sailing-vs-motor.",
      },
    ],
    relatedTerms: ["motor-yacht", "catamaran-charter", "superyacht", "captain"],
    relatedPages: [
      { title: "Sailing yacht charter Greece", url: "/sailing-yacht-charter-greece" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "What Is a Sailing Yacht? Sail vs Power, Explained",
    seoDescription:
      "Sailing yachts charter at 30-40% lower rates than equivalent motor yachts, plus the sailing experience itself. Full guide to luxury sail charter in Greece.",
    canonical: "https://georgeyachts.com/glossary/sailing-yacht",
  },

  {
    slug: "catamaran-charter",
    term: "Catamaran",
    alsoKnownAs: ["Cat", "Multihull", "Power Catamaran", "Sailing Catamaran"],
    category: "yacht-types",
    shortDefinition:
      "A catamaran is a twin-hulled yacht offering exceptional stability, shallow draft, and large deck areas. Modern luxury catamarans (sailing or power) are popular with families and groups who want minimal roll and access to shallow anchorages.",
    longDefinition:
      "Catamarans solve three problems that monohull yachts have: roll, draft, and deck space. With two hulls separated by 8-12 metres of bridge deck, a catamaran rolls almost imperceptibly at anchor or under sail, sits in 1.5m of water (vs 2.5-3m for a monohull of equivalent length), and offers a saloon and aft deck the width of the entire vessel  -  typically 50% more usable horizontal space than a monohull of the same length. " +
      "**Two sub-categories:** **sailing catamarans** (Lagoon, Sunreef, Privilege)  -  twin masts not standard, single tall mast with the rig spanning the bridge deck. Cruise at 8-11 knots under sail. **Power catamarans** (Sunreef Power, Aquila, Silent Yachts)  -  twin diesel or electric powered, no mast. Cruise at 10-18 knots. " +
      "**Why families pick catamarans:** the stability eliminates seasickness in lower-tolerance guests. The shallow draft opens anchorages (Donousa, parts of Lipsi, Skiathos shallows) that monohulls cannot enter. The deck space accommodates large groups socially without crowding. " +
      "**Why luxury solo couples often prefer monohulls:** a catamaran has a different aesthetic. The wide beam makes the yacht look more like a modern beach villa than a classic yacht. Buyers who care about the traditional silhouette tend to choose monohulls.",
    whyItMatters:
      "Catamaran is the answer for groups of 8-12 where seasickness is a concern (children, parents) and where the itinerary prioritises swimming and anchoring over passage-making. Knowing when to recommend a catamaran vs a monohull is one of the most predictive broker-client fit signals.",
    examples: [
      {
        title: "Sailing catamaran, 22m, 7 nights, Cyclades family charter",
        body: "Charter fee: €38,000. 4 cabins, 3 crew. Almost zero roll  -  kids sleep through anchor moves. Total fully loaded: ~€62,000.",
      },
      {
        title: "Luxury power catamaran, 28m Sunreef, 7 nights, Saronic",
        body: "Charter fee: €95,000. 5 cabins, 5 crew. 16-knot cruise. Sits in 1.3m draft  -  accesses anchorages around Spetses that monohulls cannot. Total fully loaded: ~€150,000.",
      },
    ],
    faq: [
      {
        q: "Are catamarans more expensive than monohulls?",
        a: "Roughly equivalent. New-build catamarans cost slightly more per metre, but charter rates land in the same range as comparable monohulls for the same length.",
      },
      {
        q: "Do catamarans handle heavy weather?",
        a: "Modern luxury catamarans handle Force 6 perfectly well. They're stable but slower to recover from very large breaking seas  -  meaning storm tactics are different from monohulls. Professional crews know the differences.",
      },
      {
        q: "Can a catamaran go everywhere a monohull goes?",
        a: "Plus a few places monohulls cannot (shallow anchorages). The only limitation is marina pricing  -  some marinas charge catamarans 1.5x monohull rates because they occupy a wider berth.",
      },
      {
        q: "Sailing or power catamaran  -  which to choose?",
        a: "Sailing catamarans for buyers who want the sailing experience and lower running cost. Power catamarans for buyers who prioritise speed, deck space, and zero noise (electric power cats run silent at anchor).",
      },
      // 2026-08-06 (job 5) — exact-match FAQ. This page holds position 7.6
      // with 81 impressions and zero clicks for "why choose a catamaran
      // charter in greece", while the three commercial catamaran pages sit
      // at 47.3, 71.7 and lower for the same question. The answer was
      // already in the body; it just was not phrased as the question people
      // actually type, so nothing in the snippet matched.
      {
        q: "Why choose a catamaran charter in Greece?",
        a: "Three reasons specific to Greek waters. The Meltemi builds a short, steep chop across the Cyclades from late June to early September, and a catamaran barely rolls in it, which matters if anyone aboard is prone to seasickness. Greek anchorages are often shallow, so a 1.5m draft opens bays around Donousa, Lipsi and Spetses that a monohull of the same length cannot enter. And a Greek charter week is mostly spent at anchor rather than under way, so the full-beam deck and saloon are where the holiday actually happens.",
      },
    ],
    relatedTerms: ["sailing-yacht", "motor-yacht", "draft", "superyacht"],
    relatedPages: [
      { title: "Catamaran charter Greece", url: "/catamaran-charter-greece" },
      // 2026-08-06 (job 5) — the two commercial catamaran pages were not
      // linked from here at all, which is why they rank 40 to 60 places
      // behind a glossary definition for their own buying-intent query.
      { title: "Best catamarans in Greece", url: "/best-catamarans-greece-charter" },
      { title: "Catamaran charter for families", url: "/catamaran-charter-greece-family" },
      // 2026-05-14 — Ahrefs flagged the second entry as a broken link
      // (Power catamaran landing page was never built). Replaced with
      // the existing "Best motor yachts" page which covers the same
      // power-cat search intent (speed + deck space). next.config.mjs
      // also 308-redirects the dead URL for any external referrers.
      { title: "Best motor yachts Greece", url: "/best-motor-yachts-greece-speed" },
    ],
    // 2026-08-06 (job 5) — the query is "why choose a catamaran charter in
    // GREECE" and the old title said neither "why" nor "Greece". Position
    // 7.6 with a title that answers a different question is the textbook
    // zero-click shape.
    seoTitle: "Catamaran Charter in Greece: Stability and Shallow Draft",
    seoDescription:
      "Barely rolls in the Meltemi, sits in 1.5m of water, and gives you the full width of the yacht at anchor. Why families pick a catamaran for a Greek week.",
    canonical: "https://georgeyachts.com/glossary/catamaran-charter",
  },

  {
    slug: "gulet",
    term: "Gulet",
    alsoKnownAs: ["Turkish Gulet", "Traditional Gulet", "Wooden Yacht"],
    category: "yacht-types",
    shortDefinition:
      "A gulet is a traditional wooden-hulled yacht originating from the Bodrum and Marmaris regions of Turkey. Gulets range 20-45 metres, are typically two-masted, and offer a romantic, slow-paced charter experience at moderate prices.",
    longDefinition:
      "Gulets are the Mediterranean equivalent of a Caribbean schooner  -  a traditional working-vessel design (originally sponge-diving boats) rebuilt over the last 40 years as luxury charter yachts. A gulet's hull is solid wood (mahogany, teak, larch), the deck space is generous, the interior is typically wood-panelled cabins with en-suite bathrooms, and the deck features include large dining tables on the aft deck and sun cushions on the foredeck. " +
      "**Gulet sizes and pricing, Greece 2026:** small gulets (20-24m, 6-8 guests): €15,000-€25,000/week. Mid-size (25-32m, 8-12 guests): €25,000-€55,000/week. Large luxury gulets (33-45m, 10-16 guests, but capped at 12 charter guests): €45,000-€140,000/week. " +
      "**Where gulets sail:** historically Turkish waters (Bodrum-Marmaris-Antalya), increasingly the Greek Dodecanese (Symi, Rhodes, Kos, Patmos) and Sporades. Greek gulets are typically Greek-flagged and Greek-crewed, distinguishing them from Turkish gulets in flag, regulation, and cruising area. " +
      "**The gulet aesthetic:** slower than sailing yachts (cruise speed 6-8 knots under engine, sails are largely decorative on most gulets), wider beam than monohulls, lower freeboard. The experience is closer to a floating beach villa than a yacht-charter experience.",
    whyItMatters:
      "Gulets occupy a specific market position: more space and lower cost than monohull sailing yachts, more authentic-Mediterranean character than modern motor yachts, but slower and with less modern amenity. Right for buyers who prioritise atmosphere and budget over speed and contemporary luxury.",
    examples: [
      {
        title: "Mid-size luxury gulet, 32m, 7 nights, Dodecanese",
        body: "Charter fee: €42,000. 6 cabins, 5 crew. Cruise speed 7 knots  -  itinerary covers Rhodes, Symi, Kos at slower pace. Total fully loaded: ~€68,000.",
      },
      {
        title: "Large luxury gulet, 42m, 7 nights, with full amenities",
        body: "Charter fee: €98,000. 8 cabins, 7 crew, jacuzzi on aft deck, water toys, AC throughout. Total fully loaded: ~€155,000.",
      },
    ],
    faq: [
      {
        q: "Are gulets sailing yachts?",
        a: "Technically yes  -  most gulets have masts and sails. In practice the sails are seldom used at full power; gulets cruise primarily under engine. The sailing is more aesthetic than functional on most modern gulets.",
      },
      {
        q: "Are Greek gulets better than Turkish gulets?",
        a: "Different markets. Greek gulets are Greek-flagged, must comply with Greek MCA-equivalent regulations, and offer Greek itineraries. Turkish gulets often offer lower prices but cannot pick up or drop off in Greek ports without complex flag-state paperwork.",
      },
      {
        q: "Can a gulet do a 5-day charter?",
        a: "Yes, gulets are flexible on duration. 5-night charters run at a slight per-night premium to 7-night, typically 10-15% more per day.",
      },
      {
        q: "Is a gulet more comfortable than a sailing yacht?",
        a: "More social space yes  -  gulet decks are vast. Cabin comfort is comparable. Sailing performance is significantly lower  -  if you want the sailing experience, choose a sailing yacht, not a gulet.",
      },
    ],
    relatedTerms: ["sailing-yacht", "cabin-charter", "captain", "charter-fee"],
    relatedPages: [
      { title: "Gulet charter Greece", url: "/gulet-charter-greece" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "What Is a Gulet? The Traditional Wooden Yacht",
    seoDescription:
      "Gulets are traditional wooden yachts offering spacious decks, moderate prices, and authentic Mediterranean atmosphere. Full guide from George Yachts.",
    canonical: "https://georgeyachts.com/glossary/gulet",
  },

  {
    slug: "trawler-yacht",
    term: "Trawler Yacht",
    alsoKnownAs: ["Long-Range Cruiser", "Expedition Yacht"],
    category: "yacht-types",
    shortDefinition:
      "A trawler yacht is a displacement-hull motor yacht designed for long-range, fuel-efficient cruising. They cruise at 10-12 knots, carry large fuel reserves, and prioritise range and seakeeping over speed.",
    longDefinition:
      "Trawler yachts evolved from commercial fishing-trawler design  -  a deep displacement hull, large fuel tanks (often 8,000-20,000 litres), and engines tuned for economy rather than peak speed. The result is a yacht that can cross the Mediterranean non-stop, weather heavy seas comfortably, and burn 30-50% less fuel per nautical mile than a comparable planing-hull motor yacht. " +
      "**Trawler-yacht market in Greece 2026:** a small but growing segment. Brands: Nordhavn, Marlow, Selene, Outer Reef. Yachts typically 18-30m, weekly charter rates €30,000-€95,000  -  lower than equivalent-length performance motor yachts because the build cost is lower and the running cost on the operator is dramatically lower. " +
      "**Why trawler yachts are gaining popularity:** rising fuel costs (Greek diesel hit €1.70/litre in 2025), longer charter itineraries (UHNW buyers wanting 14-day Greece-to-Turkey-to-Croatia tours need range), and the environmental optics (lower fuel burn = lower carbon visible footprint). " +
      "**Trawler vs standard motor yacht:** trawlers sacrifice speed (12 knots vs 16-20 knots) for range and economy. On a 7-night Greek itinerary the speed deficit costs you 1-2 hours per passage day, usually irrelevant. On a 14-night two-country itinerary the range advantage matters significantly.",
    whyItMatters:
      "Trawler yachts are an under-marketed segment. Buyers who care about fuel-efficiency optics, long-range comfort, or who genuinely cruise rather than island-hop have an entire yacht category that brokers rarely lead with. Knowing they exist opens better options for specific buyer profiles.",
    examples: [
      {
        title: "Nordhavn 60 charter, 7 nights, Cyclades + Dodecanese",
        body: "Charter fee: €52,000. APA at 22% (low-consumption profile): €11,440. 4 cabins, 4 crew, 18,000-litre tank means no refuelling needed on the entire 7-night trip.",
      },
    ],
    faq: [
      {
        q: "Are trawler yachts slower than other motor yachts?",
        a: "Yes  -  typically 10-12 knots cruise vs 14-18 for planing or semi-displacement motor yachts. On Greek charter distances this difference is rarely material.",
      },
      {
        q: "Are trawler yachts more comfortable in heavy weather?",
        a: "Yes. Deep displacement hulls and lower beam-to-length ratios make trawler yachts notably more comfortable in Force 5-6 conditions than equivalent planing-hull yachts.",
      },
      {
        q: "Why are trawler yachts cheaper to charter?",
        a: "Lower build cost per metre (less complex engineering than high-performance planing hulls), lower fuel consumption (lower APA), and smaller crew requirements. The savings pass through to charter rates.",
      },
    ],
    relatedTerms: ["motor-yacht", "displacement-hull", "apa", "captain"],
    relatedPages: [
      { title: "Motor yacht charter Greece", url: "/motor-yacht-charter-greece" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Trawler Yacht Charter: Long-Range Luxury",
    seoDescription:
      "Trawler yachts cruise at 10-12 knots with massive fuel range and lower APA. The fuel-efficient alternative to planing motor yachts.",
    canonical: "https://georgeyachts.com/glossary/trawler-yacht",
  },

  // ─────────────────────────────────────────────────────────────
  // OPERATIONS
  // ─────────────────────────────────────────────────────────────
  {
    slug: "twelve-passenger-rule",
    // 2026-10-07: the door from the fact to the week (app/components/BridgeLine.jsx).
    bridge: { text: "To put a party of twelve on one yacht for a week:", href: "/yacht-charter-greece-for-12-guests", label: "the crewed yachts licensed for twelve guests, with their rates" },
    term: "12-Passenger Rule",
    alsoKnownAs: ["12-Pax Rule", "SOLAS 12 Rule", "Charter Passenger Limit"],
    category: "operations",
    shortDefinition:
      "The 12-passenger rule limits any commercially chartered yacht to a maximum of 12 paying guests aboard at any time, regardless of the yacht's size. The rule is set by the SOLAS Convention and enforced globally by flag states and port authorities. For a party of twelve, this house represents eight crewed yachts licensed for twelve guests, from the 24 metre power catamaran ChristAl MiO 80 to LA PELLEGRINA 1 at 50 metres, and ELYSIUM for up to 49, one price per yacht per week.",
    longDefinition:
      "The Safety of Life at Sea (SOLAS) Convention  -  the foundational maritime safety treaty  -  classifies any vessel carrying more than 12 paying passengers as a 'passenger ship' subject to dramatically stricter regulation: structural fire protection equivalent to cruise ships, lifeboat capacity for every soul aboard with required davit launching, additional crew certifications, and commercial-passenger insurance regimes. " +
      "Yacht charters worldwide stop at 12 passengers because crossing that line transforms the yacht into a different regulatory category. A 70-metre superyacht with cabins for 18 guests will charter with a maximum of 12 guests aboard  -  the additional cabins are either kept empty, used for crew overflow, or available only on private (non-charter) use by the owner. " +
      "**Operational consequences for chartering:** if you have 14 guests in your party, you have two options. (1) Charter two yachts simultaneously for a 'flotilla' itinerary  -  common for weddings and milestone events. (2) Add 'day guests' for selected occasions: people who join the yacht for a daytime event (lunch, sundowner) but disembark by midnight. The 12-pax rule applies to overnight passengers, not to day visitors. " +
      "**Why the rule matters for itinerary design:** a 12-guest superyacht charter must have everyone aboard from embarkation through disembarkation. Adding or swapping guests mid-charter (a relative joining for two nights) requires they count against the 12 cap whenever aboard. This is a real operational constraint that needs design in advance.",
    whyItMatters:
      "The 12-passenger rule is the single hardest constraint in luxury chartering  -  it cannot be negotiated, paid around, or worked around. Buyers planning charters for groups of 13+ should hear about the rule in their first conversation with a broker. Discovering it after signing a contract is a brand-damaging surprise.",
    examples: [
      {
        title: "Multi-yacht flotilla, group of 18",
        body: "Two yachts on one itinerary: ALINA, a Fountaine Pajot Power 80 for ten, and ChristAl MiO 80, a Thira 80 for twelve, EUR 70,000 to 90,000 a week each on their cards. The itineraries are synchronised so the party dines together on alternating yachts; each yacht is priced per yacht per week.",
      },
      {
        title: "Day-guest addition for a birthday at anchor",
        body: "Twelve overnight guests aboard a 39 metre motor yacht. For the birthday dinner at anchor, further guests arrive by tender from a villa ashore, dine aboard and return for the night. Whether day guests are permitted, and how many, is set by the yacht's licence and confirmed with the owner before the charter; this house does not assume it.",
      },
    ],
    faq: [
      {
        q: "Can I get an exemption from the 12-passenger rule?",
        a: "No. The rule is a flag-state and IMO regulation, not a yacht-operator policy. It applies universally to commercial yacht charter worldwide.",
      },
      {
        q: "Does the 12-passenger rule include children?",
        a: "Yes. Every soul aboard counts as a passenger regardless of age. A family of 4 adults + 4 children + 4 grandparents = 12, at capacity.",
      },
      {
        q: "Does the rule apply to private (non-charter) use?",
        a: "No  -  private use of an owner's yacht is not subject to the 12-pax limit. The owner can host as many guests as the yacht's safety equipment supports. The 12-pax rule only applies when the yacht is being commercially chartered.",
      },
      {
        q: "How does the rule work on a day charter?",
        a: "The 12-passenger rule applies equally to day charters. Yachts offering day-charter formats may also be limited by local port regulations to fewer than 12 in some jurisdictions.",
      },
      {
        q: "Can I charter a yacht for 14 if I 'rotate' guests through?",
        a: "No. The rule is about peak number aboard at any moment, not total exposure across the week. Two guests stepping ashore so two others can board still means 12 cap held at any time. Pre-plan this carefully.",
      },
    ],
    relatedTerms: ["crewed-charter", "captain", "myba-contract", "embarkation"],
    relatedPages: [
      { title: "Greek yacht charter for large groups (10+ guests) 2026", url: "/greek-yacht-charter-large-groups-10-plus-guests-2026" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    // 2026-08-06 (job 8) — position 8.0 in the US on "explanation of the 12
    // passenger rule on charter yachts", 77 impressions, zero clicks over 90
    // days. Page one and nobody clicks means the snippet is not promising the
    // explanation the searcher typed. It now says what the rule is in the
    // title, so the result answers before the click rather than after it.
    seoTitle: "The 12-Passenger Rule: Why Charter Yachts Cap at 12",
    seoDescription:
      "Why every commercially chartered yacht caps at 12 overnight guests under SOLAS, what to do if your group is 14, and how day guests are counted differently.",
    canonical: "https://georgeyachts.com/glossary/twelve-passenger-rule",
  },

  {
    slug: "embarkation",
    term: "Embarkation",
    alsoKnownAs: ["Boarding", "Boarding Day", "Charter Start"],
    category: "operations",
    shortDefinition:
      "Embarkation is the formal start of a yacht charter  -  the moment guests board the yacht at the agreed port. Standard MYBA embarkation time is 5pm on Day 1 of the charter, with disembarkation by 9am on the final day.",
    longDefinition:
      "Embarkation in luxury chartering has a specific ceremonial structure. The captain meets you at the gangway, the crew is mustered in service uniform on deck, your luggage is taken to your cabins. You are given a glass of champagne in the saloon. The captain provides a 15-minute safety briefing  -  emergency exits, lifejackets, fire procedures, man-overboard signals  -  then a quick tour of the yacht. By 7pm you are settled with a first dinner aboard. " +
      "**Standard MYBA timing:** embarkation 5pm Day 1, disembarkation 9am final day. This gives the crew time to prepare the yacht in the morning of embarkation and time to clean and restock after disembarkation. Earlier embarkation (e.g. 11am) or later disembarkation (e.g. 5pm) are negotiable additions at the broker level. " +
      "**Embarkation logistics:** the port and time are set in the MYBA contract 30+ days before. Last-minute changes (e.g. moving from Athens to Mykonos a week before embarkation) are possible but trigger delivery fees and require captain consent. A reputable broker confirms the embarkation port in writing 14 days before. " +
      "**What happens before embarkation:** the captain receives the guest preference sheet 14 days out (dietary needs, sleep preferences, music, alcohol, allergies). The chef provisions accordingly. The yacht is fuelled, watered, cleaned, and prepared. By the morning of embarkation the yacht is in the embarkation port and ready.",
    whyItMatters:
      "Embarkation is the moment of first impression  -  yacht, crew, brand. Late embarkation, missed delivery, or a yacht that arrives unprepared signals operator-level incompetence and colours the rest of the week. Charterers should expect  -  and broker should guarantee  -  embarkation precision.",
    examples: [
      {
        title: "Standard embarkation, Mykonos Old Port",
        body: "5pm: guests arrive at the marina by car. Captain greets at gangway. Crew in service whites on deck. Luggage to cabins by deckhand. Champagne in saloon. Safety briefing 15 min. By 6:30pm dinner reservation on Delos confirmed by stewardess.",
      },
      {
        title: "Early embarkation request, paid premium",
        body: "Guest requests 11am embarkation for an in-port lunch aboard before departure. Crew prepares yacht earlier, operator charges €1,500 premium for the extra crew time. Embarkation completed by 10:30am.",
      },
    ],
    faq: [
      {
        q: "Can I embark earlier than 5pm?",
        a: "Often yes, on request 7+ days before charter. Operators charge a small premium (€500-€2,000) for the crew time. Same-day-of-charter early embarkation is rarely possible.",
      },
      {
        q: "What if my flight is late on embarkation day?",
        a: "The yacht waits. The captain will not depart without all guests aboard. Late arrivals occasionally push first-night dinner from aboard to a restaurant ashore.",
      },
      {
        q: "Where do I leave my luggage on embarkation day?",
        a: "Crew receive luggage at the gangway and place in your cabin. Hard-shell suitcases stay in cabin storage. Liquids/valuables you hand-carry.",
      },
      {
        q: "Can I embark at a different port than the contract specifies?",
        a: "Yes, with 14+ days notice and likely a delivery fee. Last-minute port changes are difficult  -  the yacht's pre-charter positioning is planned weeks in advance.",
      },
    ],
    relatedTerms: ["delivery-fee", "captain", "myba-contract", "charter-fee"],
    relatedPages: [
      { title: "Charter timeline", url: "/charter-timeline" },
      { title: "How a Greek yacht charter works", url: "/how-it-works" },
    ],
    seoTitle: "Yacht Charter Embarkation: What Happens on Boarding Day",
    seoDescription:
      "Embarkation is 5pm Day 1 of your charter. Full breakdown of MYBA embarkation timing, ceremony, and what to expect on your first hours aboard.",
    canonical: "https://georgeyachts.com/glossary/embarkation",
  },

  {
    slug: "provisioning",
    term: "Provisioning",
    alsoKnownAs: ["Yacht Provisioning", "Pre-Charter Provisioning"],
    category: "operations",
    shortDefinition:
      "Provisioning is the pre-charter stocking of the yacht with food, drink, and consumables according to the guest's preference sheet. It is paid from APA, organised by the captain and chef, and arranged 48-72 hours before embarkation.",
    longDefinition:
      "A 7-night charter for 10 guests can require €15,000-€30,000 of provisioning  -  fine wines, premium spirits, fresh produce daily, specialty ingredients flown in, dietary-restriction proteins, infant formula, premium teas. The provisioning happens before embarkation: the chef walks the markets in Athens or Mykonos, sources from specialist butchers and fishmongers, fills the yacht's deep-freezer and dry stores. " +
      "**The provisioning workflow:** guest submits a preference sheet 14 days before charter listing dietary needs, allergies, alcohol preferences (specific Champagne houses, whisky brands, wine styles), favourite ingredients, no-go foods, and special celebration items (a particular cake for a birthday). Chef builds a per-meal plan and a shopping list. Captain orders consumables and signs off on the budget. Provisioning happens 48-72 hours before embarkation so produce is fresh. " +
      "**Provisioning quality benchmarks:** at the UHNW level, provisioning includes vintage Champagne (Krug, Dom Pérignon, Cristal), single-vineyard Burgundy, premium spirits (Macallan 25+, Patrón, Casa Dragones), fresh truffles in season, A5 Wagyu, hand-dived scallops, organic produce. **The chef's quality is judged on provisioning before any meal is cooked**  -  a chef who skimps on ingredients cannot recover with technique. " +
      "**Compliance and customs:** Greek customs allow yacht provisioning duty-free under certain conditions, particularly for yachts under foreign flags. This can save the VAT on alcohol provisioning specifically. Captains handle the paperwork; charterers benefit invisibly.",
    whyItMatters:
      "Provisioning is where a charter's food quality is determined  -  long before any pan hits the stove. UHNW buyers who care about food and wine should hand the chef a detailed preference sheet 21 days before charter, not 7. The extra time lets the chef source the rarities and the best produce.",
    examples: [
      {
        title: "Standard 7-night provisioning, 8 guests, 30m motor yacht",
        body: "Wine: €4,200 (15 bottles each Champagne, Burgundy, Bordeaux, white). Spirits: €1,800. Food: €6,500 (mix of pre-loaded staples and daily fresh sourcing). Other consumables: €800. Total provisioning from APA: €13,300.",
      },
      {
        title: "UHNW provisioning, 7 nights, 10 guests, 50m superyacht",
        body: "Wine including vintage Champagne (Salon 2002, Dom Pérignon P2): €18,000. Spirits including Macallan 30: €4,800. Food: €15,500 (including A5 Wagyu, white truffle from Alba). Total: €38,300.",
      },
    ],
    faq: [
      {
        q: "Who pays for provisioning?",
        a: "The charterer, through the APA. The captain spends APA on provisioning before the charter and reconciles every receipt at disembarkation.",
      },
      {
        q: "Can I bring my own wine on a charter?",
        a: "Yes  -  and many UHNW charterers do. There is no corkage fee. The crew will store and serve your wine as part of the yacht's service. Bring a list to the chef in advance so the menu pairs.",
      },
      {
        q: "What happens to unused provisioning?",
        a: "Captain reconciles. Unopened alcohol can be returned to suppliers for credit (deducted from your APA reconciliation). Perishable food consumed during the charter or kept by crew with your permission.",
      },
      {
        q: "Are provisioning prices marked up by the yacht?",
        a: "No. Honest captains pass through supplier invoices at cost. Mark-up on provisioning is unethical and ground for non-payment of APA. Reputable brokers vet captains who comply with this norm.",
      },
    ],
    relatedTerms: ["apa", "yacht-chef", "captain", "greek-vat"],
    relatedPages: [
      { title: "How a Greek yacht charter works", url: "/how-it-works" },
      { title: "Charter timeline", url: "/charter-timeline" },
    ],
    seoTitle: "Yacht Charter Provisioning: Food & Drink Aboard",
    seoDescription:
      "Provisioning stocks the yacht with food, wine, and consumables before a charter. Full breakdown of preference sheets, budgets, and quality benchmarks.",
    canonical: "https://georgeyachts.com/glossary/provisioning",
  },

  {
    slug: "tender",
    term: "Tender",
    alsoKnownAs: ["Yacht Tender", "Chase Boat", "Dinghy"],
    category: "operations",
    shortDefinition:
      "A tender is a small boat carried aboard a yacht for transferring guests between the yacht and shore, water-sports use, and exploration of shallow anchorages. Luxury yachts carry 1-4 tenders ranging 4-14 metres.",
    longDefinition:
      "When a yacht anchors offshore (most beautiful anchorages in Greece are too shallow or unprotected for direct yacht docking), the tender is your shore connection. Crew run the tender between yacht and beach restaurants, town piers, or villa transfers  -  typically 5-15 minute hops. Larger yachts carry multiple tenders: a fast 'limousine tender' (8-12m, enclosed cabin) for VIP transfers, a chase boat (10-14m, open) for water sports, and a small RIB (4-6m) for utility runs. " +
      "**Tender capabilities and typical sizes:** small yacht (24-30m) carries one 4-6m RIB tender; mid-yacht (30-45m) carries one 8-10m tender + one 4-5m RIB; superyacht (45m+) carries 2-4 tenders including a limousine tender of 10-14m. Top-end megayachts have full tender garages with submarine-style launch doors. " +
      "**Tender pricing implications:** larger tenders mean longer-range shore visits (e.g. visit Despotiko from a yacht anchored at Antiparos  -  30-minute tender ride each way) and faster runs that don't blow guests around. Smaller tenders limit shore options to within 1nm of anchor. " +
      "**Tender operator:** always a deckhand or captain  -  never the charterer. UHNW charterers can drive their own jetski or wakeboard boat with the operator alongside, but the primary guest-transfer tender is crew-driven. Insurance and competence considerations are absolute.",
    whyItMatters:
      "The tender is the difference between an anchorage that feels remote and one that feels accessible. Buyers planning many shore-side dinners or beach club visits should ask about tender size and capability  -  a 4m RIB makes for choppier transfers than an 8m enclosed limousine tender. On a romance-or-impression charter this matters.",
    examples: [
      {
        title: "Standard tender, 6m RIB, mid-tier 30m motor yacht",
        body: "Capacity: 6 passengers, top speed 35 knots, range 30nm. Suitable for short hops yacht-to-shore at protected anchorages. Open boat  -  wear sunglasses, expect spray.",
      },
      {
        title: "Limousine tender, 12m, 55m superyacht",
        body: "Capacity: 12 passengers, enclosed cabin with leather seating and AC, top speed 40 knots. The tender is itself a yacht-grade experience. Guests step from a luxury saloon into a luxury launch.",
      },
    ],
    faq: [
      {
        q: "Can I drive the tender myself?",
        a: "Generally no for the primary guest-transfer tender  -  crew operates. Smaller utility RIBs and toys (jetskis) can be guest-operated under crew supervision.",
      },
      {
        q: "Does using the tender cost extra?",
        a: "Tender use is included in the charter fee. Fuel for tender runs is drawn from APA, but the costs are minimal (€20-€50 per typical shore run).",
      },
      {
        q: "What's a 'chase boat'?",
        a: "A chase boat is a larger, faster tender (10-14m) used for water sports  -  towing wakeboards, water skiers, paragliders. Mid-and-top tier superyachts carry a chase boat in addition to the standard guest tender.",
      },
      {
        q: "How long are typical tender rides?",
        a: "Most yacht-to-shore transfers in Greek anchorages are 3-10 minutes. Longer rides to specific destinations (e.g. an island visit) can be 20-40 minutes  -  comfortable in a larger limousine tender, less so in a small RIB.",
      },
    ],
    relatedTerms: ["water-toys", "captain", "embarkation", "motor-yacht"],
    relatedPages: [
      { title: "Full fleet", url: "/charter-yacht-greece" },
      { title: "How a Greek yacht charter works", url: "/how-it-works" },
    ],
    seoTitle: "What Is a Yacht Tender? Sizes & Uses",
    seoDescription:
      "Tenders are the small boats yachts carry for shore transfers and water sports. Full breakdown of sizes, uses, and how to compare yachts on tenders.",
    canonical: "https://georgeyachts.com/glossary/tender",
  },

  {
    slug: "water-toys",
    term: "Water Toys",
    alsoKnownAs: ["Toys", "Yacht Toys", "Water Sports Equipment"],
    category: "operations",
    shortDefinition:
      "Water toys are the on-board recreational equipment carried on a charter yacht: jet skis, paddleboards, kayaks, towables, e-foils, inflatable slides, and snorkelling gear. The toy inventory varies dramatically by yacht.",
    longDefinition:
      "On a luxury charter the water-toy inventory is one of the under-marketed differentiators. A typical 30m motor yacht carries the basics: 2 stand-up paddleboards, 2 kayaks, snorkel masks for all guests, a few towables, sometimes 1 jet ski. A 50m superyacht stocks 2-3 jet skis, 1-2 e-foils (€15k+ each  -  electric hydrofoil surfboards, the trending toy of 2024-2026), an inflatable swimming platform, water trampoline, slide, towables, paddleboards, kayaks, full diving gear, and sometimes a Seabob (underwater scooter, €15k+). " +
      "**Toys to expect at each yacht tier (Greek market 2026):** small yacht (24-30m): basic kit, no jet ski usually. Mid-yacht (30-45m): 1 jet ski, paddleboards, kayaks, towables, full snorkel kit, occasionally a Seabob. Superyacht (45m+): the full menu  -  multiple jet skis, e-foils, Seabob, dive gear with PADI-instructor crew member, water slide, inflatable trampoline, wakeboarding setup, sometimes parasailing. " +
      "**Toy quality matters:** newer jet skis (Yamaha or Sea-Doo, 2024+ models) ride dramatically better than 5-year-old units. E-foils require calm seas and instruction  -  first-timers fall a lot. Most luxury yachts will brief guests on toys on the first morning at anchor. " +
      "**Insurance and risk:** toy use is at guest risk under MYBA. The captain has the right to ground toys in heavy seas, with inexperienced operators, or after sundown. UHNW buyers occasionally bring their own kit (specialist surfboards, kitesurfing gear)  -  crew accommodate.",
    whyItMatters:
      "Water toys are the activity-density driver of a charter. A yacht with a deep toy inventory and a crew that runs activities all day creates a different vacation than a yacht with a meagre kit and a crew that only serves meals. Families with teenage children should specifically vet toy inventories before contracting.",
    examples: [
      {
        title: "Mid-tier yacht toy kit, 35m motor yacht",
        body: "1 jet ski (Yamaha 2024), 2 stand-up paddleboards, 2 kayaks, 1 Seabob, 4 towable inflatables, snorkel kit for 12, fishing rods. Adequate for an active 7-night family charter.",
      },
      {
        title: "Premium superyacht toy kit, 55m motor yacht",
        body: "3 jet skis, 2 e-foils, 1 Seabob, inflatable water trampoline (12m), water slide, snorkel kit, dive gear (PADI-certified mate runs lessons), wakeboarding, parasailing equipment. €250k+ inventory.",
      },
    ],
    faq: [
      {
        q: "Are water toys included in the charter fee?",
        a: "Use is included. Fuel for jet skis and chase-boat-towed activities is drawn from APA but the marginal cost is small.",
      },
      {
        q: "Can children use the toys?",
        a: "Yes  -  under crew supervision and within age-appropriate equipment. Most yachts have kids' life jackets and children's snorkel kits. Jet ski age limits are typically 16+, though some yachts permit younger with a parent on the same craft.",
      },
      {
        q: "What's an e-foil and is it worth trying?",
        a: "An e-foil is an electric-powered hydrofoil surfboard  -  it lifts above the water as you accelerate and offers a near-flying sensation. Yes, worth trying, but expect to fall many times before getting up. Lessons take 1-2 hours.",
      },
      {
        q: "Can I bring my own water sports equipment?",
        a: "Yes  -  most yachts welcome guest equipment (specialist surfboards, kitesurfing kit, freediving gear). Brief the captain in advance so storage is allocated.",
      },
    ],
    relatedTerms: ["tender", "captain", "stewardess", "embarkation"],
    relatedPages: [
      { title: "Full fleet", url: "/charter-yacht-greece" },
      { title: "How a Greek yacht charter works", url: "/how-it-works" },
    ],
    seoTitle: "Yacht Water Toys: What Every Tier Offers",
    seoDescription:
      "Water toys range from basic paddleboards to e-foils, jet skis, and Seabobs. Full breakdown of toy inventories by yacht size and what to ask before booking.",
    canonical: "https://georgeyachts.com/glossary/water-toys",
  },

  // ─────────────────────────────────────────────────────────────
  // CREW
  // ─────────────────────────────────────────────────────────────
  {
    slug: "captain",
    // 2026-10-07: the door from the fact to the week (app/components/BridgeLine.jsx).
    bridge: { text: "To charter a yacht with her captain and crew included in the price:", href: "/crewed-yacht-charter-greece", label: "crewed yacht charter in Greece, from EUR 17,000 a week" },
    term: "Captain",
    alsoKnownAs: ["Master", "Skipper", "Yacht Captain"],
    category: "crew",
    shortDefinition:
      "The captain is the senior officer aboard a yacht  -  responsible for navigation, safety, crew discipline, and ultimately the conduct of the entire charter. On commercial yachts over 24m, the captain must hold an MCA-certified Master license appropriate to the yacht's tonnage and area of operation. Every week George Yachts Brokerage House writes comes with her captain and crew in the price, from EUR 17,000 a week for a crewed catamaran, so you never hire one separately.",
    longDefinition:
      "The captain is the single most important variable in a yacht charter. The yacht is just a platform  -  the captain decides whether your week feels like a curated experience or a logistical inconvenience. A great captain anticipates guest moods, predicts weather problems before they bite, suggests anchorages you would never find, manages the crew so service is silent, and disappears when not needed. " +
      "**Captain qualifications under MCA (UK) and equivalent codes  -  required for commercial Greek charters:** Yachtmaster Offshore minimum for yachts under 24m commercial. Master 200 (for yachts up to 200 GT) typical for yachts 24-35m. Master 500 for yachts to 500 GT (35-50m typical). Master 3000 for larger superyachts. All certifications require sea-time logged and specific exam regimens. " +
      "**Captain compensation 2026 Greek market:** standard captain salary on a 30-40m yacht: €8,000-€14,000/month plus accommodation aboard. Senior captains on 60m+ yachts: €15,000-€25,000/month plus profit-share on owner business. Captain gratuity from charterers adds 40-60% to gross take in a good year. " +
      "**What separates a great captain from a competent captain:** anticipation. A competent captain executes your stated itinerary. A great captain reads the wind, sees the swell coming from the south, and recommends Schinoussa instead of Koufonisia 30 minutes before the spray would have hit. The yacht is the chassis  -  the captain is the experience.",
    whyItMatters:
      "Vetting the captain matters more than vetting the yacht. A first-class yacht with a second-class captain delivers a mediocre week. A solid yacht with an exceptional captain delivers a transformative week. UHNW brokers know specific captains by reputation and will steer you toward a yacht because of who's at the helm, not despite it.",
    examples: [
      {
        title: "Captain on a 35m motor yacht, 7 nights, Cyclades",
        body: "Greek-flag yacht, captain holds Master 500, 18 years experience including 7 in Greek waters. Speaks Greek, English, basic Italian. Spends 30 minutes daily with charter principal reviewing options. Adjusts itinerary 4 times in the week without ever asking permission unnecessarily.",
      },
    ],
    faq: [
      {
        q: "Does the captain join us for meals?",
        a: "Captain often joins for one dinner mid-charter on request  -  a tradition in Mediterranean chartering. Otherwise captain eats with crew. Not insistent but customary for UHNW charterers to invite the captain for at least one shared meal.",
      },
      {
        q: "Who picks the captain on a charter?",
        a: "The yacht's owner. The captain comes with the yacht. UHNW brokers can sometimes negotiate a 'captain swap' to a specific senior person, but it's rare and usually for repeat clients.",
      },
      {
        q: "What if I don't get along with the captain?",
        a: "First, talk to your broker, who has direct lines to the operator. Most personality conflicts resolve with one conversation about communication style. Mid-charter captain replacement is technically possible but rarely happens  -  usually the issue is style not substance.",
      },
      {
        q: "Can the captain go ashore with us?",
        a: "Captains generally stay with the yacht or go ashore for crew business only. Some guest principals invite the captain to specific dinners  -  accepted with discretion.",
      },
    ],
    relatedTerms: ["crewed-charter", "stewardess", "yacht-chef", "myba-contract", "embarkation"],
    relatedPages: [
      { title: "Charter timeline", url: "/charter-timeline" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Yacht Captain: The Most Important Crew Role",
    seoDescription:
      "The captain is the single most important factor in a yacht charter. Full breakdown of qualifications, compensation, and what to expect from a top-tier captain.",
    canonical: "https://georgeyachts.com/glossary/captain",
  },

  {
    slug: "stewardess",
    term: "Stewardess",
    alsoKnownAs: ["Yacht Stewardess", "Stew", "Chief Stewardess"],
    category: "crew",
    shortDefinition:
      "A stewardess is the interior crew member responsible for guest service: serving meals, tending bar, managing cabins, laundry, and ensuring the interior runs to five-star hotel standards. Larger yachts carry multiple stewardesses headed by a Chief Stewardess.",
    longDefinition:
      "Stewardesses are the visible face of yacht-charter service. They greet you, serve every meal, mix every drink, turn down every bed, fold every napkin into the right swan, manage your laundry overnight, and remember your preferences after the first morning. On a well-run yacht the stewardesses know which guest takes black coffee, which guest wants milk warmed, and which guest will not say it but really wants the cabin temperature 19°C not 21°C. " +
      "**Stewardess hierarchy on larger yachts:** Chief Stewardess (manages interior, manages the team, owns the guest-experience relationship), Second Stewardess (supports service, takes over chief role when needed), Junior Stewardesses (general service). On a 60m yacht there may be 5-7 stewardesses including service, cabin, and laundry specialists. " +
      "**Stewardess training and qualifications 2026:** STCW basic safety training (mandatory), Food Safety, often G.U.E.S.T. Programme certifications (silver service, wine service, floristry, butler service). Specialist chiefs often have sommelier qualifications. Many come from luxury hotel backgrounds  -  Four Seasons, Aman, Ritz-Carlton  -  bringing five-star hotel service into a yacht context. " +
      "**Stewardess compensation:** €3,000-€7,000/month for junior, €5,500-€9,000 for chief on a 30-45m, €7,500-€14,000 for chief on a 50m+ superyacht. Heavy reliance on gratuity to reach competitive total compensation. Top stewardesses move yachts based on captain relationships and gratuity history.",
    whyItMatters:
      "Stewardesses define whether the charter feels like a hotel or a friend's beach house. UHNW buyers typically care most about the chief stewardess  -  she's the one ensuring the preference sheet is honoured, the music is right, and the small things are remembered. Asking 'who's the chief stew' is as relevant a vetting question as 'who's the captain.'",
    examples: [
      {
        title: "Mid-yacht service, 35m motor yacht",
        body: "Crew of 5: captain, chef, mate, deckhand, 2 stewardesses. Chief stew manages morning briefing with chef, dinner service, evening turndown. Junior stew supports breakfast and lunch service, manages laundry overnight.",
      },
    ],
    faq: [
      {
        q: "Do I tip the stewardesses separately from the rest of the crew?",
        a: "No  -  one gratuity envelope to the captain, who distributes among the entire crew including stewardesses.",
      },
      {
        q: "Can I request a specific stewardess from a previous charter?",
        a: "Sometimes possible if she's still on the same yacht. Across yachts is more difficult  -  stewardesses change yachts seasonally and your broker would need to know which yacht she's now on.",
      },
      {
        q: "What's a typical stewardess work pattern?",
        a: "Service starts at first guest movement (typically 7-9am) and runs through the final guest action of the evening (often midnight or later). Stewardesses get downtime in the afternoon when guests are off-yacht. Long-charter weeks are physically demanding.",
      },
    ],
    relatedTerms: ["captain", "yacht-chef", "crewed-charter", "provisioning"],
    relatedPages: [
      { title: "How a Greek yacht charter works", url: "/how-it-works" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Yacht Stewardess: The Interior Service Role",
    seoDescription:
      "Stewardesses run yacht interior service to hotel standards: meals, bar, cabins, laundry. Full breakdown of the role and what defines top-tier service.",
    canonical: "https://georgeyachts.com/glossary/stewardess",
  },

  {
    slug: "yacht-chef",
    term: "Yacht Chef",
    alsoKnownAs: ["Yacht Chef", "Onboard Chef", "Private Chef"],
    category: "crew",
    shortDefinition:
      "A yacht chef is a professional cook based aboard the yacht for the duration of the charter, preparing every meal for guests and crew. Top yacht chefs come from Michelin-starred land restaurants and produce restaurant-quality cuisine in a 4m² galley.",
    longDefinition:
      "Yacht chefs are arguably the hardest-working professionals in luxury hospitality. A yacht chef on a 12-guest charter prepares 3 meals daily for 12 guests + 6 crew, often plus snacks, plus pre-charter provisioning, all in a galley a fraction of the size of a land restaurant kitchen, on a moving platform, with single-source-supply constraints. Top yacht chefs hold Michelin-restaurant experience and command salaries equivalent to executive chefs ashore. " +
      "**Yacht chef tiers and what to expect:** **Standard chef** (yachts under 30m): solid hotel-restaurant background, executes guest preference sheet competently. **Premium chef** (yachts 30-50m): often ex-Michelin, builds bespoke menus, can host themed dinners. **Top-tier chef** (yachts 50m+): Michelin-starred experience, can prepare 10-course tasting menus, recipe specialisation (Asian fusion, French haute, raw cuisine). Some yacht chefs have followings  -  UHNW charterers book a yacht because the chef is aboard. " +
      "**Yacht chef compensation 2026:** €5,500-€9,000/month for solid chef, €9,000-€18,000 for premium chef, €18,000-€30,000+ for celebrity-yacht chef. Heavy gratuity multiplier. Top chefs move between yachts seasonally. " +
      "**What to brief the chef pre-charter:** dietary restrictions (allergies, religious, lifestyle), favourite ingredients (truffles, lobster, specific fish), no-go items, beverage preferences, special occasion meals (a particular cake, a recreation of a favourite restaurant dish), and broad style preference (light Mediterranean, Asian fusion, Italian-only, etc.).",
    whyItMatters:
      "On any luxury charter, food is 40% of the experience. A weak chef will sink an otherwise great week. A great chef can elevate a mediocre yacht into a memorable trip. Ask your broker about the chef by name and credentials  -  they should know. Anonymous 'we have a great chef' answers are not acceptable at this price point.",
    examples: [
      {
        title: "Standard chef on 30m motor yacht",
        body: "Greek-trained chef, 12 years experience including 5 in luxury Athens hotels. Bills herself as 'Mediterranean with Asian accents.' Prepares lunch and dinner aboard daily; breakfasts to order. Guest preference sheet executed faithfully.",
      },
      {
        title: "Premium chef on 50m superyacht",
        body: "The chef aboard the sailing catamaran Above & Beyond took first place Platinum at MEDYS 2022 and first place Diamond at EMMYS 2023, the trade's chef competitions judged by charter brokers and starred chefs. The preference sheet comes back as a week of menus proposed day by day; wine goes through the APA at cost.",
      },
    ],
    faq: [
      {
        q: "Can the chef accommodate dietary restrictions?",
        a: "Yes  -  at UHNW level all serious dietary restrictions (vegan, kosher, halal, allergies, FODMAP, IF/keto, paleo) are routine. Brief the chef 14+ days in advance with specifics.",
      },
      {
        q: "Can we eat ashore some nights?",
        a: "Yes  -  chef will plan around restaurant nights. Brief the captain by the morning of the day so the chef doesn't over-provision.",
      },
      {
        q: "Do I need to provide menus or does the chef plan?",
        a: "Chef plans entirely from the preference sheet. Some guests want input on specific meals  -  share preferences via the broker, and the chef will incorporate or suggest alternatives.",
      },
      {
        q: "Is the chef separate from the captain in decision-making?",
        a: "Chef reports operationally to the captain but has independent authority over the galley and menu. Disputes between captain and chef are managed by the chief stewardess.",
      },
    ],
    relatedTerms: ["captain", "stewardess", "provisioning", "apa", "crewed-charter"],
    relatedPages: [
      { title: "How a Greek yacht charter works", url: "/how-it-works" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Yacht Chef: Charter Cuisine at Michelin Level",
    seoDescription:
      "Top yacht chefs deliver restaurant-quality cuisine in a 4m² galley. Full breakdown of chef tiers, compensation, and how to vet a charter chef.",
    canonical: "https://georgeyachts.com/glossary/yacht-chef",
  },

  // ─────────────────────────────────────────────────────────────
  // SPECS
  // ─────────────────────────────────────────────────────────────
  {
    slug: "loa",
    // 2026-10-07: the door from the fact to the week (app/components/BridgeLine.jsx).
    bridge: { text: "To see what each length costs for a week:", href: "/greek-charter-index-2026", label: "the Greek Charter Index 2026, weekly rates by type and length" },
    term: "LOA (Length Overall)",
    alsoKnownAs: ["Length Overall", "Overall Length"],
    category: "specs",
    shortDefinition:
      "LOA is the total length of a yacht from the foremost point of the bow to the aftmost point of the stern, measured horizontally. It is the standard specification used for charter pricing, marina fees, and regulatory categorisation. On the Greek Charter Index a fully crewed yacht is priced by this length, catamarans from EUR 17,000 a week at 15 metres and motor yachts from EUR 17,500 at 20 metres, one price per yacht per week with George Yachts Brokerage House.",
    longDefinition:
      "When a yacht is described as '40 metres,' the figure refers to LOA. Every charter price, marina fee, and regulatory threshold uses LOA. It is the defining specification of a yacht as a commercial object. " +
      "**LOA vs LWL (Length at Waterline):** LOA includes bowsprit, swim platform, anchor pulpit. LWL excludes overhanging structures and is shorter, sometimes by 2-4 metres on larger yachts. LWL matters for sailing performance calculations; LOA matters for commerce. " +
      "**LOA and price on the Greek Charter Index 2026 (motor yachts):** 22 to 25 metres EUR 21,000 to 47,500 a week; 26 to 31 metres 35,900 to 75,000; 35 to 40 metres 59,900 to 150,000; above 50 metres 162,500 to 235,000. Price scales faster than length because every additional metre adds crew, fuel, and complexity. " +
      "**LOA and marina fees:** Greek marinas charge by LOA and by season, at rates each marina publishes; a berth in Mykonos in August is among the most expensive in Greece and is paid from the APA. Anchoring is free in most Greek waters, which is why the week this house writes sleeps at anchor more often than alongside.",
    whyItMatters:
      "LOA is the headline number for any yacht  -  but it's not the whole story. A 40m yacht with 8m beam has more interior volume than a 45m yacht with 6.5m beam. UHNW buyers should look at LOA, beam, draft, and GT (gross tonnage) together for a complete picture of what 'size' actually means aboard.",
    examples: [
      {
        title: "Spec breakdown, PAREAKI II, 39 metres",
        body: "LOA: 39.08 m (128 ft). Builder: Maiora. Cabins: 5. Sleeps: 12 guests. Crew: 8. Stabilisers at anchor and under way. Rate card: EUR 98,000 to 115,000 a week. The card carries every one of these lines; the length is the first of them and the least.",
      },
    ],
    faq: [
      {
        q: "Why is LOA different from waterline length?",
        a: "LOA includes overhanging structures  -  bowsprit, swim platform, anchor pulpit. LWL is the length actually displacing water. The difference can be 2-4m on bigger yachts.",
      },
      {
        q: "Does LOA include the radar arch on top of the flybridge?",
        a: "No  -  LOA is a horizontal measurement at hull level. Air draft (the vertical equivalent, height of the highest fixed point above the waterline) is a separate spec that matters for bridge clearances.",
      },
      {
        q: "Is LOA the same as 'length of yacht'?",
        a: "Yes for charter/commerce purposes. In casual conversation 'a 40-metre yacht' always means 40m LOA.",
      },
    ],
    relatedTerms: ["beam", "draft", "superyacht", "motor-yacht"],
    relatedPages: [
      { title: "Yacht size visualizer", url: "/yacht-size-visualizer" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "What is LOA? Length Overall in Yachting Explained",
    seoDescription:
      "LOA is the total length of a yacht from bow to stern. Full breakdown of how LOA drives charter pricing and what other specs matter alongside it.",
    canonical: "https://georgeyachts.com/glossary/loa",
  },

  {
    slug: "beam",
    term: "Beam",
    alsoKnownAs: ["Yacht Beam", "Vessel Beam", "Maximum Beam"],
    category: "specs",
    shortDefinition:
      "Beam is the maximum width of a yacht's hull, measured at the widest point. Wider beam means more interior volume, more deck space, and greater stability  -  but higher marina fees and limited access to narrow harbours.",
    longDefinition:
      "Beam matters as much as length for a yacht's actual feel aboard. A 40m yacht with 8.5m beam has approximately 30% more interior volume than a 40m yacht with 6.8m beam  -  meaning bigger cabins, wider corridors, and a saloon that doesn't feel cramped. Modern luxury motor yachts have been getting beamier (8-9m on a 40m yacht is now standard) because volume drives charter rates more than length per se. " +
      "**Beam by yacht type, typical 2026:** 30m motor yacht: 7.0m. 30m sailing yacht: 6.8m. 30m catamaran: 11-13m (catamarans have 2 hulls separated). 40m motor yacht: 8.5m. 50m motor yacht: 9.5m. 60m+ megayacht: 10.5m+. " +
      "**Where beam matters for itinerary:** narrow harbours (Hydra Town, parts of Symi) cap yachts by beam, not length. A 30m yacht with 6.5m beam slots in. A 30m beamy modern yacht with 7.2m beam doesn't fit and must anchor outside the harbour, tender in. This is a real chartering constraint in the Saronic and Dodecanese.",
    whyItMatters:
      "Beam is the silent spec that determines whether your master cabin feels palatial or cramped. UHNW buyers should ask about beam alongside LOA  -  and at viewing, walk the saloon to feel the width. A beamy yacht is a different product than a narrow yacht of the same length.",
    examples: [
      {
        title: "Beamy vs narrow at the same LOA",
        body: "Yacht A: 40m LOA, 9m beam. Interior volume ~580 m³. Master cabin 28 m². Yacht B: 40m LOA, 7.2m beam. Interior volume ~430 m³. Master cabin 20 m². Same length, different yacht.",
      },
    ],
    faq: [
      {
        q: "Why do catamarans have such wide beams?",
        a: "Catamarans have two hulls  -  beam is measured across both, including the open bridge deck between them. A 25m catamaran might have 11m beam, which would be physically impossible for a monohull.",
      },
      {
        q: "Do beamier yachts roll more or less?",
        a: "Less. Wider beam increases initial stability  -  the yacht resists tipping more strongly. This is why catamarans (extreme beam) roll almost imperceptibly.",
      },
      {
        q: "Is there a maximum beam for Greek marinas?",
        a: "Most Greek marinas accept yachts up to 9.5m beam without issue. Above 10m (rare on monohulls, common on catamarans) some marinas charge double fees because the yacht occupies two berths.",
      },
    ],
    relatedTerms: ["loa", "draft", "catamaran-charter", "flybridge"],
    relatedPages: [
      { title: "Yacht size visualizer", url: "/yacht-size-visualizer" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Yacht Beam: How Width Affects Interior Volume and Comfort",
    seoDescription:
      "Beam is the width of a yacht  -  and it drives interior volume more than length does. Full breakdown of how beam affects charter comfort and itinerary options.",
    canonical: "https://georgeyachts.com/glossary/beam",
  },

  {
    slug: "draft",
    term: "Draft",
    alsoKnownAs: ["Draught", "Yacht Draft", "Vessel Draft"],
    category: "specs",
    shortDefinition:
      "Draft is the vertical distance between the waterline and the deepest point of a yacht's hull (typically the keel or rudder). Deeper draft means more sailing stability but limits access to shallow anchorages.",
    longDefinition:
      "Draft is the constraint that determines where a yacht can anchor or moor. Lakka on Paxos is 3 to 4 metres over sand, Vathy on Ithaca 3.5 to 4 off the town, Mongonisi 3 to 6, the Despotiko channel off Antiparos 4 to 9: a catamaran drawing a metre and a half lies in all of them, a sailing yacht drawing three picks its spot with care. This single specification opens or closes whole categories of Greek anchorages. " +
      "**Draft by yacht type, typical:** small motor yachts (24-30m): 1.8-2.3m. Large motor yachts (40-55m): 2.4-3.2m. Sailing yachts (most): 2.5-4.5m (deeper because of the keel for sailing performance). Catamarans: 1.2-1.5m (no keel  -  flat bottom). Trawler yachts: 2.0-2.8m. " +
      "**Greek anchorages where draft matters most, from the house guides:** the Despotiko channel off Antiparos (4 to 9 m over sand), Lakka and Longos on Paxos (3 to 4 m), Mongonisi (3 to 6 m), Vathy on Ithaca (3.5 to 4 m), Kolona on Kythnos (3 to 10 m), Naxos harbour (4 to 7 m). Catamarans lie close in at all of these; deep-draft sailing yachts anchor further out. " +
      "**Draft trade-off:** sailing yachts have deep draft because the keel provides sailing performance and counterbalance to the mast. Motor yachts can have shallower drafts because they don't need that. But all yachts above 35m typically have 2.4m+ draft to provide enough underwater volume for crew quarters and machinery.",
    whyItMatters:
      "If your itinerary includes the shallow anchorages (the Despotiko channel, the north coast of Paxos, the inner harbours of Ithaca and Meganisi), draft is the single most important spec. A party that wants the Small Cyclades or the inner Ionian close in needs a catamaran or a shallow-draft motor yacht.",
    examples: [
      {
        title: "Yacht-anchorage compatibility, the Despotiko channel",
        body: "Despotiko, from the Paros guide: 4 to 9 metres over sand with excellent holding, one of the most protected anchorages in the southern Cyclades in a northerly. A catamaran drawing 1.5 metres lies in the shallow end by the beach; a sailing yacht drawing 3 metres anchors in the deeper middle; a 40 metre motor yacht drawing more than that lies outside and tenders in.",
      },
    ],
    faq: [
      {
        q: "Why do sailing yachts have deeper draft than motor yachts?",
        a: "The deep keel of a sailing yacht provides counterbalance to the mast (preventing tipping under sail) and improves windward sailing performance. Motor yachts don't have sails, so they don't need deep keels  -  only enough hull depth for stability and machinery.",
      },
      {
        q: "How shallow can catamarans go?",
        a: "Most luxury catamarans have 1.2-1.5m draft. Some performance catamarans with retractable daggerboards can reduce to under 1m. This is the major reason families with shallow-anchorage preference choose catamarans.",
      },
      {
        q: "Does draft change when the yacht is loaded?",
        a: "Slightly. A fully fuelled, fully provisioned yacht with 12 guests aboard sits a few centimetres deeper than the empty figure. Specs usually quote 'full load' draft, which is the safest planning number.",
      },
    ],
    relatedTerms: ["loa", "beam", "catamaran-charter", "sailing-yacht"],
    relatedPages: [
      { title: "Yacht size visualizer", url: "/yacht-size-visualizer" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Yacht Draft Explained: How Deep a Yacht Sits",
    seoDescription:
      "Draft determines which anchorages a yacht can enter. Full breakdown of draft by yacht type and Greek anchorages where draft is the deciding spec.",
    canonical: "https://georgeyachts.com/glossary/draft",
  },

  {
    slug: "flybridge",
    term: "Flybridge",
    alsoKnownAs: ["Fly Deck", "Sun Deck", "Upper Deck"],
    category: "specs",
    shortDefinition:
      "The flybridge is the upper outdoor deck of a motor yacht, typically above the main saloon, used for sunbathing, dining, helm operation, and entertaining. It is one of the most-used spaces on a yacht in the Mediterranean season.",
    longDefinition:
      "The flybridge is where most of life on a Mediterranean yacht happens. Breakfast on the flybridge with the morning sun. Lunch on the flybridge looking at Schinoussa. Sunset cocktails on the flybridge facing the Cyclades sunset. Dinner on the flybridge under the stars. On a well-designed yacht the flybridge is the heart of the charter, not the saloon. " +
      "**What a typical flybridge contains:** open dining table seating 8-12, sunpads on the foredeck section, a wet bar, often a jacuzzi or pool, a secondary helm station (so the captain can navigate while social activity continues below), shade structures (bimini or hardtop), occasionally a flat-screen TV. " +
      "**Flybridge vs sun deck terminology:** on smaller motor yachts (under 30m) the term 'flybridge' is standard. On larger superyachts (40m+) with multiple upper decks, the topmost deck is often called the 'sun deck' or 'sky lounge', and 'flybridge' refers specifically to a covered/semi-covered helm-and-lounge area on the second-from-top deck. Terminology varies by builder. " +
      "**Why the flybridge is the most-used space:** the Mediterranean sun and breeze make outdoor living the default 9 months of the year. A yacht with an enclosed saloon and weak flybridge feels cramped quickly. A yacht with a generous flybridge feels twice as big as it is.",
    whyItMatters:
      "When viewing yacht photos or virtual tours, the flybridge is the space to evaluate most carefully. Square footage, shade options, dining capacity, jacuzzi presence  -  these are the variables that drive day-to-day comfort. A weak flybridge condemns a charter to indoor living.",
    examples: [
      {
        title: "Standard flybridge, 35m motor yacht",
        body: "Open dining table for 10. Sunpads forward. Wet bar. Bimini shade. Spa pool seating 6. Secondary helm with full instruments. About 60 m² of total useable space.",
      },
      {
        title: "Sun deck on a 55m superyacht",
        body: "Two zones: forward sun deck with massive sunpads + jacuzzi for 8. Aft sun deck with full dining for 12 + outdoor cinema screen. Hard-top shade with retractable louvers. About 120 m² total.",
      },
    ],
    faq: [
      {
        q: "Do all motor yachts have flybridges?",
        a: "Most do. Some 'sportfishers' or pure-performance motor yachts have minimal or no flybridge to reduce weight and air resistance. For luxury chartering, a meaningful flybridge is essentially mandatory.",
      },
      {
        q: "Can sailing yachts have flybridges?",
        a: "Rarely. A flybridge would interfere with the boom and rigging. Sailing yachts have other forms of upper-deck space (cockpit, deckhouse roof) but not a flybridge as such.",
      },
      {
        q: "Is the flybridge usable in bad weather?",
        a: "Only with a hardtop or bimini cover. Open flybridges become unusable in rain or strong wind. Yachts with retractable awnings or fully-enclosed flybridges (with side curtains) can be used in more conditions.",
      },
    ],
    relatedTerms: ["motor-yacht", "loa", "beam", "tender"],
    relatedPages: [
      { title: "Full fleet", url: "/charter-yacht-greece" },
      { title: "Yacht size visualizer", url: "/yacht-size-visualizer" },
    ],
    seoTitle: "What Is a Yacht Flybridge? The Top-Deck Space",
    seoDescription:
      "The flybridge is the upper outdoor deck where most of Mediterranean yacht life happens. Full breakdown of what to look for and how it differs from a sun deck.",
    canonical: "https://georgeyachts.com/glossary/flybridge",
  },

  {
    slug: "stabilizers",
    term: "Stabilizers (Stabilisers)",
    alsoKnownAs: ["Gyroscopic Stabilizer", "Seakeeper", "Fin Stabilizer", "Zero-Speed Stabilizer"],
    category: "specs",
    shortDefinition:
      "Stabilizers are mechanical or gyroscopic systems that counteract a yacht's roll, eliminating the side-to-side motion that causes seasickness. Modern luxury yachts use 'zero-speed' stabilizers that work at anchor as well as underway.",
    longDefinition:
      "Roll, the side-to-side motion of a yacht as waves push the hull, is the single largest comfort variable on a yacht. A yacht without stabilisers at anchor in a swell rolls enough to unsettle a motion-sensitive guest and to move the glasses on the table; a yacht with zero-speed stabilisation in the same swell barely moves. " +
      "**Two stabiliser technologies on modern yachts:** **(1) Fin stabilisers**, underwater fins on either side of the hull that pivot to counter roll, highly effective under way and, on the newer zero-speed systems, at anchor as well. **(2) Gyroscopic stabilisers**, internal spinning gyroscopes whose angular momentum counters roll, effective at any speed including dead-stopped at anchor. " +
      "**Why stabilisers matter for charter selection in Greece:** the Meltemi blows through the central Cyclades on July and August afternoons, and the swell it raises reaches the south-coast lees of Mykonos and the bays of Paros. Lunch at anchor on a stabilised yacht is lunch; on an unstabilised one it is a matter of bracing. The Saronic and the Ionian are sheltered, so the fit matters most for a Cyclades week. " +
      "**Fin or gyro, the honest comparison (2026-10-22):** fins work hardest under way and the zero-speed versions hold at anchor too, but they are appendages below the waterline, add a little drag and need a yard for service; gyroscopes sit inside the hull, work at any speed including dead stopped, draw nothing from the shape of the boat and are quieter in the water, but they spin up for a while before they take effect, draw generator power all day at anchor, and a large one takes real volume out of the engine room. On the yachts a charterer meets in Greece, 20 to 50 metres, the newer builds and the recent refits carry one of the two as a matter of course, and the only comparison that matters to a guest is zero-speed capable or not. " +
      "**Sailboats and catamarans:** a sailing yacht under sail is steadied by the sails themselves, and stabilizers are rare and rarely needed; a catamaran needs none, because two hulls barely roll at anchor, which is the reason a crewed catamaran is the comfortable answer for a motion-sensitive family in the Cyclades even without the spec. The fit is a motor yacht question. " +
      "**The questions to ask:** does the yacht have stabilisers, are they zero-speed capable, fin or gyroscopic, when were they last serviced. The fit is a yacht-by-yacht fact stated on each rate card, and this house confirms it with the owner before a name goes on a shortlist. Eleven motor yachts we represent state stabilisers on their listing: FREEDOM, LADY NATASA, NAYLA, SUMMER FUN, DALOLI, PROJECT STEEL, OAK, RIANA II, NAIA, PAREAKI II and LA PELLEGRINA 1; several of the crewed catamarans state stabilisers too, though two hulls barely roll at anchor to begin with.",
    whyItMatters:
      "Stabilisers are the most cost-effective comfort variable in a Cyclades week. Comparing two motor yachts of similar length on the Greek Charter Index 2026, the one with zero-speed stabilisation delivers a noticeably better week in a Meltemi, and this house surfaces the spec before the price.",
    examples: [
      {
        title: "Stabilised under 28 metres",
        body: "NAYLA, a Monte Carlo Yachts 80 built 2018 with stabilisers at anchor and under way, EUR 39,500 to 47,500 a week; LADY NATASA, a Ferretti 830 with zero-speed stabilisers, EUR 34,000 to 37,000; SUMMER FUN, an Admiral 101 refitted 2026, EUR 45,000 to 65,000. The Cyclades week for a motion-sensitive party at the quieter end of the band, each rate from the yacht's own card.",
      },
      {
        title: "Stabilised with twelve berths",
        body: "SUMMER FUN, an Admiral 101 at 30.8 metres, stabilised both ways and refitted 2026, EUR 45,000 to 65,000; PROJECT STEEL at 34 metres, EUR 55,000 to 67,000; PAREAKI II at 39 metres; LA PELLEGRINA 1 at 50. The family group's answer to an August week in the Cyclades.",
      },
    ],
    faq: [
      // 2026-10-09 GSC strike. "yacht stabilizers" (American spelling): 152
      // impressions, position 14.5, zero clicks over 28 days, every one of
      // them on this page. The page carried only the British spelling in its
      // questions, and nine out of ten of our guests are American.
      {
        q: "What are yacht stabilizers, and does my charter yacht need them?",
        a: "Yacht stabilizers are the fins or gyroscopes that cancel a yacht's roll, the side to side motion that makes a guest seasick and moves the glasses on the table. Zero-speed systems work at anchor as well as under way, which is where a charter week is actually spent. For a Cyclades week in July or August, when the Meltemi raises swell that reaches the lee of Mykonos and the bays of Paros, stabilizers are the single most cost-effective comfort spec on the card. For the sheltered Saronic or Ionian they matter less. Eleven of the motor yachts this house represents state stabilizers on their listing.",
      },
      {
        q: "Are fin stabilizers worth it on a charter yacht?",
        a: "On a motor yacht in the Cyclades, yes. Fins pivot underwater to counter roll and are highly effective under way; the newer zero-speed fins hold the yacht steady at anchor too, which is where lunch and the afternoon happen. Gyroscopic systems do the same job from inside the hull at any speed. On a crewed catamaran the question matters far less, because two hulls barely roll at anchor to begin with. Ask for the system type, whether it is zero-speed capable, and the last service date, and this house confirms all three with the owner before a name goes on your shortlist.",
      },
      // 2026-10-22 (George, Thursday refresh). Over 110 days this page drew
      // 1,473 impressions at 18.6 and no clicks; the American spellings and
      // the comparison questions were the ones we were seen for and did not
      // answer in a question of their own: "yacht stabilizer system" 31,
      // "best stabilization systems for yachts and motorboats" 48, "gyro
      // stabilizers pros and cons" 17, "sailboat stabilizer" 19, "yachts for
      // charter with stabilisers" 45.
      {
        q: "What is a yacht stabilizer system, and which types exist?",
        a: "A yacht stabilizer system is the equipment that cancels roll, the side to side motion of the hull in a swell. Two families exist on the yachts a charterer meets in Greece: fin stabilizers, pivoting fins below the waterline on each side of the hull, and gyroscopic stabilizers, a spinning flywheel inside the hull whose angular momentum resists the roll. Both come in versions that work at anchor, which is where a charter week is mostly spent; the older fin systems work under way only. On a rate card the words to look for are zero-speed or at anchor; if neither appears, ask.",
      },
      {
        q: "What are the best stabilization systems for yachts and motorboats?",
        a: "For a charter guest the best system is the one that works at anchor, because lunch, the afternoon swim and the night are spent at anchor, not under way. Zero-speed fins and gyroscopic units both do that; under way, fins have the edge on larger hulls and gyros on smaller ones where there is no room for appendages. Brand names come and go on the listings, so this house asks three things of every motor yacht before it goes on a shortlist: the type, whether it is zero-speed capable, and the last service date. Of the motor yachts we represent, eleven state stabilizers on their card, and the examples above carry the rates.",
      },
      {
        q: "What are the pros and cons of gyro stabilizers for yachts?",
        a: "Pros: they work at any speed including dead stopped, there is nothing below the waterline to foul or service in a yard, they are silent in the guest spaces, and they fit a hull that was never designed for fins. Cons: they need time to spin up before they take effect, they draw generator power all day at anchor so the fuel inside the APA rises slightly, a large unit takes real volume from the engine room, and on a big hull in a heavy swell under way fins still do more. For a 20 to 35 metre motor yacht at anchor in a Cycladic bay, which is the week most of our guests book, a gyro is an excellent answer.",
      },
      {
        q: "Does a sailboat or a catamaran need a stabilizer?",
        a: "A sailing yacht under sail is steadied by the sails and the keel, and stabilizers are rare on them; the motion a guest feels under sail is heel, not roll, and the captain reefs for it. A catamaran needs none, because two hulls barely roll at anchor, which is why a crewed catamaran is the comfortable answer for a motion-sensitive family in the Cyclades without any stabilizer on the card. The question belongs to motor yachts, and above all to the Cyclades in July and August.",
      },
      {
        q: "Which yachts for charter in Greece have stabilisers?",
        a: "Eleven of the motor yachts this house represents state stabilisers on their listing: FREEDOM, LADY NATASA, NAYLA, SUMMER FUN, DALOLI, PROJECT STEEL, OAK, RIANA II, NAIA, PAREAKI II and LA PELLEGRINA 1, from about EUR 34,000 a week for a stabilised Ferretti 830 to the 50 metre tier. Each card states the system where the owner has given it, and we confirm it before a yacht goes on your shortlist. The page on Greek charter with stabilisers lists them with rates.",
      },
      // 2026-11-03 weekly GSC strike: "how do yacht stabilizers work",
      // 11 impressions at 14.0. The page named the two systems but no
      // question explained the mechanism in the searcher's words.
      {
        q: "How do yacht stabilizers work?",
        a: "Both systems answer the roll with a force in the opposite direction. Fin stabilizers are blades below the waterline on each side of the hull; a gyro sensor reads the roll and the fins pivot, like an aircraft's ailerons, to push the hull back level. Under way the water flowing past does the work; at anchor zero-speed fins flap to make their own lift. A gyroscopic stabilizer is a heavy flywheel spinning in a vacuum inside the hull; when the yacht rolls, the flywheel tilts and its momentum resists the roll, at any speed including dead stopped.",
      },
      {
        q: "Do all luxury yachts have stabilisers?",
        a: "No. The newer motor yachts usually carry zero-speed stabilisation; older yachts vary, some retrofitted, some with fins that work under way only. Ask for the model and the year, and ask specifically whether the system is zero-speed capable. On the yachts this house represents the answer is on the rate card.",
      },
      {
        q: "Are stabilisers noisy?",
        a: "Modern systems are essentially silent in the guest spaces. Some older fin systems and large gyroscopes produce a faint low hum noticeable only when engaged.",
      },
      {
        q: "Do stabilisers consume a lot of fuel?",
        a: "Gyroscopic systems run on the generator, so the yacht burns a little more fuel at anchor with them on. The cost sits inside the APA and is small against a week's fuel; the comfort gain is not.",
      },
      {
        q: "Can I turn the stabilisers off?",
        a: "Yes, but rarely necessary. The captain may disengage them in flat-calm conditions; most guests want them on whenever there is any swell. A sailing yacht under sail is steadied by the sails themselves, and a catamaran needs none.",
      },
    ],
    relatedTerms: ["motor-yacht", "draft", "beam", "captain"],
    relatedPages: [
      { title: "The eight stabilised yachts, with rates", url: "/best-yachts-greece-stabilizers-smooth-sailing" },
      { title: "Greek yacht charter with stabilisers", url: "/yacht-charter-greece-with-stabilizers" },
      { title: "Full fleet", url: "/charter-yacht-greece" },
    ],
    seoTitle: "Yacht Stabilizers Explained: Fins, Gyros, Which Yachts Have Them",
    seoDescription:
      "Fin against gyroscopic, which systems work at anchor, whether a catamaran needs one, and the eleven crewed yachts in Greece that state stabilizers, with rates.",
    canonical: "https://georgeyachts.com/glossary/stabilizers",
  },
];

// ── Helper lookups (mirrors articleSeo.js / islands.js style) ────

export function getGlossaryTermBySlug(slug) {
  return GLOSSARY_TERMS.find((t) => t.slug === slug) || null;
}

export function getGlossaryByCategory(category) {
  return GLOSSARY_TERMS.filter((t) => t.category === category);
}

export const GLOSSARY_CATEGORIES = [
  { slug: "pricing", label: "Pricing & Contracts" },
  { slug: "charter-types", label: "Charter Types" },
  { slug: "yacht-types", label: "Yacht Types" },
  { slug: "operations", label: "Operations" },
  { slug: "crew", label: "Crew" },
  { slug: "specs", label: "Specifications" },
  { slug: "legal", label: "Legal" },
];
