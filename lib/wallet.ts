type Transaction = { id: string; type: "deposit" | "withdraw" | "transfer" | "payment"; amount: number; toUserId?: string; fromUserId?: string; meta?: Record<string, any>; createdAt: Date };
type Wallet = { userId: string; balance: number; transactions: Transaction[] };

const wallets = new Map<string, Wallet>();

function getOrCreate(userId: string) {
  let w = wallets.get(userId);
  if (!w) {
    w = { userId, balance: 0, transactions: [] };
    wallets.set(userId, w);
  }
  return w;
}

export function getWallet(userId: string) {
  return getOrCreate(userId);
}

export function deposit(userId: string, amount: number) {
  const w = getOrCreate(userId);
  w.balance += amount;
  w.transactions.unshift({ id: crypto.randomUUID(), type: "deposit", amount, createdAt: new Date() });
  return w;
}

export function withdraw(userId: string, amount: number) {
  const w = getOrCreate(userId);
  if (w.balance < amount) throw new Error("Insufficient balance");
  w.balance -= amount;
  w.transactions.unshift({ id: crypto.randomUUID(), type: "withdraw", amount, createdAt: new Date() });
  return w;
}

export function transfer(fromUserId: string, toUserId: string, amount: number) {
  const from = getOrCreate(fromUserId);
  const to = getOrCreate(toUserId);
  if (from.balance < amount) throw new Error("Insufficient balance");
  from.balance -= amount;
  to.balance += amount;
  const tId = crypto.randomUUID();
  const txFrom: Transaction = { id: tId, type: "transfer", amount: -amount, toUserId, createdAt: new Date() };
  const txTo: Transaction = { id: tId, type: "transfer", amount, fromUserId, createdAt: new Date() };
  from.transactions.unshift(txFrom);
  to.transactions.unshift(txTo);
  return { from, to };
}

export function pay(userId: string, amount: number, meta?: Record<string, any>) {
  const w = getOrCreate(userId);
  if (w.balance < amount) throw new Error("Insufficient balance");
  w.balance -= amount;
  w.transactions.unshift({ id: crypto.randomUUID(), type: "payment", amount: -amount, meta, createdAt: new Date() });
  return w;
}

