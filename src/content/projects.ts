import type { WorkProject } from "./work";

export type ProjectMove = {
  index: string;
  title: string;
  body: string;
};

export type ProjectAnnotation = {
  id: string;
  number: string;
  label: string;
  title: string;
  body: string;
  /** Pin centre as a percentage of the reading plate. */
  x: number;
  y: number;
  side: "left" | "right";
};

export type ProjectMaterial = {
  index: string;
  name: string;
  use: string;
  /** Material sample swatch — content colour, not a UI token. */
  swatch: string;
};

export type ProjectFact = {
  label: string;
  value: string;
};

export type ProjectCredit = {
  role: string;
  name: string;
};

export type ProjectSketch = {
  index: string;
  title: string;
  medium: string;
  imageKey: string;
  alt: string;
};

export type ProjectSketchesContent = {
  heading: { before: string; accent: string; after: string };
  intro: string;
  items: ProjectSketch[];
};

export type ProjectWarmPlate = {
  mediaKey: string;
  alt: string;
};

export type ProjectCompactDrawing = {
  id: string;
  caption: string;
  alt: string;
};

export type ProjectCompactSpread = {
  heading: { before: string; accent: string; after: string };
  intro: string[];
  drawings: ProjectCompactDrawing[];
  facts: ProjectFact[];
  credits: ProjectCredit[];
  closing: string;
};

export type ProjectChapterBase = {
  slug: WorkProject["slug"];
  cover: {
    /** One-sentence thesis on the overture. */
    thesis: string;
    /** Program kicker before the em dash, e.g. Civic & cultural. */
    kicker: string;
  };
  /** Warm-hour interlude plates — appears once the Flow plates are wired. */
  warmHour?: {
    caption: string;
    plates: ProjectWarmPlate[];
  };
};

export type ProjectFlagshipChapter = ProjectChapterBase & {
  tier: "flagship";
  /** 01 — First marks: loose studies placed directly after the Overture. */
  sketches?: ProjectSketchesContent;
  note: {
    heading: { before: string; accent: string; after: string };
    paragraphs: string[];
  };
  reading: {
    heading: { before: string; accent: string; after: string };
    intro: string;
    imageKey: string;
    imageAlt: string;
    caption: string;
    annotations: ProjectAnnotation[];
  };
  book: {
    heading: { before: string; accent: string; after: string };
    intro: string;
    moves: {
      title: string;
      intro: string;
      items: ProjectMove[];
    };
    site: {
      title: string;
      paragraphs: string[];
      caption: string;
      alt: string;
    };
    drawings: {
      title: string;
      intro: string;
      plan: { caption: string; alt: string };
      section: { caption: string; alt: string };
      elevation: { caption: string; alt: string };
    };
    assembly: {
      title: string;
      body: string;
      caption: string;
      alt: string;
      layers: { index: string; name: string; note: string }[];
    };
  };
  materials: {
    heading: { before: string; accent: string; after: string };
    intro: string;
    items: ProjectMaterial[];
    detail: {
      title: string;
      body: string;
      caption: string;
      alt: string;
    };
  };
  record: {
    heading: { before: string; accent: string; after: string };
    facts: ProjectFact[];
    credits: ProjectCredit[];
    closing: string;
  };
};

export type ProjectCompactChapter = ProjectChapterBase & {
  tier: "compact";
  /** Optional single First marks study placed after the Overture. */
  sketches?: ProjectSketchesContent;
  /** Single Daylight spread: drawing pair + facts + short copy. */
  spread: ProjectCompactSpread;
};

export type ProjectChapter = ProjectFlagshipChapter | ProjectCompactChapter;

/**
 * Stage 3 project-chapter canon drafts (pending user approval).
 * `work.ts` stays the single roster index; flagship and compact chapters are
 * added here as they are built.
 */
