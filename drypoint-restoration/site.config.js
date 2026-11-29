/* ============================================================
   SITE CONFIG — the only file to edit for a new client.
   Change the name, phone, towns and colors; the whole site updates.
   ============================================================ */
window.SITE = {
  name: "Drypoint Restoration",
  shortName: "Drypoint",
  trade: "Water damage restoration",
  tagline: "Water in the house? We're already on the way.",
  phone: "(865) 555-0172",
  email: "help@example.com",
  city: "Knoxville",
  state: "Tennessee",
  stateAbbr: "TN",
  founded: "2011",
  responseMinutes: 45,                 // average arrival time shown on the site
  credential: "IICRC-certified technicians",
  insured: "Licensed, bonded & insured",
  /* Service-area towns. Each one gets a town page and appears in the town picker. */
  towns: ["Knoxville", "Maryville", "Farragut", "Oak Ridge", "Lenoir City", "Sevierville", "Clinton", "Powell"],
  /* Brand colors */
  colors: {
    abyss: "#071826",   // page dark
    deep:  "#0c2a40",   // panels
    aqua:  "#35d0e8",   // accent
    foam:  "#eef7fa",   // light sections
    alert: "#ff5a3c"    // emergency
  }
};
