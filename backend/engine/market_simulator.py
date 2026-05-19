import random


class MarketSimulator:
    def __init__(self):
        self.prices = {
            "BTC": 100,
            "ETH": 90,
            "SOL": 70,
            "XRP": 50
        }

    def tick(self):
        for asset in self.prices:
            self.prices[asset] += random.uniform(-3, 3)

        return self.prices