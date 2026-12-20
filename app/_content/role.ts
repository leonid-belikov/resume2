/** Plain text, for metadata. */
export const jobTitle = "Senior Frontend / Product Engineer";

// The non-breaking space keeps "Product Engineer" together when the title wraps.
export const roleTitle = jobTitle.replace(
  "Product Engineer",
  "Product\u00a0Engineer",
);
