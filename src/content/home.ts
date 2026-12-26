/**
 * Home page content — typed local source (no CMS).
 * Approved with the key-frame proofs, 18 Dec 2026 (copy, project slots and facts
 * are Stage 3 canon drafts signed off with the frames).
 */

export const heroImageAlt =
  "Contemporary lakeside house at night — cantilevered concrete and glass volumes lit warmly from within and mirrored in still dark water.";

export const homeContent = {
  /** P0 · Prologue — After hours (Night) */
  hero: {
    caption: { line1: "international", line2: "architecture" },
    headline: {
      line1: "Monumental buildings,",
      line2: { before: "made for the ", accent: "people", after: " who" },
      line3: "live in them.",
    },
    note: "Designing quiet, enduring spaces shaped by landscape, light, and proportion.",
    featuredCard: {
      slug: "northlight-hall",
      tag: "Featured work",
    },
    cta: { label: "View selected work", href: "#selected-work" },
  },

  /** 01 · The belief (Night → first light) */
  belief: {
    index: "01",
    label: "Belief",
    heading: {
      before: "We believe a building is a promise to its place — kept in daylight, weather and ",
      accent: "time",
      after: ".",
    },
    lead: "Eavewood is an international architecture studio. We design cultural, civic, residential and pavilion buildings with exacting craft and human warmth.",
  },

  /** 02 · Selected work (Daylight) — four projects, image-led. */
  work: {
    index: "02",
    label: "Selected work",
    projects: [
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
        visual: "interior",
        alt: "Ashgrove Retreat interior — a double-height living hall in board-formed concrete and oak, crossed by a shaft of skylight above a curved bouclé sofa and travertine table.",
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
    ],
  },

  /** 03 · The hand at work (Daylight — quiet monograph) */
  method: {
    index: "03",
    label: "Method",
    heading: {
      before: "We think in drawings. We draw ",
      accent: "slowly",
      after: " — and to the millimetre.",
    },
    folioCaption: "Folio 01 — Ground floor, long section, site plan · Stillwater House",
    principles: [
      {
        index: "01",
        title: "Site first",
        body: "We begin with what is already there: the fall of the land, the path of the sun, the weather a room must hold.",
      },
      {
        index: "02",
        title: "Drawn slowly",
        body: "Drawings are tested at 1:50 and against full-scale material samples before a single line is ready to build.",
      },
      {
        index: "03",
        title: "One room, one hand",
        body: "Every project is led by the people who drew it, from first sketch to final handover.",
      },
      {
        index: "04",
        title: "Built to endure",
        body: "Materials are chosen for how they weather, and details for how they can be repaired — buildings meant to be kept.",
      },
    ],
    questions: [
      {
        q: "How will this building meet the weather?",
        a: "Shade, shelter and light are resolved in section before a single wall is set.",
      },
      {
        q: "What will it be like to live in?",
        a: "We test the rooms through every season, at every hour we can draw.",
      },
      {
        q: "How will it age?",
        a: "Materials are chosen for how they weather, not how they look on the first day.",
      },
      {
        q: "What can be taken away?",
        a: "Every element must earn its place — what remains is load-bearing, or it is light.",
      },
    ],
  },

  /** 04 · The warm hour (Daylight → Dusk) */
  warmHour: {
    index: "04",
    label: "The warm hour",
    heading: {
      before: "We build for the ",
      accent: "life",
      after: " that happens after the drawings are put away.",
    },
    caption: "Stillwater House — the living pavilion at dusk",
  },

  /** 05 · The studio (Night) */
  studio: {
    index: "05",
    label: "Studio",
    heading: {
      before: "We are a small studio with a ",
      accent: "long view",
      after: ".",
    },
    lead: "Architects, engineers and makers in one room, from first sketch to final handover. We stay deliberately small so every project is led by the people who drew it.",
    facts: [
      { value: "2011", label: "Founded" },
      { value: "24", label: "Architects & designers" },
      { value: "11", label: "Countries built in" },
      { value: "15", label: "Completed works" },
    ],
  },

  /** 06 · The invitation (Night) */
  invitation: {
    index: "06",
    label: "Invitation",
    heading: { before: "Start a ", accent: "conversation", after: "." },
    body: "Tell us about the place you have in mind. We reply to every enquiry within three working days.",
    mail: "studio@eavewood.com — placeholder until domain confirmation",
  },
} as const;

export type WorkProject = (typeof homeContent.work.projects)[number];
