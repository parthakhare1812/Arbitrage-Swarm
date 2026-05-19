import math
import networkx as nx


class GraphEngine:
    def __init__(self):
        self.graph = nx.DiGraph()

    def update_pair(self, base, quote, rate):
        self.graph.add_edge(
            base,
            quote,
            weight=-math.log(rate)
        )

    def get_graph(self):
        return self.graph