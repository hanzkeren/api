type Payment = { id: string; userId: string; tournamentId?: string; amount: number; status: "paid" | "failed"; createdAt: Date };
const payments: Payment[] = [];

export function recordPayment(p: Omit<Payment, "id" | "createdAt">) {
  const rec: Payment = { id: crypto.randomUUID(), createdAt: new Date(), ...p };
  payments.unshift(rec);
  return rec;
}

export function listPayments(userId: string) {
  return payments.filter((p) => p.userId === userId);
}

