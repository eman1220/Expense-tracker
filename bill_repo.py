import csv
import datetime
from bill_class import Bill
from typing import List

BILL_FILE_PATH = "bills.csv"

# Utility function - Save a bill to the CSV file
def save_bill(bill: Bill, bill_file_path: str = BILL_FILE_PATH):
    with open(bill_file_path, "a", newline="", encoding="utf-8") as f:
        writer = csv.writer(f)
        writer.writerow([bill.name, bill.amount, bill.due_date.isoformat()])

# Utility function - Read bills from file and save to list 'bills'
def read_bills(bill_file_path: str = BILL_FILE_PATH) -> List[Bill]:
    bills: List[Bill] = []
    try:
        with open(bill_file_path, "r", encoding="utf-8") as f:
            reader = csv.reader(f)
            for row in reader:
                name, amount, due_date = row
                bills.append(
                    Bill(name=name, 
                         amount=float(amount), 
                         due_date=datetime.date.fromisoformat(due_date)))
    except FileNotFoundError:
        pass
    return bills
