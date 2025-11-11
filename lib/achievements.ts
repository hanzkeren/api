type Achievement = { id: string; title: string; description?: string; createdAt: Date; updatedAt: Date };
const achievements = new Map<string, Achievement>();
const unlocked = new Map<string, Set<string>>(); // userId -> set of achievement ids

export function listAchievements() {
  return Array.from(achievements.values()).sort((a, b) => a.title.localeCompare(b.title));
}

export function getAchievement(id: string) {
  return achievements.get(id) ?? null;
}

export function createAchievement(title: string, description?: string) {
  const id = crypto.randomUUID();
  const now = new Date();
  const a: Achievement = { id, title, description, createdAt: now, updatedAt: now };
  achievements.set(id, a);
  return a;
}

export function updateAchievement(id: string, data: Partial<Pick<Achievement, "title" | "description">>) {
  const a = achievements.get(id);
  if (!a) return null;
  if (data.title !== undefined) a.title = data.title;
  if (data.description !== undefined) a.description = data.description;
  a.updatedAt = new Date();
  return a;
}

export function deleteAchievement(id: string) {
  return achievements.delete(id);
}

export function unlock(userId: string, achievementId: string) {
  if (!achievements.has(achievementId)) return false;
  const set = unlocked.get(userId) ?? new Set<string>();
  set.add(achievementId);
  unlocked.set(userId, set);
  return true;
}

export function listUserAchievements(userId: string) {
  const set = unlocked.get(userId) ?? new Set<string>();
  return Array.from(set);
}

