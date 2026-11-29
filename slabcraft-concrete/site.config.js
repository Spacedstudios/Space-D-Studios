/* ============================================================
   SITE CONFIG — the only file to edit for a new client.
   Change the name, phone, towns, prices and colors; the whole site updates.
   ============================================================ */
window.SITE = {
  name: "Slabcraft Concrete",
  shortName: "Slabcraft",
  trade: "Concrete contractor",
  tagline: "Poured right. Built to stay.",
  phone: "(865) 555-0154",
  email: "pour@example.com",
  city: "Knoxville",
  state: "Tennessee",
  stateAbbr: "TN",
  founded: "2003",
  psi: "4,000",                  // standard mix strength we pour
  credential: "ACI-certified finishers",
  warranty: "5-year crack warranty",
  /* Service-area towns. Each one gets a town page and appears in the town picker. */
  towns: ["Knoxville", "Maryville", "Farragut", "Oak Ridge", "Lenoir City", "Sevierville", "Powell", "Loudon"],
  /* Installed price ranges per square foot at 4 in thick (used by the pour planner). */
  pricing: {
    broom:    [8, 11],
    exposed:  [11, 15],
    stamped:  [14, 19],
    color:    [1.5, 2.5],        // add-on per sq ft for integral color
    tearout:  [2, 4],            // per sq ft to break out and haul old concrete
    minimum:  1800               // smallest job
  },
  /* Brand colors */
  colors: {
    slate:  "#232528",   // dark sections
    cement: "#dcd9d2",   // light sections
    chalk:  "#f6f4ef",   // page
    pour:   "#f2b705",   // accent (safety yellow)
    rust:   "#a4552f"    // secondary
  }
};
