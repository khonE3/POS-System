/**
 * Generate a unique numeric ID that won't collide with existing items.
 * Uses max(existing IDs) + 1, which is safe even after deletions.
 */
export function generateId(items: { id: number }[]): number {
  if (items.length === 0) return 1;
  return Math.max(...items.map((item) => item.id)) + 1;
}
