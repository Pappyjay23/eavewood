/**
 * Work canon — typed local source for /work, the Home Selected Work preview
 * dialog and the upcoming /work/[slug] project chapters. Copy and facts for
 * the newer entries remain Stage 3 drafts pending user approval.
 */

export const workIndex = {
  label: "Selected work",
  count: "Seven projects",
  heading: { before: "Work, in ", accent: "full light", after: "." },
  lead: "Seven projects across civic, commercial, residential and hospitality work — three built, four in development.",
} as const;

export const workProjects = [
  {
    slug: "northlight-hall",
    index: "01",
    title: ["Northlight", "Hall"],
    sideLabel: "Civic",
    tag: "In development",
    meta: "Civic & cultural — Atlantic coast",
    year: "2027",
    tone: "light",
    visual: "northlight",
    alt: "Northlight Hall at dusk — twin white concrete wings arc over two glass drums, reflected in a still mirror pool.",
    href: "/work/northlight-hall",
    note: "A civic hall in development: twin ivory concrete wings arc over two glass drums, opening a mirrored court to northern light.",
    facts: [
      { label: "Program", value: "Civic & cultural" },
      { label: "Location", value: "Atlantic coast" },
      { label: "Year", value: "2027" },
      { label: "Status", value: "In development" },
    ],
  },
  {
    slug: "solstice-hall",
    index: "02",
    title: ["Solstice", "Hall"],
    sideLabel: "Culture",
    tag: "In development",
    meta: "Civic & cultural — Estuary",
    year: "2028",
    tone: "dark",
    visual: "bronzeHall",
    alt: "Solstice Hall at blue hour — a sweeping bronze crown roof lifted on four sculpted ivory supports above a glowing glass foyer and reflecting pool.",
    href: "/work/solstice-hall",
    note: "A concert hall in development: a single sweeping bronze crown lifted on four sculpted ivory supports above a glowing glass foyer.",
    facts: [
      { label: "Program", value: "Civic & cultural" },
      { label: "Location", value: "Estuary" },
      { label: "Year", value: "2028" },
      { label: "Status", value: "In development" },
    ],
  },
  {
    slug: "ashgrove-retreat",
    index: "03",
    title: ["Ashgrove", "Retreat"],
    sideLabel: "Hospitality",
    tag: "Completed 2024",
    meta: "Hospitality — Garden",
    year: "2024",
    tone: "light",
    visual: "gardenHall",
    alt: "Ashgrove Retreat exterior — a tall board-formed concrete garden hall with a curved end wall and a continuous clerestory slot, opening through a deep oak-slatted veranda onto a travertine terrace, gravel court and olive garden in warm late-afternoon light.",
    href: "/work/ashgrove-retreat",
    note: "A garden retreat of board-formed concrete and oak — one skylit living hall holding the day’s light.",
    facts: [
      { label: "Program", value: "Hospitality" },
      { label: "Location", value: "Garden" },
      { label: "Year", value: "2024" },
      { label: "Status", value: "Completed 2024" },
    ],
  },
  {
    slug: "highwater-tower",
    index: "04",
    title: ["Highwater", "Tower"],
    sideLabel: "Commercial",
    tag: "In development",
    meta: "Commercial & hospitality — Harbour",
    year: "2028",
    tone: "dark",
    visual: "tower",
    alt: "Highwater Tower at nightfall — a 320-metre fluted ivory and bronze tower with a glowing elliptical sky-garden void and lantern crown, reflected in a still pool.",
    href: "/work/highwater-tower",
    note: "A 320 m harbour tower: fluted ivory-and-bronze wings flare around a luminous sky garden and gather into a lantern crown.",
    facts: [
      { label: "Program", value: "Commercial & hospitality" },
      { label: "Location", value: "Harbour" },
      { label: "Year", value: "2028" },
      { label: "Status", value: "In development" },
      { label: "Height", value: "320 m" },
    ],
  },
  {
    slug: "cove-house",
    index: "05",
    title: ["Cove", "House"],
    sideLabel: "Residence",
    tag: "Completed 2025",
    meta: "Residential — Coast",
    year: "2025",
    tone: "dark",
    visual: "cove",
    alt: "Cove House at blue hour — a cantilevered concrete plane holds a two-storey glass living hall and lit infinity pool over a dark cove.",
    href: "/work/cove-house",
    note: "A cliff-edge residence: one deep cantilevered concrete plane holds a two-storey glass living hall and lit infinity pool above the dark cove.",
    facts: [
      { label: "Program", value: "Residential" },
      { label: "Location", value: "Coast" },
      { label: "Year", value: "2025" },
      { label: "Status", value: "Completed 2025" },
    ],
  },
  {
    slug: "windward-tower",
    index: "06",
    title: ["Windward", "Tower"],
    sideLabel: "Commercial",
    tag: "In development",
    meta: "Commercial — Bay",
    year: "2027",
    tone: "light",
    visual: "windward",
    alt: "Windward Tower at pale dusk — a slender twisting tower wrapped in champagne-bronze ribbons and blue glass, seen from below against a gold-to-blue evening sky.",
    href: "/work/windward-tower",
    note: "A 240 m twisting tower: glass and bronze ribbons rise together, turning with the harbour wind.",
    facts: [
      { label: "Program", value: "Commercial" },
      { label: "Location", value: "Bay" },
      { label: "Year", value: "2027" },
      { label: "Status", value: "In development" },
      { label: "Height", value: "240 m" },
    ],
  },
  {
    slug: "tidecliff-house",
    index: "07",
    title: ["Tidecliff", "House"],
    sideLabel: "Residence",
    tag: "Completed 2023",
    meta: "Residential — Basalt coast",
    year: "2023",
    tone: "dark",
    visual: "tidecliff",
    alt: "Tidecliff House at dusk — five stacked cantilevered concrete terraces with bronze glass climb a basalt cliff above a lit waterfall and the dark sea.",
    href: "/work/tidecliff-house",
    note: "A cliffside residence of five stacked cantilevered terraces — ivory concrete and bronze glass stepping down to a lit waterfall and the dark sea.",
    facts: [
      { label: "Program", value: "Residential" },
      { label: "Location", value: "Basalt coast" },
      { label: "Year", value: "2023" },
      { label: "Status", value: "Completed 2023" },
    ],
  },
] as const;

export type WorkProject = (typeof workProjects)[number];

/** Home Selected Work remains the curated first four; /work lists all seven. */
const SELECTED_WORK_SLUGS = new Set<string>([
  "northlight-hall",
  "solstice-hall",
  "ashgrove-retreat",
  "highwater-tower",
]);

export const selectedWorkProjects: readonly WorkProject[] = workProjects.filter(
  (project) => SELECTED_WORK_SLUGS.has(project.slug),
);
