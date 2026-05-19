from models.trade import Trade


class MatchingEngine:
    def __init__(self, orderbook):
        self.orderbook = orderbook

    def match(self, buy_order, sell_order):
        quantity = min(
            buy_order.remaining_quantity,
            sell_order.remaining_quantity
        )

        trade = Trade(
            buyer_id=buy_order.trader_id,
            seller_id=sell_order.trader_id,
            asset=buy_order.asset,
            quantity=quantity,
            price=sell_order.price
        )

        buy_order.filled_quantity += quantity
        sell_order.filled_quantity += quantity

        return trade