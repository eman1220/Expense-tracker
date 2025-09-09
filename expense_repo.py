import csv
from expense_class import Expense
from typing import List

EXPENSE_FILE_PATH = "expenses.csv"

# Utility function - Save expense to file (default - 'expenses.csv')
def save_expense_to_file(expense: Expense, expense_file_path: str = EXPENSE_FILE_PATH):
    with open(expense_file_path, "a", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([expense.name, expense.category, expense.amount])

# Utility function - Read expenses from file and save to list 'expenses'
def read_expenses_from_file(expense_file_path: str = EXPENSE_FILE_PATH) -> List[Expense]:
    expenses: List[Expense] = []
    try:
        with open(expense_file_path, "r", encoding="utf-8") as f:
            reader = csv.reader(f)
            for row in reader:
                name, category, amount = row
                expenses.append(Expense(name=name, category=category, amount=float(amount)))
    except FileNotFoundError:
        pass
    return expenses