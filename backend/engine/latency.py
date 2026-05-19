import asyncio
import random


class LatencyEngine:
    def __init__(self):
        self.zones = {
            "NY": 0.001,
            "LONDON": 0.01,
            "TOKYO": 0.02
        }

    async def simulate(self, zone):
        delay = self.zones.get(zone, 0.005)

        delay += random.uniform(0, 0.002)

        await asyncio.sleep(delay)