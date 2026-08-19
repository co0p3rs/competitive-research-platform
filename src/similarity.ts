function tokens(text: string): Set<string> {
  return new Set(text.toLowerCase().match(/[a-z0-9]+/g) ?? []);
}

export function jaccardSimilarity(left: string, right: string): number {
  const a = tokens(left);
  const b = tokens(right);
  if (a.size === 0 && b.size === 0) return 1;
  let intersection = 0;
  for (const value of a) if (b.has(value)) intersection += 1;
  return intersection / (a.size + b.size - intersection);
}

export function groupSimilar<T extends { text: string }>(items: T[], threshold = 0.6): T[][] {
  const groups: T[][] = [];
  for (const item of items) {
    const group = groups.find(candidate => jaccardSimilarity(candidate[0].text, item.text) >= threshold);
    if (group) group.push(item);
    else groups.push([item]);
  }
  return groups;
}
