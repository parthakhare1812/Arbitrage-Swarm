function renderOrderBook(prices) {

    const container = document.getElementById(
        "orderBook"
    )

    container.innerHTML = ""

    Object.keys(prices).forEach(asset => {

        const row = document.createElement("div")

        row.className = "order-row"

        row.innerHTML = `
            <span>${asset}</span>
            <span>$${prices[asset].toFixed(2)}</span>
        `

        container.appendChild(row)
    })
}

function renderTrades(trades) {

    const container = document.getElementById(
        "tradeContainer"
    )

    container.innerHTML = ""

    trades.forEach(trade => {

        const div = document.createElement("div")

        div.className = "trade"

        div.innerHTML = `
            <div><b>${trade.asset}</b></div>

            <div>Buyer: ${trade.buyer_id}</div>

            <div>Seller: ${trade.seller_id}</div>

            <div>Qty: ${trade.quantity.toFixed(2)}</div>

            <div>Price: $${trade.price.toFixed(2)}</div>
        `

        container.appendChild(div)
    })
}