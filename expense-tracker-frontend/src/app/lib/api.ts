const API_BASE = "http://127.0.0.1:8000";

// ----- Types -----
export interface ExpenseInput {
  name: string;
  category: string;
  amount: number;
}

export interface BillInput {
  name: string;
  amount: number;
  due_date: string;
}

export interface SummaryData {
  total_expenses: number;
  monthly_bills_total: number;
  remaining_budget: number;
  expenses_by_category: Record<string, number>;
  remaining_days: number;
  daily_budget: number;
}

// ----- Expenses -----

export async function getExpenses(): Promise<ExpenseInput[]> {
  const res = await fetch(`${API_BASE}/expenses`);
  if (!res.ok) throw new Error("Failed to fetch expenses");
  return res.json();
}

export async function addExpense(expense: ExpenseInput): Promise<ExpenseInput> {
  const res = await fetch(`${API_BASE}/expenses`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(expense),
  });
  if (!res.ok) throw new Error("Failed to add expense");
  return res.json();
}

// ----- Bills -----

export async function getBills(): Promise<BillInput[]> {
  const res = await fetch(`${API_BASE}/bills`);
  if (!res.ok) throw new Error("Failed to fetch bills");
  return res.json();
}

export async function addBill(bill: BillInput): Promise<BillInput> {
  const res = await fetch(`${API_BASE}/bills`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bill),
  });
  if (!res.ok) throw new Error("Failed to add bill");
  return res.json();
}

// ----- Summary -----

export async function getSummary(budget: number): Promise<SummaryData> {
  const res = await fetch(`${API_BASE}/summary?budget=${budget}`);
  if (!res.ok) throw new Error("Failed to fetch summary");
  return res.json();
}