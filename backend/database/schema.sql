CREATE TABLE IF NOT EXISTS trades (
    id INTEGER PRIMARY KEY AUTOINCREMENT,

    buyer_id TEXT,
    seller_id TEXT,

    asset TEXT,

    quantity REAL,
    price REAL,

    timestamp TEXT
);