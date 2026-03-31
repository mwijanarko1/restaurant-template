/**
 * Maps sample menu item names to placeholder artwork in /public/photos.
 * Keep rules ordered: more specific phrases before broader ones.
 */

export const HERO_PHOTO_FILENAMES = [
  "hero-dining-room.svg",
  "hero-pass.svg",
  "hero-cocktails.svg",
  "hero-chef-table.svg",
] as const;

/**
 * Returns a placeholder image path only when the item name matches a known
 * sample dish. Callers should omit imagery when this is null.
 */
export function menuItemPhotoIfMatched(itemName: string): string | null {
  const n = itemName.trim().toLowerCase();
  if (!n) return null;

  if (n.includes("charred lemon chicken")) return "/photos/sample-chicken.svg";
  if (n.includes("braised short rib")) return "/photos/sample-rib.svg";
  if (n.includes("wild mushroom tagliatelle")) return "/photos/sample-pasta.svg";
  if (n.includes("harissa cauliflower")) return "/photos/sample-salad.svg";
  if (n.includes("olive oil cake")) return "/photos/sample-dessert.svg";
  if (n.includes("burrata")) return "/photos/sample-salad.svg";
  if (n.includes("focaccia")) return "/photos/sample-bread.svg";
  if (n.includes("market fish")) return "/photos/sample-fish.svg";
  if (n.includes("chef's tasting plate")) return "/photos/sample-rib.svg";
  if (n.includes("weekend roast feast")) return "/photos/sample-chicken.svg";
  if (n.includes("house burger")) return "/photos/sample-burger.svg";

  return null;
}
