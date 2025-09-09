"use client";

import { useState } from "react";
import { addExpense } from "../lib/api";

export interface ExpenseInput {
  name: string;
  category: string;
  amount: number;
}

export default function ExpenseForm() {
  const [name, setName] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [amount, setAmount] = useState<number | "">("");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !category || amount === "") {
      setMessage("Please fill all fields.");
      return;
    }

    try {
      await addExpense({ name, category, amount: Number(amount) } as ExpenseInput);
      setMessage("Expense added successfully!");
      setName("");
      setCategory("");
      setAmount("");
    } catch {
      setMessage("Failed to add expense.");
    }
  };

  return (
    <div>
      <h2>Add a new Expense</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
        <input
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value === "" ? "" : Number(e.target.value))}
        />
        <button type="submit">Add Expense</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}