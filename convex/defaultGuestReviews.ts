/**
 * Initial `siteReviews` document for `reviews.seed`. Keep in sync with
 * `GUEST_REVIEWS` / `DEFAULT_FEATURED_AUTHOR_ORDER` in `src/lib/guest-reviews.ts`.
 */
export const defaultSiteReviewsRow = {
  key: "default" as const,
  featuredAuthorOrder: ["Amelia Porter", "Daniel Osei", "Farah Khan"],
  reviews: [
    {
      author: "Amelia Porter",
      quote:
        "Sample review. Replace this with a real guest quote about hospitality, room feel, or a signature dish before launch.",
      homeExcerpt:
        "Sample review. Replace this with a real guest quote before launch.",
    },
    {
      author: "Daniel Osei",
      quote:
        "Sample review. This card shows how a longer testimonial wraps across the page and still feels balanced in the layout.",
      homeExcerpt:
        "Sample review showing how a slightly longer testimonial sits in the homepage grid.",
    },
    {
      author: "Farah Khan",
      quote:
        "Sample review. Use this space for comments on service, atmosphere, or why local diners keep coming back.",
      homeExcerpt:
        "Sample review for atmosphere, service, or neighbourhood pull.",
    },
    {
      author: "Lewis Mercer",
      quote:
        "Sample review. If the venue has strong word of mouth, replace this with a line about consistency, pace, and standout dishes.",
    },
    {
      author: "Nia Wallace",
      quote:
        "Sample review. This template works for modern bistros, cafes, and independent restaurants that need a clean online presence quickly.",
    },
    {
      author: "Rowan Hughes",
      quote:
        "Sample review. Swap in a real testimonial from Google, OpenTable, press coverage, or a handwritten guest note.",
    },
  ],
};
