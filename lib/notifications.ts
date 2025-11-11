type Notification = {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
};

const store = new Map<string, Notification[]>();

export function listNotifications(userId: string) {
  return store.get(userId) ?? [];
}

export function addNotification(input: Omit<Notification, "id" | "createdAt" | "read">) {
  const n: Notification = { id: crypto.randomUUID(), read: false, createdAt: new Date(), ...input } as Notification;
  const arr = store.get(n.userId) ?? [];
  arr.unshift(n);
  store.set(n.userId, arr);
  return n;
}

export function markRead(userId: string, id: string) {
  const arr = store.get(userId) ?? [];
  const found = arr.find((n) => n.id === id);
  if (found) found.read = true;
  return found ?? null;
}

export function markAllRead(userId: string) {
  const arr = store.get(userId) ?? [];
  for (const n of arr) n.read = true;
  return arr.length;
}

export function listUnread(userId: string) {
  return (store.get(userId) ?? []).filter((n) => !n.read);
}

