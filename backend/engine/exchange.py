from engine.orderbook import OrderBook
from engine.matching_engine import MatchingEngine
from engine.graph_engine import GraphEngine
from engine.arbitage import ArbitrageDetector


class Exchange:
    def __init__(self):
        self.orderbook = OrderBook()

        self.matcher = MatchingEngine(
            self.orderbook
        )

        self.graph_engine = GraphEngine()

    def process_orders(self, orders):
        trades = []

        for order in orders:
            self.orderbook.add_order(order)

        return trades

    def detect_arbitrage(self):
        detector = ArbitrageDetector(
            self.graph_engine.get_graph()
        )

        return detector.detect()