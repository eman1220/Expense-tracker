"use client";

import { useState } from "react";
import { getSummary } from "../lib/api";

export interface SummaryData {
  total_expenses: number;
  monthly_bills_total: number;
  remaining_budget: number;
  expenses_by_category: Record<string, number>;
  remaining_days: number;
  daily_budget: number;
}

export default function Summary() {
  const [budget, setBudget] = useState<number | "">("");
  const [summary, setSummary] = useState<SummaryData | null>(null);
  const [error, setError] = useState<string>("");

  const fetchSummary = async () => {
    if (budget === "") {
      setError("Enter a budget.");
      return;
    }

    try {
      const data: SummaryData = await getSummary(Number(budget));
      setSummary(data);
      setError("");
    } catch {
      setError("Failed to fetch summary.");
    }
  };

  return (
    <div>
      <h2>Summary</h2>
      <input
        placeholder="Enter budget"
        type="number"
        value={budget}
        onChange={e => setBudget(e.target.value === "" ? "" : Number(e.target.value))}
      />
      <button onClick={fetchSummary}>Get Summary</button>
      {error && <p>{error}</p>}
      {summary && (
        <div>
          <p>Total Spent on Expenses: ${summary.total_expenses}</p>
          <p>Total Spent on Bills: ${summary.monthly_bills_total}</p>
          <p>Remaining Budget: ${summary.remaining_budget}</p>
          <p>Daily Budget: ${summary.daily_budget.toFixed(2)}</p>
          <div>
            <strong>Expenses by Category:</strong>
            <ul>
              {Object.entries(summary.expenses_by_category).map(([cat, amt]) => (
                <li key={cat}>
                  {cat}: ${amt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}