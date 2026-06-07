export function getInactive<T extends { active: boolean }>(items: T[], create: () => T): T {
  const item = items.find((candidate) => !candidate.active);
  if (item) return item;
  const next = create();
  items.push(next);
  return next;
}
