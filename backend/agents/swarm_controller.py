from agents.trader_agent import TraderAgent


class SwarmController:
    def __init__(self, count=20):
        self.agents = [
            TraderAgent(f"agent_{i}")
            for i in range(count)
        ]

    def run(self, assets):
        orders = []

        for agent in self.agents:
            for asset in assets:
                order = agent.generate_order(asset)

                if order:
                    orders.append(order)

        return orders