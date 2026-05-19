import random


class RandomStrategy:
    def decide(self):
        return random.choice([
            "BUY",
            "SELL",
            "HOLD"
        ])