import sqlite3


connection = sqlite3.connect(
    "exchange.db",
    check_same_thread=False
)

cursor = connection.cursor()


with open("database/schema.sql") as file:
    cursor.executescript(file.read())

connection.commit()