"use client";

import { useState } from "react";
import { addBill } from "../lib/api";

export interface BillInput {
  name: string;
  amount: number;
  due_date: string; // ISO date string
}

export default function BillForm() {
  const [name, setName] = useState<string>("");
  const [amount, setAmount] = useState<number | "">("");
  const [dueDate, setDueDate] = useState<string>("");
  const [message, setMessage] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || amount === "" || !dueDate) {
      setMessage("Please fill all fields.");
      return;
    }

    try {
      await addBill({ name, amount: Number(amount), due_date: dueDate } as BillInput);
      setMessage("Bill added successfully!");
      setName("");
      setAmount("");
      setDueDate("");
    } catch {
      setMessage("Failed to add bill.");
    }
  };

  return (
    <div>
      <h2>Add a new Bill</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input placeholder="Bill Name" value={name} onChange={e => setName(e.target.value)} />
        <input
          placeholder="Amount"
          type="number"
          value={amount}
          onChange={e => setAmount(e.target.value === "" ? "" : Number(e.target.value))}
        />
        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} />
        <button type="submit">Add Bill</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}