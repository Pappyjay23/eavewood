/**
 * /contact — Night quiet close: invitation, direct studio address, copy-address
 * interaction and the night-house bookend. All copy is a Stage 3 draft pending
 * user approval; no form backend, no analytics or PII.
 */

export const contactContent = {
  meta: {
    title: "Contact",
    description:
      "Write to Eavewood — tell us about the place you have in mind. Every enquiry is read by the people who lead the studio, and we reply within three working days.",
  },

  hero: {
    label: "Contact",
    descriptor: "New enquiries",
    heading: {
      before: "Tell us about the ",
      accent: "place",
      after: ".",
    },
    lead: "A site, a building, an idea still taking shape — write to the studio and tell us what you have in mind.",
    body: "We take on a small number of projects each year, across five fields of practice. If you think we might be right for yours, write to us.",
  },

  address: {
    label: "Write to the studio",
    email: "studio@eavewood.com",
  },

  actions: {
    write: "Write to the studio",
    copy: "Copy address",
    copied: "Copied",
    copyNote: "Copies the studio address.",
    copiedNote: "Address copied to your clipboard.",
    errorNote: "Copy failed — select the address above.",
  },

  response: "We reply to every enquiry within three working days.",

  bookend: {
    alt: "Contemporary lakeside house at night — cantilevered concrete and glass volumes lit warmly from within and mirrored in still dark water.",
    caption: "Stillwater House, after hours.",
  },
} as const;
