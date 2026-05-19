from uuid import uuid4
from datetime import datetime
from enum import Enum

from pydantic import BaseModel, Field


class OrderSide(str, Enum):
    BUY = "BUY"
    SELL = "SELL"


class OrderType(str, Enum):
    MARKET = "MARKET"
    LIMIT = "LIMIT"


class OrderStatus(str, Enum):
    OPEN = "OPEN"
    FILLED = "FILLED"
    PARTIAL = "PARTIAL"
    CANCELLED = "CANCELLED"


class Order(BaseModel):
    order_id: str = Field(default_factory=lambda: str(uuid4()))

    trader_id: str
    asset: str

    side: OrderSide
    order_type: OrderType = OrderType.LIMIT

    quantity: float
    price: float

    filled_quantity: float = 0.0

    status: OrderStatus = OrderStatus.OPEN

    timestamp: datetime = Field(default_factory=datetime.utcnow)

    @property
    def remaining_quantity(self):
        return self.quantity - self.filled_quantity