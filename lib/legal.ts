// Operator identity for the Impressum (DDG §5) and the privacy notice (GDPR Art. 13).
// FILL BEFORE MERGING: the two values marked TODO. Nothing here is invented;
// the pages show a visible "incomplete" notice while a TODO value remains.
export const legal = {
  // Full legal name of the person or registered entity operating RTP,
  // e.g. "David Chystyi (Einzelunternehmer), trading as RTP — Routine to Profit".
  operator: "David Chystyi, trading as RTP (Routine to Profit)",
  // Address that can receive post (ladungsfähige Anschrift). A PO box is not enough.
  addressLines: ["TODO: street and number", "TODO: postcode and city", "Germany"],
  email: "solutions@rtp-agency.com",
  // Optional: USt-IdNr. if one exists; leave empty otherwise.
  vatId: "",
  responsibleForContent: "David Chystyi", // § 18 Abs. 2 MStV, usually the same person
  updated: "2026-12-10",
};

export const legalIncomplete = JSON.stringify(legal).includes("TODO");
