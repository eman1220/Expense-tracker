import datetime

class Bill:
    def __init__(self, name: str, amount: float, due_date: datetime.date):
        self.name = name
        self.amount = amount
        self.due_date = due_date

    def __repr__(self):
        return f"-- {self.name}, ${self.amount:.2f}, due {self.due_date.isoformat()} --"

    def to_dict(self):
        return {
            "name": self.name,
            "amount": self.amount,
            "due_date": self.due_date.isoformat() 
        }