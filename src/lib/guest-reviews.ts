export type GuestReview = {
  author: string;
  /** Full review text as shared by the guest. */
  quote: string;
  /** Shorter text for homepage word-of-mouth cards when the full quote is long. */
  homeExcerpt?: string;
};

/** Homepage review cards — author names in display order. */
export const DEFAULT_FEATURED_AUTHOR_ORDER = [
  "Amelia Porter",
  "Daniel Osei",
  "Farah Khan",
] as const;

/**
 * Sample reviews for the template. Replace with real customer feedback before
 * going live for any venue.
 */
export const GUEST_REVIEWS: readonly GuestReview[] = [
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
] as const;

export function getFeaturedGuestReviewsFrom(
  reviews: readonly GuestReview[],
  order: readonly string[],
): GuestReview[] {
  const byAuthor = new Map(reviews.map((r) => [r.author, r]));
  return order.map((name) => byAuthor.get(name)).filter((r): r is GuestReview => r !== undefined);
}

export function getFeaturedGuestReviews(): GuestReview[] {
  return getFeaturedGuestReviewsFrom(GUEST_REVIEWS, DEFAULT_FEATURED_AUTHOR_ORDER);
}
