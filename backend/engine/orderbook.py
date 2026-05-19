from collections import defaultdict

from engine.btree import BTree


class OrderBook:
    def __init__(self):
        self.bids = defaultdict(BTree)
        self.asks = defaultdict(BTree)

    def add_order(self, order):
        if order.side == "BUY":
            self.bids[order.asset].insert(order.price)

        else:
            self.asks[order.asset].insert(order.price)

    def get_best_bid(self, asset):
        return self.bids[asset].max()

    def get_best_ask(self, asset):
        return self.asks[asset].min()

    def get_spread(self, asset):
        bid = self.get_best_bid(asset)
        ask = self.get_best_ask(asset)

        if bid and ask:
            return ask - bid

        return None