/* ============================================================
   SITE CONFIG — the only file to edit for a new client.
   Change the name, phone, towns, colors and prices; the whole site updates.
   ============================================================ */
window.SITE = {
  name: "Brightyard Junk Removal",
  shortName: "Brightyard",
  trade: "Junk removal & hauling",
  tagline: "Point at it. It's gone.",
  phone: "(865) 555-0193",
  email: "hello@example.com",
  city: "Knoxville",
  state: "Tennessee",
  stateAbbr: "TN",
  founded: "2016",
  promise: "Same-day pickup, 7 days a week",
  insured: "Licensed & fully insured",
  /* Service-area towns. Each one gets a town page and appears in the town picker. */
  towns: ["Knoxville", "Maryville", "Farragut", "Oak Ridge", "Powell", "Seymour", "Clinton", "Lenoir City"],
  /* Brand colors */
  colors: {
    ink:    "#111418",   // page dark
    paper:  "#f6f3ec",   // light sections
    sun:    "#ffd23f",   // main accent / buttons
    mint:   "#3ddc97",   // donate / recycle
    coral:  "#ff6b4a"    // highlights
  },
  /* Truck-load pricing (USD). The estimator fills the truck by volume. */
  pricing: { minimum: 99, fullLoad: 649, truckCubicYards: 15 }
};
