import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from typing import List
from pydantic import BaseModel
import datetime, calendar

# Importing classes and repo functions
from expense_class import Expense
from expense_repo import save_expense_to_file, read_expenses_from_file
from bill_class import Bill
from bill_repo import save_bill, read_bills

app = FastAPI()

# Setting up CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],  # Next.js frontend
    allow_credentials=True,                   
    allow_methods=["*"],                      
    allow_headers=["*"],                      
)

EXPENSE_FILE_PATH = "expenses.csv"

# Pydantic module for validating data type of incoming expense
class ExpenseIn(BaseModel):
    name: str
    category: str
    amount: float

class BillIn(BaseModel):
    name: str
    amount: float
    due_date: datetime.date
  
# API Routes

@app.get("/")
def root():
    return {"message": "Expense Tracker API is running!"}

# Expense endpoints
@app.get("/expenses")
def get_expenses():
    expenses = read_expenses_from_file()
    return [e.to_dict() for e in expenses]

@app.post("/expenses")
def add_expense(expense_in: ExpenseIn):
    expense = Expense(name=expense_in.name, category=expense_in.category, amount=expense_in.amount)
    save_expense_to_file(expense)
    return {"message": "Expense added successfully", "expense": expense.to_dict()}


# Bill endpoints
@app.get("/bills")
def get_bills():
    bills = read_bills()
    return [b.to_dict() for b in bills]

@app.post("/bills")
def add_bill(bill_in: BillIn):
    bill = Bill(name=bill_in.name, amount=bill_in.amount, due_date=bill_in.due_date)
    save_bill(bill)
    return {"message": "Bill added successfully", "bill": bill.to_dict()}


# Summary endpoint
@app.get("/summary")
def summarise_expenses(budget: float):
    expenses = read_expenses_from_file()
    bills = read_bills()

    # Summarise expenses by category
    amount_per_category = {}
    for expense in expenses:
        amount_per_category[expense.category] = amount_per_category.get(expense.category, 0) + expense.amount

    # Budget calculations
    today = datetime.date.today()
    total_expenses = sum(amount_per_category.values())
    remaining_days = calendar.monthrange(today.year, today.month)[1] - today.day
    monthly_bills_total = sum(
        b.amount for b in bills
        if b.due_date >= today and b.due_date <= today + datetime.timedelta(days=remaining_days))
    remaining_budget = budget - total_expenses - monthly_bills_total

    days_in_month = calendar.monthrange(today.year, today.month)[1]
    remaining_days = days_in_month - today.day
    daily_budget = remaining_budget / remaining_days if remaining_days > 0 else 0

    return {
        "total_expenses": total_expenses,
        "monthly_bills_total": monthly_bills_total,
        "remaining_budget": remaining_budget,
        "expenses_by_category": amount_per_category,
        "remaining_days": remaining_days,
        "daily_budget": daily_budget,
    }
  
  
if __name__ == "__main__":
    uvicorn.run("api:app", host="127.0.0.1", port=8000, reload=True)