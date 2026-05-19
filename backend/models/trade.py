from uuid import uuid4
from datetime import datetime

from pydantic import BaseModel, Field


class Trade(BaseModel):
    trade_id: str = Field(default_factory=lambda: str(uuid4()))

    buyer_id: str
    seller_id: str

    asset: str

    quantity: float
    price: float

    timestamp: datetime = Field(default_factory=datetime.utcnow)