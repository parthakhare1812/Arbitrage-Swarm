import asyncio
import random

from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware

from websocket.manager import ConnectionManager


app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


manager = ConnectionManager()


market_prices = {
    "BTC": 100,
    "ETH": 80,
    "SOL": 60,
    "XRP": 40
}


market_state = "STABLE"

global_stress = 10



def evolve_market():

    global global_stress
    global market_state

    event_roll = random.random()


    # =========================
    # RANDOM MARKET EVENTS
    # =========================

    if event_roll < 0.02:

        market_state = "FLASH_CRASH"

        global_stress = 140

    elif event_roll < 0.08:

        market_state = "UNSTABLE"

        global_stress = 90

    elif event_roll < 0.2:

        market_state = "VOLATILE"

        global_stress = 60

    else:

        market_state = "STABLE"

        global_stress *= 0.95

        global_stress = max(global_stress, 10)


    # =========================
    # PRICE EVOLUTION
    # =========================

    for asset in market_prices:

        volatility = global_stress * 0.08

        movement = random.uniform(
            -volatility,
            volatility
        )

        market_prices[asset] += movement

        if market_prices[asset] < 5:
            market_prices[asset] = 5


    return market_prices



def generate_trades():

    trades = []

    trade_count = int(global_stress * 1.5)

    for i in range(trade_count):

        buyer = f"agent_{random.randint(1,120)}"

        seller = f"agent_{random.randint(1,120)}"

        asset = random.choice(
            list(market_prices.keys())
        )

        trades.append({

            "buyer_id": buyer,

            "seller_id": seller,

            "asset": asset,

            "quantity": round(
                random.uniform(1, 15),
                2
            ),

            "price": round(
                market_prices[asset],
                2
            )
        })

    return trades



def generate_arbitrage():

    arbitrage = []

    if global_stress > 50:

        count = random.randint(1, 5)

        for _ in range(count):

            arbitrage.append([

                random.choice([
                    "BTC",
                    "ETH",
                    "SOL",
                    "XRP"
                ]),

                random.choice([
                    "BTC",
                    "ETH",
                    "SOL",
                    "XRP"
                ]),

                random.choice([
                    "BTC",
                    "ETH",
                    "SOL",
                    "XRP"
                ])
            ])

    return arbitrage



@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):

    await manager.connect(websocket)

    try:

        while True:

            prices = evolve_market()

            trades = generate_trades()

            arbitrage = generate_arbitrage()

            payload = {

                "prices": prices,

                "trades": trades,

                "arbitrage": arbitrage,

                "market_state": market_state,

                "stress": global_stress
            }

            await manager.broadcast(payload)

            await asyncio.sleep(0.15)

    except:

        manager.disconnect(websocket)