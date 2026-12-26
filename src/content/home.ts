/**
 * Home page content — typed local source (no CMS).
 * Approved with the key-frame proofs, 18 Dec 2026 (copy, project slots and facts
 * are Stage 3 canon drafts signed off with the frames).
 */

import { selectedWorkProjects } from "./work";

export type { WorkProject } from "./work";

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

  /** 02 · Selected work (Daylight) — curated four from the shared work canon. */
  work: {
    index: "02",
    label: "Selected work",
    projects: selectedWorkProjects,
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
    mail: "studio@eavewood.com",
  },
} as const;

