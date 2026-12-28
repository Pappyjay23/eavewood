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
  "cove-house": {
    slug: "cove-house",
    tier: "compact",
    cover: {
      kicker: "Residential",
      thesis:
        "A cliff-edge residence of board-formed concrete and bronze: one deep cantilevered roof plane holds a two-storey glass living hall and lit infinity pool above the dark cove.",
    },
    sketches: {
      heading: { before: "Before the plane, ", accent: "a line", after: "." },
      intro:
        "An early study for Cove House. The deep cantilevered roof plane, the two-storey glass hall, the faceted prow and the pool slab over the cove were already in place on the first sheet.",
      items: [
        {
          index: "01",
          title: "One plane over the cove",
          medium: "Graphite and charcoal on paper",
          imageKey: "cove-sketch-01",
          alt: "Graphite and charcoal perspective study of Cove House from the cliff side — the dark basalt cliff rises at the left, a deep cantilevered concrete roof plane projects across a two-storey glass living hall with slender mullions and a faceted glass prow at the right end, above a stone terrace and infinity pool slab cantilevered over the dark cove, with calm sea and horizon beyond.",
        },
      ],
    },
    spread: {
      heading: { before: "One plane over the ", accent: "cove", after: "." },
      intro: [
        "Cove House sits on a basalt ledge at the mouth of a narrow cove, where the cliff drops straight into dark water and the evening sky opens to the horizon. The brief asked for a family house that could hold guests, weather and the view in one calm room.",
        "The answer is one deep cantilevered concrete plane, cast with the grain of its timber formwork and carried on a slender line of columns. Beneath it, a two-storey glass living hall glows warm; in front, a lit infinity pool runs the length of the terrace and holds the sea at its edge.",
      ],
      drawings: [
        {
          id: "section",
          caption: "Figure 01 — Long section A–A",
          alt: "Long section at 1:200 through Cove House: a deep board-formed concrete roof plane cantilevers from the basalt cliff on the left across a two-storey glazed living hall with an upper gallery and faceted glass prow, over a stone terrace and lit infinity pool slab that projects out above the dark cove.",
        },
        {
          id: "plan",
          caption: "Figure 02 — Ground floor plan",
          alt: "Ground floor plan at 1:200: the basalt cliff edge lies to the west, the two-storey living hall sits beneath the projected roof plane with a stair, kitchen, dining table and lounge, a faceted glass prow points east into the cove, and a stone terrace with an infinity pool runs along the seaward south edge above the water.",
        },
      ],
      facts: [
        { label: "Program", value: "Residential" },
        { label: "Location", value: "Coast" },
        { label: "Year", value: "2025" },
        { label: "Status", value: "Completed 2025" },
        { label: "Client", value: "Private client" },
        { label: "Site", value: "0.4 ha" },
        { label: "Floor area", value: "620 m²" },
      ],
      credits: [
        {
          role: "Architecture, interiors and landscape",
          name: "Eavewood Studio",
        },
        { role: "Structure and services", name: "Halden & Roe" },
        { role: "Drawings and visualisation", name: "Eavewood Studio" },
      ],
      closing: "One plane held over the cove — a single room for the weather and the view.",
    },
    warmHour: {
      caption:
        "Blue hour at the cove — warm glass and lit water hold the last of the day.",
      plates: [
        {
          mediaKey: "cove-warm-a",
          alt: "Warm-hour interior of Cove House’s double-height living hall at blue hour — a board-formed concrete wall with an upper gallery balustrade and a timber-lined ceiling glows with concealed light above a pale linen sofa, oak coffee table and rug, with an oak dining table behind; floor-to-ceiling bronze-framed glazing on the right looks onto the stone terrace, the lit infinity pool and the dark cove at dusk.",
        },
        {
          mediaKey: "cove-warm-b",
          alt: "Warm-hour exterior of Cove House from the stone terrace at blue hour — the lit infinity pool glows turquoise with a warm LED edge beside the two-storey glass living hall, its bronze mullions and warm interior visible beneath the deep cantilevered board-formed concrete roof plane, with the faceted glass prow projecting over the dark cove, the basalt cliff at the left and the sea horizon beyond.",
        },
      ],
    },
  },
  "windward-tower": {
    slug: "windward-tower",
    tier: "compact",
    cover: {
      kicker: "Commercial",
      thesis:
        "A 240-metre twisting tower in development: champagne-bronze ribbons and blue glass rise together, turning with the bay wind.",
    },
    sketches: {
      heading: { before: "Before the twist, ", accent: "a line", after: "." },
      intro:
        "An early study for Windward Tower. The twisting glass shaft, the two champagne-bronze ribbons and the slender spire were already turning on the first sheet.",
      items: [
        {
          index: "01",
          title: "Two ribbons turning",
          medium: "Graphite and charcoal on paper",
          imageKey: "windward-sketch-01",
          alt: "Graphite and charcoal low-angle perspective study of Windward Tower — the tall twisting tower rises from the lower centre and tapers toward a slender spire, its rounded glass shaft wrapped by two sweeping champagne-bronze ribbons spiralling up the façade, with light construction and vanishing guides around it on warm sketch paper.",
        },
      ],
    },
    spread: {
      heading: { before: "A tower that turns with the ", accent: "wind", after: "." },
      intro: [
        "Windward Tower stands at the mouth of the bay, where the harbour wind arrives off the water and the evening light runs gold across the lower floors. The brief asked for a slender commercial tower — offices above a public ground floor — that could answer the weather rather than hide from it.",
        "The tower turns as it rises. Two champagne-bronze ribbons spiral up the blue glass shaft, wrapping the stack of floor plates, shading the west façade from the low sun and bringing the wind down to the podium. Each turn is a storey both open and sheltered — a balcony edge, a shading fin, a corner that leans into the breeze.",
      ],
      drawings: [
        {
          id: "section",
          caption: "Figure 01 — Long section A–A",
          alt: "Long section at 1:500 through Windward Tower: a 240-metre twisting glass shaft rises from a podium entrance on the bay plaza, its rotating floor plates turning between two champagne-bronze ribbons that spiral up the façade to a slender crown and spire, with dashed rays for the low western sun and arrows for the bay wind.",
        },
        {
          id: "plan",
          caption: "Figure 02 — Ground floor plan",
          alt: "Ground floor plan at 1:500: the rounded twisting tower footprint sits on a paved bay plaza, its glass lobby wrapped by two bronze ribbon bands around a central lift core, with the main entry canopy to the south, a bay entry to the east, the bay promenade and bay water beyond, and the A–A section cut east–west.",
        },
      ],
      facts: [
        { label: "Program", value: "Commercial" },
        { label: "Location", value: "Bay" },
        { label: "Year", value: "2027" },
        { label: "Status", value: "In development" },
        { label: "Client", value: "Bayfront partnership" },
        { label: "Height", value: "240 m" },
        { label: "Floor area", value: "94,000 m²" },
      ],
      credits: [
        {
          role: "Architecture, interiors and landscape",
          name: "Eavewood Studio",
        },
        {
          role: "Structure, façade and wind engineering",
          name: "Halden & Roe",
        },
        { role: "Drawings and visualisation", name: "Eavewood Studio" },
      ],
      closing:
        "Two bronze ribbons, one turning shaft of glass — a tower that leans into the bay wind.",
    },
    warmHour: {
      caption:
        "Pale dusk over the bay — bronze ribbons and blue glass hold the last of the light.",
      plates: [
        {
          mediaKey: "windward-warm-a",
          alt: "Warm-hour interior of Windward Tower’s sky lobby at dusk — a sweeping fluted champagne-bronze ribbon curves across the ceiling and down the left with warm concealed light, above a pale oak bench, low stone tables and a curved stone reception desk; floor-to-ceiling bronze-framed glass on the right looks out over the bay at dusk with a low golden horizon and distant shore lights.",
        },
        {
          mediaKey: "windward-warm-b",
          alt: "Warm-hour exterior of Windward Tower’s sky terrace at blue hour — a deep fluted bronze ribbon arches overhead with a warm LED edge above a still curved reflecting pool, beside the glowing rounded glass curtain wall with pale lounge seating inside; a low oak bench and a tall ceramic planter with an olive tree stand on the stone deck, with the bay and a low warm horizon beyond.",
        },
      ],
    },
  },
  "tidecliff-house": {
    slug: "tidecliff-house",
    tier: "compact",
    cover: {
      kicker: "Residential",
      thesis:
        "A cliffside residence of five stacked cantilevered terraces in ivory concrete and bronze glass, stepping down a basalt cliff to a lit waterfall and the dark sea.",
    },
    sketches: {
      heading: { before: "Before the terraces, ", accent: "a line", after: "." },
      intro:
        "An early study for Tidecliff House. The five cantilevered concrete terraces, the glowing glass pavilions and the thin waterfall down the basalt cliff were already in place on the first sheet.",
      items: [
        {
          index: "01",
          title: "Five terraces down the cliff",
          medium: "Graphite and charcoal on paper",
          imageKey: "tidecliff-sketch-01",
          alt: "Graphite and charcoal perspective study of Tidecliff House from the sea — five stacked cantilevered concrete terraces with bronze-framed glass pavilions step down a dark basalt cliff on slender columns, the glass-fronted plunge pool projecting from the middle terrace with a thin waterfall falling down the rock into the sea below, and a low dusk horizon at the right.",
        },
      ],
    },
    spread: {
      heading: { before: "Five terraces stepping down to the ", accent: "sea", after: "." },
      intro: [
        "Tidecliff House is set into a basalt headland on the wild coast, where the cliff falls sheer to the sea and the evening light strikes low across the water. The brief asked for a family house that could follow the rock down to the tide without ever turning its back on the horizon.",
        "Five stacked terraces step down the cliff. Each is a single board-formed concrete slab cantilevered seaward over bronze-framed glazing, held by a slender line of columns, so every floor is a room and a terrace at once. Halfway down, a glass-edged plunge pool projects from the rock and spills a thin waterfall to the cove below; at the base, a last terrace rests just above the water.",
      ],
      drawings: [
        {
          id: "section",
          caption: "Figure 01 — Long section A–A",
          alt: "Long section at 1:200 through Tidecliff House: five board-formed concrete terraces and bronze-framed glass pavilions step down a basalt cliff toward the sea, supported on slender columns, with a glass-fronted plunge pool on the middle terrace spilling a thin waterfall down the rock to the dark water below.",
        },
        {
          id: "plan",
          caption: "Figure 02 — Ground floor plan",
          alt: "Ground floor plan at 1:200: the cantilevered concrete slab holds a glazed living pavilion with lounge, dining and stair on the cliff side and a broad terrace toward the sea, with a glass-fronted plunge pool projecting from the seaward edge, the basalt cliff to the west and the sea wrapping the east and south.",
        },
      ],
      facts: [
        { label: "Program", value: "Residential" },
        { label: "Location", value: "Basalt coast" },
        { label: "Year", value: "2023" },
        { label: "Status", value: "Completed 2023" },
        { label: "Client", value: "Private client" },
        { label: "Site", value: "0.6 ha" },
        { label: "Floor area", value: "780 m²" },
      ],
      credits: [
        {
          role: "Architecture, interiors and landscape",
          name: "Eavewood Studio",
        },
        { role: "Structure, services and façade", name: "Halden & Roe" },
        { role: "Drawings and visualisation", name: "Eavewood Studio" },
      ],
      closing:
        "Five terraces stepping down the cliff, with one thin waterfall and the sea at the foot.",
    },
    warmHour: {
      caption:
        "Dusk on the terraces — warm concrete and lit water hold the last light above the sea.",
      plates: [
        {
          mediaKey: "tidecliff-warm-a",
          alt: "Warm-hour interior of Tidecliff House’s living pavilion at dusk — a board-formed concrete wall with a linear fireplace and long pale oak bench sits beneath a timber-lined ceiling with concealed light, while floor-to-ceiling bronze-framed glazing opens onto the concrete terrace with glass balustrade, a glowing turquoise plunge pool at the right and the dusk sea fading from gold to deep blue.",
        },
        {
          mediaKey: "tidecliff-warm-b",
          alt: "Warm-hour exterior of Tidecliff House’s plunge pool terrace at blue hour — the cantilevered glass-fronted pool glows turquoise and spills a thin waterfall down the basalt cliff into the sea, with stacked glass pavilions glowing warm beneath deep concrete overhangs above, terracotta planters and a low oak bench on the stone deck, and the calm sea stretching to a low golden horizon.",
        },
      ],
    },
  },
  "ashgrove-retreat": {
    slug: "ashgrove-retreat",
    tier: "flagship",
    cover: {
      kicker: "Hospitality",
      thesis:
        "A garden retreat of board-formed concrete and oak: one skylit living hall opens through a deep oak veranda onto a travertine terrace and olive garden.",
    },
    sketches: {
      heading: { before: "Before the wall, ", accent: "a line", after: "." },
      intro:
        "Two early studies for Ashgrove Retreat. The folded concrete wall, the continuous slot skylight and the oak veranda were already in place on the first sheets.",
      items: [
        {
          index: "01",
          title: "The hall in the garden",
          medium: "Graphite and charcoal on paper",
          imageKey: "ashgrove-sketch-01",
          alt: "Graphite and charcoal perspective study of Ashgrove Retreat from the garden path — a tall board-formed concrete hall wall with a curved end sweeps over a deep oak-slatted veranda and pivot door, with a travertine terrace, low oak table and chairs, gravel court and stepping stones in the foreground and an olive tree at the left.",
        },
        {
          index: "02",
          title: "One room under the slot",
          medium: "Graphite and charcoal on paper",
          imageKey: "ashgrove-sketch-02",
          alt: "Loose graphite and charcoal three-quarter study of Ashgrove Retreat from above the garden — a board-formed concrete wall sweeps in from the left and folds up into the tall hall wall under a curved roof with a continuous clerestory slot, beside the oak-slatted veranda and terrace, with the low guest wing and an olive tree beyond.",
        },
      ],
    },
    note: {
      heading: { before: "A room in the ", accent: "garden", after: "." },
      paragraphs: [
        "Ashgrove began with a plain brief: a retreat for six guests at the edge of an old olive garden, where the day’s light could be held in one room. The site slopes gently toward a gravel court, the garden already mature around it.",
        "A single board-formed concrete wall sweeps in from the garden and folds upward into the tall wall of the living hall, lifting at the ridge into one continuous slot skylight. A deep oak-slatted veranda shades the terrace and guest wing, holding the hall between garden and room.",
      ],
    },
    reading: {
      heading: { before: "How the hall ", accent: "holds the day", after: "." },
      intro:
        "Four elements carry the idea — the slot skylight, the board-formed wall, the oak screen and the living hall beneath them.",
      imageKey: "ashgrove-reading",
      imageAlt:
        "Ashgrove Retreat’s double-height living hall at golden hour — a blade of sunlight from the slot skylight drops down the board-formed concrete wall behind a curved bouclé sofa and travertine table, beside a wall of vertical honey-oak slats.",
      caption:
        "Ashgrove Retreat — the skylit living hall, looking toward the oak screen and garden threshold.",
      annotations: [
        {
          id: "slot",
          number: "01",
          label: "Slot skylight",
          title: "Slot skylight",
          body: "A continuous slot along the ridge drops one clear blade of daylight down the board-formed wall, moving across the room with the sun.",
          x: 58,
          y: 9,
          side: "right",
        },
        {
          id: "concrete",
          number: "02",
          label: "Board-formed concrete",
          title: "Board-formed concrete",
          body: "The tall concrete wall carries the timber grain and tie holes of its formwork, rising from the garden wall to the roof in one cast.",
          x: 42,
          y: 34,
          side: "left",
        },
        {
          id: "oak",
          number: "03",
          label: "Oak slat screen",
          title: "Oak slat screen",
          body: "Vertical honey-oak slats line the wall beside the seating, catching the sunlight and softening the scale of the double-height room.",
          x: 9,
          y: 48,
          side: "right",
        },
        {
          id: "hall",
          number: "04",
          label: "Living hall",
          title: "The living hall",
          body: "A curved linen sofa and travertine table sit under the sun shaft, a quiet room for six guests to gather before dinner.",
          x: 58,
          y: 70,
          side: "left",
        },
      ],
    },
    book: {
      heading: { before: "The retreat, ", accent: "drawn", after: "." },
      intro:
        "Original drawings made for this book: how a concrete wall folds into a hall, lifts into a slot of sky and opens through an oak veranda to the garden.",
      moves: {
        title: "Four moves",
        intro:
          "The whole retreat follows from four decisions — each one drawn here as a single diagram.",
        items: [
          {
            index: "01",
            title: "A wall that folds",
            body: "A board-formed concrete garden wall sweeps in from the court and folds upward into the tall wall of the living hall, one continuous cast.",
          },
          {
            index: "02",
            title: "A slot for the day",
            body: "At the ridge the roof lifts open along one continuous slot skylight, dropping a blade of daylight down the concrete wall.",
          },
          {
            index: "03",
            title: "A veranda of oak",
            body: "A deep oak-slatted veranda shades the travertine terrace, its pivot door drawing guests from garden to hall.",
          },
          {
            index: "04",
            title: "A room in the garden",
            body: "The hall opens through the veranda to the olive court, while a low oak-roofed guest wing settles behind the garden wall.",
          },
        ],
      },
      site: {
        title: "An olive garden",
        paragraphs: [
          "Ashgrove sits at the edge of a mature olive garden, its hall and guest wing set behind a sweeping concrete garden wall. Arrival is on foot over a gravel court and travertine stepping stones, with the garden held low around the buildings.",
          "The hall turns its tall glazed side to the garden, while the veranda and terrace step down toward the olive tree and planting; the low guest wing rests to the west behind the wall.",
        ],
        caption: "Figure 01 — Site plan",
        alt: "Site plan of Ashgrove Retreat in an olive garden: the living hall and veranda open south to a travertine terrace and gravel court, with the low guest wing to the west behind the sweeping concrete garden wall, olive trees around the garden and the approach arriving from the south.",
      },
      drawings: {
        title: "Plans, section and elevation",
        intro:
          "The measured retreat: one tall living hall and veranda, with the low guest wing tucked behind the garden wall.",
        plan: {
          caption: "Figure 02 — Ground floor plan",
          alt: "Ground floor plan at 1:200: a 14 by 8 metre living hall under the projected skylight slot, opening through a glazed wall and pivot door to a 3 metre deep oak veranda and travertine terrace, with the low guest wing to the west and the gravel court and olive garden to the south.",
        },
        section: {
          caption: "Figure 03 — Long section A–A",
          alt: "Long section at 1:200 through the living hall, slot skylight, veranda and terrace: board-formed concrete wall and roof lift at +8.50 metres with a continuous slot skylight above the hall, oak slat screen inside, 3 metre veranda, terrace and low guest wing at the left.",
        },
        elevation: {
          caption: "Figure 04 — Garden elevation",
          alt: "Garden elevation at 1:200: the board-formed concrete wall sweeps up into the tall hall roof with its continuous clerestory slot above glazing and the oak-slatted veranda with pivot door, the low guest wing to the left and an olive tree to the right.",
        },
      },
      assembly: {
        title: "Built in four layers",
        body: "The retreat is assembled from four clear systems: a board-formed concrete shell, a slot skylight, an oak veranda and joinery, and the glazed hall, guest wing and terrace.",
        caption: "Figure 05 — Exploded axonometric",
        alt: "Exploded axonometric showing four layers of Ashgrove Retreat from top to bottom: the folded board-formed concrete wall and roof, the continuous slot skylight, the oak-slatted veranda with pivot door, and the glazed living hall with low guest wing and travertine terrace.",
        layers: [
          {
            index: "01",
            name: "Concrete shell",
            note: "Board-formed garden wall folding into the tall hall wall and roof.",
          },
          {
            index: "02",
            name: "Slot skylight",
            note: "Continuous glazed slot along the ridge, set between concrete roof edges.",
          },
          {
            index: "03",
            name: "Oak veranda",
            note: "Honey-oak slat screen, pivot door and veranda soffit.",
          },
          {
            index: "04",
            name: "Hall & guest wing",
            note: "Low-iron glazing, travertine terrace and the low oak-roofed guest wing.",
          },
        ],
      },
    },
    materials: {
      heading: { before: "A palette of ", accent: "concrete & oak", after: "." },
      intro:
        "Five finishes carry the retreat, chosen to weather quietly in the garden.",
      items: [
        {
          index: "01",
          name: "Board-formed concrete",
          use: "Garden wall, hall wall and roof",
          swatch: "linear-gradient(135deg, #cfc8bb 0%, #a39b8c 100%)",
        },
        {
          index: "02",
          name: "Honey oak",
          use: "Veranda slats, pivot door and joinery",
          swatch: "linear-gradient(135deg, #cf9a5f 0%, #9c6a3c 100%)",
        },
        {
          index: "03",
          name: "Travertine",
          use: "Terrace and hall floor",
          swatch: "linear-gradient(135deg, #dccbb1 0%, #b9a586 100%)",
        },
        {
          index: "04",
          name: "Low-iron glass",
          use: "Hall and guest wing glazing",
          swatch: "linear-gradient(135deg, #c2d1cc 0%, #8fa6a0 100%)",
        },
        {
          index: "05",
          name: "Bronze anodised hardware",
          use: "Door pulls and glazing beads",
          swatch: "linear-gradient(135deg, #a37c4d 0%, #6f4f2a 100%)",
        },
      ],
      detail: {
        title: "Clerestory slot",
        body: "The roof edge lifts into one continuous slot skylight: a 300 mm board-formed concrete upstand, a recessed bronze glazing bead and a 30 mm shadow gap that keeps the sky reading as a clean blade above the hall.",
        caption: "Figure 06 — Clerestory slot, typical section",
        alt: "Typical section detail at 1:20 through the clerestory slot at Ashgrove Retreat: a board-formed concrete roof slab with a 300 mm upstand, a recessed bronze-anodised glazing bead, low-iron glass slot, 30 mm shadow gap and oak soffit below.",
      },
    },
    record: {
      heading: { before: "The ", accent: "record", after: "." },
      facts: [
        { label: "Program", value: "Hospitality" },
        { label: "Location", value: "Garden" },
        { label: "Year", value: "2024" },
        { label: "Status", value: "Completed 2024" },
        { label: "Client", value: "Ashgrove family trust" },
        { label: "Site", value: "1.6 ha" },
        { label: "Floor area", value: "640 m²" },
      ],
      credits: [
        {
          role: "Architecture, interiors and landscape",
          name: "Eavewood Studio",
        },
        { role: "Structure and services", name: "Halden & Roe" },
        { role: "Drawings and visualisation", name: "Eavewood Studio" },
      ],
      closing: "A room in the garden that keeps the day’s light.",
    },
    warmHour: {
      caption:
        "Golden hour into dusk — concrete, oak and glass hold the garden’s last light.",
      plates: [
        {
          mediaKey: "ashgrove-warm-a",
          alt: "Warm-hour interior of Ashgrove Retreat’s skylit living hall at golden hour — board-formed concrete walls rise to a continuous slot skylight with a blade of sunlight falling across the back wall, a wall of vertical honey-oak slats glows at the left, a curved bouclé sofa and travertine table sit on a pale travertine floor, and oak-framed doors on the right open through the veranda to the olive garden.",
        },
        {
          mediaKey: "ashgrove-warm-b",
          alt: "Warm-hour interior of Ashgrove Retreat’s living hall at blue hour — honey-oak slat walls and a concrete wall frame tall open oak pivot doors onto the slatted veranda, gravel court and olive tree in deep dusk, while warm interior light falls across the pale floor, curved bouclé sofa and travertine table in the foreground.",
        },
      ],
    },
  },
  "highwater-tower": {
    slug: "highwater-tower",
    tier: "flagship",
    cover: {
      kicker: "Commercial & hospitality",
      thesis:
        "A 320-metre harbour tower in development: fluted ivory-and-bronze wings flare around a luminous sky garden and gather into a lantern crown above the water.",
    },
    sketches: {
      heading: { before: "Before the tower, ", accent: "a line", after: "." },
      intro:
        "Two early studies for Highwater Tower. The two fluted wings, the elliptical sky garden and the open lantern crown were already in place on the first sheets.",
      items: [
        {
          index: "01",
          title: "Two wings and a lantern",
          medium: "Graphite and charcoal on paper",
          imageKey: "highwater-sketch-01",
          alt: "Graphite and charcoal perspective study of Highwater Tower from across the reflecting pool — the tall slender tower rises dead centre, two tapered fluted wings with fine vertical fins pinch around an elliptical sky garden with a round oculus and planted terraces, flaring again into the open diagrid lantern crown above twin base canopies and a lit arrival hall, with a low harbour skyline and pool reflections in the foreground.",
        },
        {
          index: "02",
          title: "The garden in the tower",
          medium: "Graphite and charcoal on paper",
          imageKey: "highwater-sketch-02",
          alt: "Loose graphite and charcoal three-quarter study of Highwater Tower from an elevated viewpoint — the fluted wings pinch inward around the tall elliptical sky garden, where layered planted terraces, trees and a round oculus open to the sky, before flaring into the open diagrid lantern crown; twin base canopies flank the arrival hall and the corner of the reflecting pool sits in the foreground, with searching construction lines across the sheet.",
        },
      ],
    },
    note: {
      heading: {
        before: "A tower that keeps a room for the ",
        accent: "sky",
        after: ".",
      },
      paragraphs: [
        "Highwater Tower began with a plain brief: a working building at the harbour’s edge, with offices, a hotel and a public room open to the weather. The site is a broad quay where ferries land and the evening light comes straight off the water.",
        "Our response lifts two fluted ivory-and-bronze wings from a shared plinth and pinches them around an elliptical sky garden forty floors up, before letting them flare again into an open lantern crown. The void is not lost floor area: it is a garden and winter room held in the tower’s heart, open to the sky and the harbour.",
      ],
    },
    reading: {
      heading: { before: "How the tower ", accent: "holds the sky", after: "." },
      intro:
        "Four elements carry the idea — the fluted wings, the sky-garden void, the lantern crown and the harbour plinth beneath them.",
      imageKey: "highwater-reading",
      imageAlt:
        "Highwater Tower at nightfall from the harbour quay, seen in three-quarter view — two fluted ivory concrete wings with bronze fins flare around a glowing elliptical sky garden of planted terraces and a round oculus, rising to an open diagrid lantern crown above twin base canopies, a lit arrival hall and a reflecting pool.",
      caption:
        "Highwater Tower — the harbour quay in three-quarter view at nightfall, looking up to the sky garden and lantern crown.",
      annotations: [
        {
          id: "crown",
          number: "01",
          label: "Lantern crown",
          title: "Lantern crown",
          body: "Above the garden the wings flare again into an open lattice crown, gathering the top floors and lighting the harbour after dusk.",
          x: 48,
          y: 11,
          side: "left",
        },
        {
          id: "garden",
          number: "02",
          label: "Sky garden",
          title: "The sky garden",
          body: "Forty floors up, the wings pinch around an elliptical void. Planted terraces, a winter room and a round oculus open the tower to the sky.",
          x: 46,
          y: 39,
          side: "right",
        },
        {
          id: "wing",
          number: "03",
          label: "Fluted ivory wing",
          title: "Fluted ivory wing",
          body: "Two tapered wings of fluted ivory concrete and bronze fins rise from the quay, carrying the tower’s structure in one continuous grain.",
          x: 37,
          y: 63,
          side: "left",
        },
        {
          id: "plinth",
          number: "04",
          label: "Arrival hall",
          title: "Arrival hall",
          body: "At the quay the wings flare outward around a lit arrival hall, drawing ferries and foot traffic in beneath a single sheltering base.",
          x: 56,
          y: 85,
          side: "right",
        },
      ],
    },
    book: {
      heading: { before: "The tower, ", accent: "drawn", after: "." },
      intro:
        "Original drawings made for this book: how two fluted wings gather a lantern crown and hold a sky garden open forty floors above the quay.",
      moves: {
        title: "Four moves",
        intro:
          "The whole tower follows from four decisions — each one drawn here as a single diagram.",
        items: [
          {
            index: "01",
            title: "Two fluted wings",
            body: "Two tapered ivory-and-bronze wings rise from the quay and lean inward, their fluted fins gathering the tower’s structure into one continuous grain.",
          },
          {
            index: "02",
            title: "A sky garden held open",
            body: "Forty floors up the wings pinch around an elliptical void, carving a public garden and winter room out of the tower’s heart.",
          },
          {
            index: "03",
            title: "A lantern crown",
            body: "Above the garden the wings flare again into an open lattice crown, gathering the top floors and lighting the harbour at night.",
          },
          {
            index: "04",
            title: "A harbour plinth",
            body: "At the quay the wings flare outward to meet the water, drawing the arrival hall, ferries and plaza beneath a single sheltering base.",
          },
        ],
      },
      site: {
        title: "A harbour quay",
        paragraphs: [
          "Highwater Tower stands on a broad quay at the harbour’s edge, its long axis turned to the water so the sky garden and crown face the open basin. Arrival is from the water by ferry and from the city on foot along the promenade.",
          "The tower rises from a low plinth set back behind a still reflecting pool, leaving the quay’s promenade and ferry landing open to the public and holding the tower’s shadow off the water.",
        ],
        caption: "Figure 01 — Site plan",
        alt: "Site plan of Highwater Tower on a harbour quay: the tower footprint stands behind a still reflecting pool, with the quay promenade and ferry landing along the harbour basin to the north, the public promenade arriving from the south, plaza trees and a service lane to the east.",
      },
      drawings: {
        title: "Plans, section and elevation",
        intro:
          "The measured tower: two tapered wings flanking a glazed central shaft, pinched around the sky garden and gathered into a lantern crown.",
        plan: {
          caption: "Figure 02 — Ground floor plan",
          alt: "Ground floor plan at 1:500: the flared tower base encloses a central lift core and arrival hall between two curved fluted wing walls, with the projected sky garden ellipse above, the quay promenade and ferry landing to the north and the split reflecting pool and promenade approach to the south.",
        },
        section: {
          caption: "Figure 03 — Long section A–A",
          alt: "Long section at 1:500 through Highwater Tower: two tapered fluted wings rise from the quay, pinch around the elliptical sky garden at +168 metres and flare into an open lantern crown at +320 metres, with the glazed central shaft, arrival hall and reflecting pool at the base.",
        },
        elevation: {
          caption: "Figure 04 — Harbour elevation",
          alt: "Harbour elevation at 1:500: two fluted ivory wings curve inward around a glowing elliptical sky garden and rise to an open lattice lantern crown, flanking the glazed central shaft above a flared arrival portal and reflecting pool.",
        },
      },
      assembly: {
        title: "Built in four layers",
        body: "The tower is assembled from four clear systems: an open lantern crown, an elliptical sky garden, two fluted wings around a glazed shaft, and the harbour plinth and reflecting pool.",
        caption: "Figure 05 — Exploded axonometric",
        alt: "Exploded axonometric showing four layers of Highwater Tower from top to bottom: the open lattice lantern crown, the elliptical sky garden with planted terraces, the two tapered fluted wings flanking the central glazed shaft, and the harbour plinth with arrival portal and reflecting pool.",
        layers: [
          {
            index: "01",
            name: "Lantern crown",
            note: "An open lattice of bronze-anodised fins and low-iron glass over the top floors.",
          },
          {
            index: "02",
            name: "Sky garden",
            note: "An elliptical public garden and winter room held between the wings at +168 m.",
          },
          {
            index: "03",
            name: "Fluted wings & shaft",
            note: "Two tapered ivory concrete wings with bronze fins flanking the glazed central shaft.",
          },
          {
            index: "04",
            name: "Harbour plinth",
            note: "A flared arrival hall, quay steps and a still reflecting pool at the water’s edge.",
          },
        ],
      },
    },
    warmHour: {
      caption:
        "Blue hour inside the tower — the sky garden and lantern room hold the harbour’s last light.",
      plates: [
        {
          mediaKey: "highwater-warm-a",
          alt: "Warm-hour interior of Highwater Tower’s sky garden at blue hour — a round oculus opens to a deep blue evening sky above a sweeping fluted ivory concrete soffit, with layered planted terraces of olive-like trees, ferns and grasses on the left, a curved pale oak bench and honed stone table on the pale granite floor, and a tall bronze-mullioned glass wall on the right looking out over the harbour and distant quay lights.",
        },
        {
          mediaKey: "highwater-warm-b",
          alt: "Warm-hour interior of Highwater Tower’s top-floor lantern room at night — a sweeping diagrid crown of bronze-anodised fins arches overhead and down the right side, framing a tall glazed opening onto the night harbour with water reflections and scattered city lights; on the left a fluted ivory concrete wall carries a long pale oak banquette with cushions beside low stone tables, a pale oak armchair and a simple ceramic vessel on the dark honed granite floor.",
        },
      ],
    },
    materials: {
      heading: { before: "A palette of ", accent: "fluted ivory & bronze", after: "." },
      intro:
        "Five finishes carry the tower, chosen to hold their calm from the quay to the crown.",
      items: [
        {
          index: "01",
          name: "Fluted ivory concrete",
          use: "Wings, crown fins and edge beams",
          swatch: "linear-gradient(135deg, #e7e1d5 0%, #c8bfad 100%)",
        },
        {
          index: "02",
          name: "Bronze-anodised fins",
          use: "Wing flutes, mullions and lantern lattice",
          swatch: "linear-gradient(135deg, #b0834f 0%, #6f4b26 100%)",
        },
        {
          index: "03",
          name: "Low-iron glass",
          use: "Central shaft and lantern crown",
          swatch: "linear-gradient(135deg, #b9cbd6 0%, #7f98a8 100%)",
        },
        {
          index: "04",
          name: "Honed harbour granite",
          use: "Quay, plinth and arrival hall floor",
          swatch: "linear-gradient(135deg, #b9b8b2 0%, #8b8c88 100%)",
        },
        {
          index: "05",
          name: "Pale oak",
          use: "Hotel interiors and sky-garden seating",
          swatch: "linear-gradient(135deg, #ddc7a4 0%, #b89a72 100%)",
        },
      ],
      detail: {
        title: "Sky-garden edge",
        body: "The sky garden is cut clean into the tower: a 450 mm fluted ivory edge beam, a recessed bronze drainage channel and a low-iron glass balustrade that keeps the garden reading as an open void between the wings.",
        caption: "Figure 06 — Sky-garden edge, typical section",
        alt: "Typical section detail at 1:20 through the sky-garden edge at Highwater Tower: a 450 mm fluted ivory concrete edge beam beside a recessed bronze drainage channel, planter and planting, a low-iron glass balustrade in a bronze shoe, and a pale oak soffit beneath the slab.",
      },
    },
    record: {
      heading: { before: "The ", accent: "record", after: "." },
      facts: [
        { label: "Program", value: "Commercial & hospitality" },
        { label: "Location", value: "Harbour" },
        { label: "Year", value: "2028" },
        { label: "Status", value: "In development" },
        { label: "Client", value: "Harbourgate partnership" },
        { label: "Height", value: "320 m" },
        { label: "Floor area", value: "128,000 m²" },
      ],
      credits: [
        {
          role: "Architecture, interiors and landscape",
          name: "Eavewood Studio",
        },
        { role: "Structure, services and façade", name: "Halden & Roe" },
        { role: "Drawings and visualisation", name: "Eavewood Studio" },
      ],
      closing: "A lantern above the harbour, with a garden in its heart.",
    },
  },
};
