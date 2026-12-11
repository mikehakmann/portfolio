export const CATEGORIES = ['Games', 'XR / VR', 'Learning Tech', '3D Animation'] as const;
export type Category = (typeof CATEGORIES)[number];

/** URL- and attribute-safe key for a category, e.g. "XR / VR" -> "xr-vr". */
export function categoryKey(category: string): string {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
