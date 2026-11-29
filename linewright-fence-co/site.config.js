/* ============================================================
   SITE CONFIG — the only file to edit for a new client.
   Change the name, phone, towns, prices and colors; the whole site updates.
   ============================================================ */
window.SITE = {
  name: "Linewright Fence Co.",
  shortName: "Linewright",
  trade: "Fence installation",
  tagline: "Good fences. Great neighbors.",
  phone: "(865) 555-0138",
  email: "quotes@example.com",
  city: "Knoxville",
  state: "Tennessee",
  stateAbbr: "TN",
  founded: "2006",
  warranty: "10-year workmanship warranty",
  credential: "Licensed & insured",
  leadDays: 10,                 // typical days from signed quote to install
  /* Service-area towns. Each one gets a town page and appears in the town picker. */
  towns: ["Knoxville", "Farragut", "Maryville", "Oak Ridge", "Lenoir City", "Powell", "Alcoa", "Seymour"],
  /* Installed price ranges per linear foot at 6 ft tall (used by the fence builder). */
  pricing: {
    privacy:    [32, 42],
    picket:     [24, 34],
    horizontal: [48, 62],
    aluminum:   [38, 52],
    vinyl:      [36, 48],
    chain:      [16, 24],
    gate:       [450, 750],     // per walk gate
    removal:    [3, 5]          // per foot to haul away an old fence
  },
  /* Brand colors */
  colors: {
    pine:    "#1c3328",   // dark sections
    cedar:   "#c8783a",   // accent
    sawdust: "#f4eee4",   // light sections
    iron:    "#202427",   // text
    sky:     "#d6e7ee"    // hero sky
  }
};
