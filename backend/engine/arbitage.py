import networkx as nx


class ArbitrageDetector:
    def __init__(self, graph):
        self.graph = graph

    def detect(self):
        cycles = []

        try:
            cycle = nx.find_negative_cycle(
                self.graph,
                source=list(self.graph.nodes)[0],
                weight="weight"
            )

            cycles.append(cycle)

        except:
            pass

        return cycles