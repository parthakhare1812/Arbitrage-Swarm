import random

from ai.groq_engine import GroqEngine
from models.order import Order


class TraderAgent:
    def __init__(self, trader_id):
        self.trader_id = trader_id

        self.ai = GroqEngine()

    def generate_order(self, asset):
        context = f"Analyze {asset}"

        decision = self.ai.decide(context)

        if decision == "HOLD":
            return None

        return Order(
            trader_id=self.trader_id,
            asset=asset,
            side=decision,
            quantity=random.uniform(1, 5),
            price=random.uniform(80, 120)
        )