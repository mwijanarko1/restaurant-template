import { HERO_PHOTO_FILENAMES } from "@/lib/menu-item-photos";
import { SITE } from "@/lib/site";

export type HeroSlide = {
  src: string;
  alt: string;
  objectPosition: string;
};

export const HERO_SLIDES: readonly HeroSlide[] = HERO_PHOTO_FILENAMES.map((file, i) => ({
  src: `/photos/${file}`,
  alt: `${SITE.name} placeholder image ${i + 1} of ${HERO_PHOTO_FILENAMES.length}`,
  objectPosition: "center center",
}));
