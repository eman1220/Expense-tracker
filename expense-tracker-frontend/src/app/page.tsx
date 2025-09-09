"use client";

import Image from "next/image";
import ExpenseForm from "./components/ExpenseForm";
import BillForm from "./components/BillForm";
import Summary from "./components/Summary";

export default function HomePage() {
  return (
    <main className="container mx-auto p-6 space-y-8">
      <h1 className="text-4xl font-bold mb-6">Expense Tracker</h1>

      {/* Add Expense Form */}
      <section className="border p-4 rounded shadow">
        <ExpenseForm />
      </section>

      {/* Add Bill Form */}
      <section className="border p-4 rounded shadow">
        <BillForm />
      </section>

      {/* Summary Section */}
      <section className="border p-4 rounded shadow">
        <Summary />
      </section>
    </main>
  );
}
