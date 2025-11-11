type FriendRequest = { id: string; fromUserId: string; toUserId: string; status: "pending" | "accepted" | "rejected"; createdAt: Date };

const friends = new Map<string, Set<string>>(); // userId -> Set<friendId>
const requests = new Map<string, FriendRequest>();

export function listFriends(userId: string) {
  return Array.from(friends.get(userId) ?? []);
}

export function listRequestsFor(userId: string) {
  return Array.from(requests.values()).filter((r) => r.toUserId === userId && r.status === "pending");
}

export function sendRequest(fromUserId: string, toUserId: string) {
  const id = crypto.randomUUID();
  const fr: FriendRequest = { id, fromUserId, toUserId, status: "pending", createdAt: new Date() };
  requests.set(id, fr);
  return fr;
}

export function respondRequest(userId: string, id: string, accept: boolean) {
  const fr = requests.get(id);
  if (!fr || fr.toUserId !== userId || fr.status !== "pending") return null;
  fr.status = accept ? "accepted" : "rejected";
  if (accept) {
    const a = friends.get(fr.fromUserId) ?? new Set<string>();
    const b = friends.get(fr.toUserId) ?? new Set<string>();
    a.add(fr.toUserId);
    b.add(fr.fromUserId);
    friends.set(fr.fromUserId, a);
    friends.set(fr.toUserId, b);
  }
  return fr;
}

export function removeFriend(userId: string, friendId: string) {
  friends.get(userId)?.delete(friendId);
  friends.get(friendId)?.delete(userId);
}

