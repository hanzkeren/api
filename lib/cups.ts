type Cup = { id: string; name: string; description?: string; createdAt: Date; updatedAt: Date; participants: Set<string>; scores: Map<string, number> };
const cups = new Map<string, Cup>();

export function listCups() {
  return Array.from(cups.values()).map((c) => ({ ...c, participants: Array.from(c.participants), scores: Array.from(c.scores.entries()) }));
}

export function getCup(id: string) {
  const c = cups.get(id);
  if (!c) return null;
  return { ...c, participants: Array.from(c.participants), scores: Array.from(c.scores.entries()) };
}

export function createCup(name: string, description?: string) {
  const id = crypto.randomUUID();
  const now = new Date();
  const cup: Cup = { id, name, description, createdAt: now, updatedAt: now, participants: new Set(), scores: new Map() };
  cups.set(id, cup);
  return getCup(id);
}

export function updateCup(id: string, data: Partial<Pick<Cup, "name" | "description">>) {
  const c = cups.get(id);
  if (!c) return null;
  if (data.name !== undefined) c.name = data.name;
  if (data.description !== undefined) c.description = data.description;
  c.updatedAt = new Date();
  return getCup(id);
}

export function deleteCup(id: string) {
  return cups.delete(id);
}

export function joinCup(id: string, userId: string) {
  const c = cups.get(id);
  if (!c) return null;
  c.participants.add(userId);
  c.updatedAt = new Date();
  return getCup(id);
}

export function leaveCup(id: string, userId: string) {
  const c = cups.get(id);
  if (!c) return null;
  c.participants.delete(userId);
  c.updatedAt = new Date();
  return getCup(id);
}

export function submitScore(id: string, userId: string, score: number) {
  const c = cups.get(id);
  if (!c) return null;
  c.scores.set(userId, (c.scores.get(userId) ?? 0) + score);
  c.updatedAt = new Date();
  return getCup(id);
}

