// Guides that read the same in every state live once at the root, /guides/<slug>/, and every state
// section links to that one copy. That keeps 25 near-identical pages out of the index.
// The national /guides/ index, state guide indexes, sitemaps and llms.txt all read this list.

export type GuideGroup = "california" | "emergency" | "damage" | "money" | "insider" | "research";
export interface NationalGuide { slug: string; title: string; note: string; group: GuideGroup }

export const NATIONAL_GUIDES: NationalGuide[] = [
  { slug: "california-storm-flooding-mud-first-48-hours", group: "california", title: "California storm: floodwater or mud in your home", note: "Re-entry safety, evidence for the claim, what comes out and the 48-hour drying deadline." },
  { slug: "california-homeowners-insurance-storm-flood-mudslide", group: "california", title: "Does California insurance cover this storm?", note: "Rain, flood, mudslides, the FAIR Plan and DIC, efficient proximate cause and your claim deadlines." },
  { slug: "california-flood-insurance-nfip-claim", group: "california", title: "Filing a flood insurance claim in California", note: "Mudflow vs. landslide, the 60-day proof of loss, what NFIP won't pay and how to appeal." },
  { slug: "california-storm-fema-individual-assistance", group: "california", title: "FEMA help after the California storm", note: "When it opens, 2026–27 amounts, California's supplemental grant, denials and appeals." },
  { slug: "california-storm-damage-no-flood-insurance-money", group: "california", title: "No flood insurance: where the money can come from", note: "Property tax deferral and reassessment, state and federal tax deductions, SBA loans and Prop 19." },
  { slug: "california-storm-repair-contractors-price-gouging-law", group: "california", title: "Hiring help after the California storm", note: "Price-gouging limits, CSLB licenses, down payments and the seven-day right to cancel." },
  { slug: "water-damage-mold-emergency", group: "emergency", title: "Water damage or mold emergency: what to do now", note: "The steps to take while you wait for help, and the ones to skip, like bleach." },
  { slug: "sewer-backup", group: "emergency", title: "Sewer backup in your basement", note: "Safe cleanup, whose pipe failed, and what water backup coverage pays." },
  { slug: "basement-flooding-sump-pump", group: "emergency", title: "Flooded basement and sump pump failure", note: "Five sources of basement water, how each is handled and insured, and where it floods most." },
  { slug: "roof-leak", group: "emergency", title: "Roof leaking into the house", note: "Catch the water, protect the ceiling, tarp safely and file the claim." },
  { slug: "appliance-leaks", group: "emergency", title: "Washer, dishwasher, fridge and toilet leaks", note: "Which valve to close, and the hoses that fail most." },
  { slug: "water-heater-leaking", group: "emergency", title: "Water heater leaking", note: "Shut it down, find the leak, repair or replace." },
  { slug: "call-insurance-or-restoration-company-first", group: "emergency", title: "Call insurance or a restoration company first?", note: "Why drying can't wait for the adjuster, and a same-day script for both calls." },
  { slug: "mold-after-water-damage", group: "damage", title: "Mold after water damage", note: "The 24 to 48 hour window, what you can clean yourself, and the humid counties where it starts fastest." },
  { slug: "ice-dams", group: "damage", title: "Ice dams and ceiling leaks", note: "Why they form, safe removal, the attic fix, and where freeze-thaw cycles are most frequent." },
  { slug: "small-leak-dry-it-yourself-or-call-a-pro", group: "damage", title: "Small leak: dry it yourself or call a pro?", note: "Five checks: water type, time wet, materials, size and hidden spread." },
  { slug: "mold-after-leak-safe-to-sleep", group: "damage", title: "Found mold after a leak: safe to sleep there?", note: "Who's most at risk, when to sleep elsewhere, and why testing is usually unnecessary." },
  { slug: "water-damage-categories", group: "damage", title: "Clean, gray or black water", note: "The three categories and four classes of water damage." },
  { slug: "signs-of-hidden-water-damage", group: "damage", title: "Signs of hidden water damage", note: "Stains, smells, soft floors and the water meter test." },
  { slug: "how-long-does-water-damage-take-to-dry", group: "damage", title: "How long water damage takes to dry", note: "Typical drying times by material, and what dry really means." },
  { slug: "black-mold", group: "damage", title: "Black mold: what it is and what to do", note: "Why color doesn't matter, health effects, and when testing helps." },
  { slug: "crawl-space-moisture", group: "damage", title: "Crawl space water and mold", note: "Where the water comes from, and vapor barriers vs. encapsulation." },
  { slug: "does-homeowners-insurance-cover-water-damage", group: "money", title: "Does homeowners insurance cover water damage?", note: "Sudden vs. gradual, flood, sewer backup, and mold limits." },
  { slug: "water-damage-restoration-cost", group: "money", title: "What restoration costs", note: "2026 national ranges and what moves them." },
  { slug: "choosing-restoration-company", group: "money", title: "Choosing a restoration company", note: "Questions, paperwork, red flags, and cancellation and licensing rules in the states we've verified." },
  { slug: "insurance-preferred-vendor-or-own-contractor", group: "money", title: "Insurer's preferred vendor or your own company?", note: "What preferred vendors are, the real trade-offs, and seven questions for either." },
  { slug: "restoration-work-authorization-assignment-of-benefits", group: "money", title: "Before you sign: work authorization or assignment of benefits?", note: "What each document does, the clauses to read, and your right to cancel." },
  { slug: "water-mitigation-bill-too-high", group: "money", title: "Mitigation bill too high, or insurance paid less?", note: "How to read the invoice, the drying logs to ask for, and how disputes get settled." },
  { slug: "how-restoration-estimates-are-priced", group: "insider", title: "How water damage estimates are really priced", note: "The shared software and price lists, O&P, and the line items that move the total." },
  { slug: "who-answers-water-damage-restoration-calls", group: "insider", title: "Who answers when you call a water damage number?", note: "Referral fees, call centers, lead networks and fake map listings, including our part." },
  { slug: "moisture-meters-thermal-cameras-is-it-dry", group: "insider", title: "Is your house actually dry?", note: "Meters, thermal cameras, the drying goal, and drying that's stretched or cut short." },
  { slug: "mold-testing-and-remediation-conflicts-of-interest", group: "insider", title: "Mold testing and remediation: conflicts of interest", note: "Why the tester shouldn't be the remover, scare tactics, and upsells that don't remove mold." },
  { slug: "water-damage-claim-words-adjusters-listen-for", group: "insider", title: "What your adjuster is listening for", note: "Cause and timing, the hidden-leak exception, recorded statements and the evidence that counts." },
  { slug: "storm-chasers-deductible-offers-public-adjusters", group: "insider", title: "Storm chasers, deductible offers and public adjusters", note: "What each post-storm pitch means, your right to cancel, and when a public adjuster pays off." },
  { slug: "contents-pack-out-and-cleaning", group: "insider", title: "Your belongings: pack-outs, cleaning and the inventory", note: "When a pack-out makes sense, how it's billed, and why nothing leaves undocumented." },
  { slug: "mitigation-vs-rebuild-same-company", group: "insider", title: "Mitigation and rebuild: same company or not?", note: "How day-one tear-out sets the rebuild bill, matching, and following the money." },
  { slug: "burst-pipe-what-to-do", group: "emergency", title: "Burst pipe: what to do in the first hour", note: "Shut off the water, make the room safe, record the damage and decide what you can dry yourself." },
  { slug: "frozen-pipe-burst-inside-wall", group: "emergency", title: "A pipe burst inside the wall or ceiling", note: "How to confirm a hidden burst, open the wall carefully and dry a closed cavity." },
  { slug: "pipe-burst-while-away", group: "emergency", title: "Came home to a burst pipe", note: "Entering safely, building the timeline and handling days-old water and the claim." },
  { slug: "water-leaking-through-ceiling", group: "emergency", title: "Water leaking through the ceiling", note: "Relieve a bulge safely, find whether it's the roof, a pipe or the AC, and when drywall has to come down." },
  { slug: "water-dripping-from-light-fixture", group: "emergency", title: "Water dripping from a light fixture or ceiling fan", note: "The electrical safety steps first, and what must happen before you use the circuit again." },
  { slug: "furnace-leaking-water", group: "emergency", title: "Furnace leaking water", note: "Condensate, frozen drains, humidifiers and venting: what's normal and what to do tonight." },
  { slug: "vacant-home-burst-pipe", group: "damage", title: "Vacant, seasonal or second home in winter", note: "Heat on or drain down, monitoring that works in a storm, and what to do if you arrive to a frozen house." },
  { slug: "does-insurance-cover-burst-pipes", group: "money", title: "Does insurance cover a burst pipe?", note: "What's paid, what isn't, and why burst-pipe claims get denied." },
  { slug: "does-insurance-cover-frozen-pipes", group: "money", title: "Frozen pipes and insurance", note: "The 'reasonable care' heat-or-drain condition and the evidence that decides freeze claims." },
  { slug: "does-insurance-cover-ice-dams", group: "money", title: "Ice dams and insurance", note: "Interior damage vs. removal and roof repairs, and how to document the claim." },
  { slug: "vacant-home-water-damage-insurance-exclusion", group: "money", title: "Vacant or unoccupied home: water damage coverage", note: "Vacancy definitions, 30- and 60-day rules and how to stay covered." },
  { slug: "burst-pipe-water-damage-cost", group: "money", title: "What a burst pipe really costs", note: "The plumber, the drying and the rebuild, with four worked scenarios." },
  { slug: "winter-frozen-pipe-risk-by-county", group: "research", title: "Frozen pipe risk by county", note: "Where freezes are routine, where they're rare but deep, ranked from NOAA and Census data." },
];

export const guidePath = (slug: string) => `/guides/${slug}/`;
export const nationalGuide = (slug: string) => NATIONAL_GUIDES.find((g) => g.slug === slug)!;

// Other site-wide reference pages that live at the root.
export const REFERENCE_PAGES = [
  { path: "/guides/", title: "All guides", note: "Every water, mold and fire guide in one place." },
  { path: "/glossary/", title: "Restoration glossary", note: "Plain-English definitions of the terms adjusters and contractors use." },
  { path: "/water-damage-statistics/", title: "Water damage risk by state", note: "Housing age, freeze nights and heavy rain for every state we cover." },
  { path: "/tools/cost-estimator/", title: "Water damage cost estimator", note: "A quick mitigation range for your square footage and water type." },
  { path: "/tools/emergency-checklist/", title: "Printable emergency checklist", note: "One page to keep by the water heater." },
];