export const projectChapters: Partial<Record<WorkProject["slug"], ProjectChapter>> = {
  "northlight-hall": {
    slug: "northlight-hall",
    tier: "flagship",
    cover: {
      kicker: "Civic & cultural",
      thesis:
        "A civic hall in development: twin ivory concrete wings arc over two glass drums, opening a mirrored court to northern light.",
    },
    sketches: {
      heading: { before: "Before the wings, ", accent: "a line", after: "." },
      intro:
        "Two early studies for Northlight Hall. The twin wings, the two drums and the mirror court were already in place on the first sheet.",
      items: [
        {
          index: "01",
          title: "Two wings over two drums",
          medium: "Graphite and charcoal on paper",
          imageKey: "northlight-sketch-01",
          alt: "Graphite and charcoal perspective study of Northlight Hall from the south — twin ivory concrete wings sweep over two glass drums, the central spine and threshold between them, and the mirror court reflecting the building in the foreground.",
        },
        {
          index: "02",
          title: "The court between",
          medium: "Graphite and charcoal on paper",
          imageKey: "northlight-sketch-02",
          alt: "Loose graphite massing study of Northlight Hall from a raised three-quarter view — two ivory concrete wings spring from the central spine over two round glass drums, with sweeping construction arcs and the mirror court beside them.",
        },
      ],
    },
    note: {
      heading: {
        before: "A civic room for ",
        accent: "northern light",
        after: ".",
      },
      paragraphs: [
        "Northlight Hall began with a plain brief: a museum and civic room for a coastal town, open to the weather and free at the door. The site is a low headland between the town edge and the Atlantic — flat, exposed, and crossed by sea light.",
        "Our response lifts two glass drums beneath a pair of ivory concrete wings. Between them, a glazed hall opens through a deep concrete threshold to a shallow mirror court, so the northern sky arrives twice: once overhead, once underfoot.",
      ],
    },
    reading: {
      heading: { before: "How the hall ", accent: "works", after: "." },
      intro:
        "Four elements carry the idea — two wings, two drums, one threshold and the court between them.",
      imageKey: "northlight-reading",
      imageAlt:
        "Northlight Hall from the south-west at dusk — a broad ivory concrete wing sweeps over a glazed drum, meeting the central concrete threshold beside the mirror court.",
      caption: "Northlight Hall — south-west view at dusk, looking toward the mirror court.",
      annotations: [
        {
          id: "wing",
          number: "01",
          label: "Ivory wing",
          title: "Ivory wing",
          body: "The concrete wing reaches thirty-four metres beyond its support, holding shade over the glass drum while lifting the roofline toward the northern sky.",
          x: 22,
          y: 38,
          side: "left",
        },
        {
          id: "threshold",
          number: "02",
          label: "Threshold",
          title: "The threshold",
          body: "Arrival is drawn through a deep concrete portal, compressing the view before the glazed hall opens toward the court.",
          x: 45,
          y: 46,
          side: "left",
        },
        {
          id: "drum",
          number: "03",
          label: "Glass drum",
          title: "Glass drum",
          body: "A two-storey glass drum gathers the main gallery in the round. Bronze mullions tighten to 1.2 metres, keeping the view horizontal and calm.",
          x: 64,
          y: 55,
          side: "right",
        },
        {
          id: "court",
          number: "04",
          label: "Mirror court",
          title: "Mirror court",
          body: "A shallow still court doubles the northern sky and returns a second image of the hall to the approach.",
          x: 50,
          y: 82,
          side: "right",
        },
      ],
    },
    book: {
      heading: { before: "The hall, ", accent: "drawn", after: "." },
      intro:
        "Original drawings made for this book: how the plan gathers two wings, two drums and a court for the sky.",
      moves: {
        title: "Four moves",
        intro:
          "The whole building follows from four decisions — each one drawn here as a single diagram.",
        items: [
          {
            index: "01",
            title: "Two wings",
            body: "Two ivory concrete wings spring from a single central spine and reach outward over each drum, carrying the roof as one continuous arc.",
          },
          {
            index: "02",
            title: "Two drums",
            body: "A gallery drum to the west and a reading drum to the east hold the rooms in the round, their glass screens tuned to the low coastal light.",
          },
          {
            index: "03",
            title: "A hall between",
            body: "The space between the drums becomes a full-height glazed hall, opening through a deep concrete threshold toward the weather and the court.",
          },
          {
            index: "04",
            title: "A court for the sky",
            body: "A shallow mirror court gathers the northern sky and lays a second hall beneath the first — light doubled, not spent.",
          },
        ],
      },
      site: {
        title: "A flat headland",
        paragraphs: [
          "The hall sits on a low headland between the town edge and the Atlantic, its long axis turned east–west so the glass drums face the sea light and the mirror court opens north.",
          "Arrival is on foot from the coastal path. A service lane and cycle store sit low behind the dunes, leaving the northern approach to the building and the sky.",
        ],
        caption: "Figure 01 — Site plan",
        alt: "Site plan of Northlight Hall on a coastal headland: the footprint is set back behind dune grass, with the mirror court opening north to the Atlantic and the approach walk arriving from the town edge to the south.",
      },
      drawings: {
        title: "Plans, section and elevation",
        intro:
          "The measured building: two round drums flanking a tall central hall, held under two sweeping concrete wings.",
        plan: {
          caption: "Figure 02 — Ground floor plan",
          alt: "Ground floor plan at 1:500: two circular glass drums — gallery to the west, reading room to the east — flank a central hall and threshold opening north to the mirror court.",
        },
        section: {
          caption: "Figure 03 — Long section A–A",
          alt: "East–west long section at 1:500 through both glass drums and the central hall, showing the two upper floors, the sweeping concrete wings and the highest roof point at 19.8 metres.",
        },
        elevation: {
          caption: "Figure 04 — North elevation",
          alt: "North elevation at 1:500: two ivory concrete wings sweep outward over the glazed drums above a low mirror pool, with the central concrete threshold and glazed hall between them.",
        },
      },
      assembly: {
        title: "Built in four layers",
        body: "The building is assembled from four clear systems: concrete shells cast in place, two glazed drums, a concrete threshold and the lined mirror court.",
        caption: "Figure 05 — Exploded axonometric",
        alt: "Exploded axonometric showing four layers of Northlight Hall from top to bottom: two ivory concrete wings, two cylindrical glass drums, the central hall and threshold, and the mirrored court basin.",
        layers: [
          {
            index: "01",
            name: "Ivory wings",
            note: "Board-formed concrete shells, cast in place over temporary steel arches.",
          },
          {
            index: "02",
            name: "Glass drums",
            note: "Two cylindrical glazed volumes on a shared honed-stone plinth.",
          },
          {
            index: "03",
            name: "Hall & threshold",
            note: "Full-height glazing between a deep concrete portal and the drums.",
          },
          {
            index: "04",
            name: "Mirror court",
            note: "Honed stone basin; 40 mm of still water over a dark lining.",
          },
        ],
      },
    },
    warmHour: {
      caption: "Blue hour inside the hall — concrete, oak and glass hold the last of the day.",
      plates: [
        {
          mediaKey: "northlight-warm-a",
          alt: "Warm-hour interior of the west gallery drum at Northlight Hall — a curved ivory concrete ceiling with a slot of blue evening sky above a pale stone floor and oak bench, beside a tall bronze-framed glass wall looking onto the terrace and a concrete wing at blue hour.",
        },
        {
          mediaKey: "northlight-warm-b",
          alt: "Warm-hour interior of the glazed reading hall at Northlight Hall — a sweeping ivory concrete arch over pale oak reading tables and bookshelves, with a tall bronze-framed glass wall looking out to the terrace and water at blue hour.",
        },
      ],
    },
    materials: {
      heading: { before: "A palette of ", accent: "ivory & bronze", after: "." },
      intro:
        "Five finishes carry the building, chosen to weather quietly at the coast.",
      items: [
        {
          index: "01",
          name: "Ivory board-formed concrete",
          use: "Wings, threshold, court walls",
          swatch: "linear-gradient(135deg, #e5dfd2 0%, #cbc2b0 100%)",
        },
        {
          index: "02",
          name: "Low-iron glass",
          use: "The two glass drums",
          swatch: "linear-gradient(135deg, #bfd0d5 0%, #8fa7b0 100%)",
        },
        {
          index: "03",
          name: "Bronze anodised mullions",
          use: "Drum screens and doors",
          swatch: "linear-gradient(135deg, #a37c4d 0%, #6f4f2a 100%)",
        },
        {
          index: "04",
          name: "Honed coastal stone",
          use: "Floors and court edge",
          swatch: "linear-gradient(135deg, #bfbeb6 0%, #92938d 100%)",
        },
        {
          index: "05",
          name: "Pale oak",
          use: "Reading room joinery and benches",
          swatch: "linear-gradient(135deg, #ddc7a4 0%, #b89a72 100%)",
        },
      ],
      detail: {
        title: "Wing edge",
        body: "The wing edge is a single cast edge: a 380 mm ivory concrete shell with an upturned drip, a recessed bronze glazing bead and a shadow gap that keeps the glass looking weightless beneath it.",
        caption: "Figure 06 — Wing edge, typical section",
        alt: "Typical section detail through the wing edge at 1:20: a 380 mm board-formed ivory concrete shell with an upturned drip above a recessed bronze glazing bead, shadow gap and low-iron glass.",
      },
    },
    record: {
      heading: { before: "The ", accent: "record", after: "." },
      facts: [
        { label: "Program", value: "Civic & cultural" },
        { label: "Location", value: "Atlantic coast" },
        { label: "Year", value: "2027" },
        { label: "Status", value: "In development" },
        { label: "Client", value: "Civic trust" },
        { label: "Site", value: "4.6 ha" },
        { label: "Floor area", value: "4,100 m²" },
      ],
      credits: [
        {
          role: "Architecture, interiors and landscape",
          name: "Eavewood Studio",
        },
        { role: "Structure and services", name: "Halden & Roe" },
        { role: "Drawings and visualisation", name: "Eavewood Studio" },
      ],
      closing: "A civic room that keeps its light — and gives it back.",
    },
  },
  "solstice-hall": {
    slug: "solstice-hall",
    tier: "compact",
    cover: {
      kicker: "Civic & cultural",
      thesis:
        "A concert hall in development: a single sweeping bronze crown lifts on four sculpted ivory supports above a glowing glass foyer on the estuary.",
    },
    sketches: {
      heading: { before: "Before the crown, ", accent: "a line", after: "." },
      intro:
        "An early study for Solstice Hall. The single bronze crown, the four sculpted supports and the reflecting pool were already in place on the first sheet.",
      items: [
        {
          index: "01",
          title: "The crown at the water",
          medium: "Graphite and charcoal on paper",
          imageKey: "solstice-sketch-01",
          alt: "Graphite and charcoal perspective study of Solstice Hall from the reflecting pool — a single sweeping bronze crown lifts on four sculpted flared supports above a glowing glass foyer, with the still pool reflecting the crown and supports in the foreground and a flat estuary horizon behind.",
        },
      ],
    },
    spread: {
      heading: { before: "A crown held on ", accent: "four points", after: "." },
      intro: [
        "Solstice Hall sits at the edge of the estuary, where the town meets the water and the evening sky opens wide. The brief asked for a concert hall that could hold a full orchestra and still feel like a public room.",
        "The answer is a single bronze crown lifted on four sculpted ivory supports. Beneath it, a glazed foyer and hall glow at dusk; in front, a shallow reflecting pool carries the sky and the crown into the approach.",
      ],
      drawings: [
        {
          id: "section",
          caption: "Figure 01 — Long section A–A",
          alt: "Long section at 1:500 through Solstice Hall: a single sweeping bronze crown spans 68 metres over four sculpted ivory supports, sheltering a glazed foyer on either side of the raked concert hall and stage, with the reflecting pool at the left edge and the crown at +26.00 metres above the foyer floor.",
        },
        {
          id: "plan",
          caption: "Figure 02 — Ground floor plan",
          alt: "Ground floor plan at 1:500: the glazed foyer wraps the raked concert hall and stage between four sculpted ivory supports beneath the projected crown, with the reflecting pool and estuary edge to the west and the approach arriving from the south; the A–A section cut runs east–west through the hall.",
        },
      ],
      facts: [
        { label: "Program", value: "Civic & cultural" },
        { label: "Location", value: "Estuary" },
        { label: "Year", value: "2028" },
        { label: "Status", value: "In development" },
        { label: "Client", value: "Estuary arts trust" },
        { label: "Seats", value: "1,600" },
        { label: "Floor area", value: "5,400 m²" },
      ],
      credits: [
        {
          role: "Architecture, interiors and landscape",
          name: "Eavewood Studio",
        },
        {
          role: "Structure, services and acoustics",
          name: "Halden & Roe",
        },
        { role: "Drawings and visualisation", name: "Eavewood Studio" },
      ],
      closing: "One crown, four supports, and a foyer open to the estuary.",
    },
    warmHour: {
      caption:
        "Blue hour under the crown — bronze, ivory and glass hold the last of the estuary light.",
      plates: [
        {
          mediaKey: "solstice-warm-a",
          alt: "Warm-hour interior of Solstice Hall's glazed foyer at blue hour — four sculpted ivory supports flare up to a sweeping bronze crown soffit above a warm honed stone floor; through the glass wall on the left the raked oak seating of the concert hall is visible, while full-height glazing on the right looks onto the deep blue estuary.",
        },
        {
          mediaKey: "solstice-warm-b",
          alt: "Closer warm-hour view inside Solstice Hall — the curved bronze crown soffit sweeps overhead between flared sculpted ivory supports, with a tall glass wall on the left opening to the blue-hour estuary, glazed doors on the right revealing the raked concert hall seating, and a pale oak bench and desk in the foreground.",
        },
      ],
    },
  },
};
