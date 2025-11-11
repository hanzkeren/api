type Team = { id: string; name: string; leaderId: string; members: Set<string>; createdAt: Date; updatedAt: Date };
const teams = new Map<string, Team>();

export function listTeams() {
  return Array.from(teams.values()).map((t) => ({ ...t, members: Array.from(t.members) }));
}

export function getTeam(id: string) {
  const t = teams.get(id);
  if (!t) return null;
  return { ...t, members: Array.from(t.members) };
}

export function createTeam(name: string, leaderId: string) {
  const id = crypto.randomUUID();
  const now = new Date();
  const t: Team = { id, name, leaderId, members: new Set([leaderId]), createdAt: now, updatedAt: now };
  teams.set(id, t);
  return getTeam(id);
}

export function updateTeam(id: string, leaderId: string, name: string) {
  const t = teams.get(id);
  if (!t || t.leaderId !== leaderId) return null;
  t.name = name ?? t.name;
  t.updatedAt = new Date();
  return getTeam(id);
}

export function joinTeam(id: string, userId: string) {
  const t = teams.get(id);
  if (!t) return null;
  t.members.add(userId);
  t.updatedAt = new Date();
  return getTeam(id);
}

export function leaveTeam(id: string, userId: string) {
  const t = teams.get(id);
  if (!t) return null;
  t.members.delete(userId);
  t.updatedAt = new Date();
  return getTeam(id);
}

