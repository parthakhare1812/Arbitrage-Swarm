from bisect import bisect_left


class BTree:
    def __init__(self):
        self.data = []

    def insert(self, value):
        index = bisect_left(self.data, value)
        self.data.insert(index, value)

    def remove(self, value):
        if value in self.data:
            self.data.remove(value)

    def min(self):
        if not self.data:
            return None

        return self.data[0]

    def max(self):
        if not self.data:
            return None

        return self.data[-1]

    def all(self):
        return self.data