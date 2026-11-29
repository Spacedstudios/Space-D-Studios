/* ============================================================
   SITE CONFIG — the only file to edit for a new client.
   Change the name, phone, towns and colors; the whole site updates.
   ============================================================ */
window.SITE = {
  name: "Hollowcrest Tree Co.",
  shortName: "Hollowcrest",
  trade: "Tree removal & care",
  tagline: "Big trees. Small footprint.",
  phone: "(865) 555-0148",            // shown on the site; also used for tap-to-call
  email: "hello@example.com",
  city: "Knoxville",
  state: "Tennessee",
  stateAbbr: "TN",
  founded: "2012",
  credential: "ISA-certified arborist on every job",
  insured: "$2M liability + workers' comp",
  /* Service-area towns. Each one gets a town page and appears in the town picker. */
  towns: ["Knoxville", "Maryville", "Lenoir City", "Farragut", "Oak Ridge", "Loudon", "Alcoa", "Powell"],
  /* Brand colors */
  colors: {
    forest: "#0e2a20",   // page dark
    moss:   "#2e5a43",   // panels
    leaf:   "#8fc79a",   // highlights
    amber:  "#e8a54b",   // accent / buttons
    cream:  "#f5efe2"    // light sections
  },
  /* Estimator base prices (USD) — tune per market */
  pricing: { base: 350, perFoot: 14, perInch: 9, nearHouse: 1.35, overHouse: 1.8, craneAdd: 900, stump: 225, haulAway: 150 }
};
