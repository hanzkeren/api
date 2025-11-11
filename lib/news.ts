type News = { id: string; title: string; content: string; authorId: string; createdAt: Date; updatedAt: Date };
const store = new Map<string, News>();

export function listNews() {
  return Array.from(store.values()).sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function createNews(title: string, content: string, authorId: string) {
  const id = crypto.randomUUID();
  const now = new Date();
  const item: News = { id, title, content, authorId, createdAt: now, updatedAt: now };
  store.set(id, item);
  return item;
}

export function updateNews(id: string, authorId: string, data: Partial<Pick<News, "title" | "content">>) {
  const n = store.get(id);
  if (!n) return null;
  // Admin check performed in route; here we just update
  if (data.title !== undefined) n.title = data.title;
  if (data.content !== undefined) n.content = data.content;
  n.updatedAt = new Date();
  return n;
}

export function deleteNews(id: string) {
  return store.delete(id);
}

export function getNews(id: string) {
  return store.get(id) ?? null;
}

