/**
 * /studio — Night editorial chapter: belief, method, interiors from the work,
 * the people and five fields of practice, closing on the invitation.
 * All copy, team names and studio facts are Stage 3 drafts pending user
 * approval, consistent with the Home studio section (founded 2011, 24 people,
 * 11 countries, 15 completed works).
 */

export const studioContent = {
  meta: {
    title: "Studio",
    description:
      "Eavewood is an international architecture studio founded in 2011 — 24 architects and designers making cultural, civic, commercial, residential and hospitality buildings with exacting craft and human warmth.",
  },

  hero: {
    label: "Studio",
    descriptor: "International architecture studio",
    heading: {
      before: "A small studio with a ",
      accent: "long view",
      after: ".",
    },
    lead: "Eavewood is an international architecture studio. We design cultural, civic, commercial, residential and hospitality buildings with exacting craft and human warmth.",
    body: "Architects, engineers and makers in one room, from first sketch to final handover. We stay deliberately small so every project is led by the people who drew it.",
    link: { label: "See selected work", href: "/work" },
    plate: {
      imageKey: "ashgrove-warm-a",
      alt: "Warm-hour interior of Ashgrove Retreat’s skylit living hall at golden hour — board-formed concrete walls rise to a continuous slot skylight with a blade of sunlight falling across the back wall, a wall of vertical honey-oak slats glows at the left, a curved bouclé sofa and travertine table sit on a pale travertine floor, and oak-framed doors on the right open through the veranda to the olive garden.",
      caption: "From the work — Ashgrove Retreat, the skylit hall at golden hour.",
    },
    facts: [
      { value: "2011", label: "Founded" },
      { value: "24", label: "Architects & designers" },
      { value: "11", label: "Countries built in" },
      { value: "15", label: "Completed works" },
    ],
  },

  belief: {
    index: "01",
    label: "Belief",
    heading: {
      before: "Monumental where it matters. ",
      accent: "Human",
      after: " everywhere else.",
    },
    paragraphs: [
      "Eavewood was founded in 2011 on a simple conviction: a public or private building can be both a landmark and a good neighbour. We design for the long view — how light crosses a room in February, how a wall weathers in salt air, how a threshold feels underfoot.",
      "We work across cultural and civic, commercial, residential and hospitality projects in eleven countries, and we keep the practice deliberately small. Every commission is led by the people who drew it, from the first charcoal line to the final handover — and we return afterwards to see how it is living.",
    ],
    quote: "Exact in the drawing. Generous in the room.",
  },

  method: {
    index: "02",
    label: "Method",
    heading: {
      before: "Slow in the drawing, ",
      accent: "exact",
      after: " on site.",
    },
    intro:
      "Every commission follows the same four movements. They do not change with scale — a garden retreat and a harbour tower are drawn with the same care.",
    steps: [
      {
        index: "01",
        title: "Listen",
        body: "We begin on site, with the people who will use the building — walking the ground, reading the weather and the brief before drawing a line.",
      },
      {
        index: "02",
        title: "Draw",
        body: "Plans, sections and full-scale details are tested beside physical material samples in the studio, until the drawing is one we would be glad to build.",
      },
      {
        index: "03",
        title: "Make",
        body: "We stay on site through construction, resolving junctions at 1:5 and working with makers who share our tolerance for the millimetre.",
      },
      {
        index: "04",
        title: "Return",
        body: "We come back after a year, and again after five, to see how the materials have weathered and how the rooms are lived in.",
      },
    ],
  },

  interiors: {
    index: "03",
    label: "Interiors",
    heading: {
      before: "The rooms the drawings were ",
      accent: "for",
      after: ".",
    },
    intro:
      "Three interiors from recent work, seen at the hour we design for — when the building is lit from within and the day is turning outside.",
    items: [
      {
        index: "01",
        name: "Cove House",
        room: "The double-height living hall at blue hour",
        href: "/work/cove-house",
        imageKey: "cove-warm-a",
        alt: "Warm-hour interior of Cove House’s double-height living hall at blue hour — a board-formed concrete wall with an upper gallery and pale linen sofa beneath a timber ceiling, opening through bronze-framed glazing onto the stone terrace, lit infinity pool and dark cove.",
      },
      {
        index: "02",
        name: "Highwater Tower",
        room: "The sky garden under the oculus, blue hour",
        href: "/work/highwater-tower",
        imageKey: "highwater-warm-a",
        alt: "Warm-hour interior of Highwater Tower’s sky garden at blue hour — a round oculus open to the evening sky above a sweeping fluted ivory soffit, planted terraces on the left and a bronze-mullioned glass wall looking over the harbour on the right.",
      },
      {
        index: "03",
        name: "Tidecliff House",
        room: "The living pavilion at dusk",
        href: "/work/tidecliff-house",
        imageKey: "tidecliff-warm-a",
        alt: "Warm-hour interior of Tidecliff House’s living pavilion at dusk — a concrete wall with a linear fireplace and long oak bench beneath a timber ceiling, bronze-framed glazing onto the terrace, a glowing plunge pool at the right and the dusk sea beyond.",
      },
    ],
  },

  team: {
    index: "04",
    label: "People",
    heading: {
      before: "Twenty-four people, in ",
      accent: "one",
      after: " room.",
    },
    intro:
      "The people who draw your building are the people you meet. Six of the twenty-four lead the studio, with long-term collaborators in structure, services and acoustics — among them Halden & Roe.",
    members: [
      {
        index: "01",
        name: "Lena Marsh",
        role: "Founding partner",
        note: "Leads the studio and every first conversation about a site.",
      },
      {
        index: "02",
        name: "Theo Arden",
        role: "Partner, architecture",
        note: "Draws the sections that decide how a building meets its weather.",
      },
      {
        index: "03",
        name: "Nadia Benali",
        role: "Interiors and materials",
        note: "Keeps the material library, and the full-scale samples on the bench.",
      },
      {
        index: "04",
        name: "Sora Ishikawa",
        role: "Façade and detail",
        note: "Resolves the junction between glass and stone down to 1:5.",
      },
      {
        index: "05",
        name: "Elias Brandt",
        role: "Technical director",
        note: "Walks every site through construction, from footing to handover.",
      },
      {
        index: "06",
        name: "Mina Park",
        role: "Landscape and models",
        note: "Builds the site models, and the gardens that come with them.",
      },
    ],
  },

  capabilities: {
    index: "05",
    label: "Capabilities",
    heading: {
      before: "Five fields, one ",
      accent: "standard",
      after: ".",
    },
    intro:
      "We take on a small number of projects each year, across five fields. The scale changes; the care does not.",
    items: [
      {
        index: "01",
        title: "Cultural & civic",
        body: "Museums, galleries, concert halls, libraries and public rooms made to gather people under one roof.",
      },
      {
        index: "02",
        title: "Commercial & workplace",
        body: "Towers, offices and mixed-use buildings that hold their calm from the lobby to the sky.",
      },
      {
        index: "03",
        title: "Residential",
        body: "Houses, retreats and cliffside terraces shaped by their ground and made for the people who live in them.",
      },
      {
        index: "04",
        title: "Hospitality",
        body: "Hotels, garden retreats and pavilions where the warmth of the room is the architecture.",
      },
      {
        index: "05",
        title: "Interiors & landscape",
        body: "Rooms, materials, furniture and gardens, drawn together with the building rather than after it.",
      },
    ],
  },

  invitation: {
    index: "06",
    label: "Invitation",
    heading: {
      before: "Start a ",
      accent: "conversation",
      after: ".",
    },
    body: "Tell us about the place you have in mind. We reply to every enquiry within three working days.",
    mail: "studio@eavewood.com",
  },
} as const;
