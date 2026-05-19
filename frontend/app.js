const canvas = document.getElementById("marketCanvas")

const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

const centerX = canvas.width / 2
const centerY = canvas.height / 2

const socket = new WebSocket(
    "ws://127.0.0.1:8000/ws"
)



/*
========================================
MARKET STATE ENGINE
========================================
*/

let marketStress = 10

let volatility = 0

let liquidityPressure = 0

let arbitragePressure = 0

let marketState = "STABLE"

let reactorRotation = 0

let screenShake = 0



/*
========================================
AI SWARM
========================================
*/

const agents = []

const AGENT_COUNT = 140

for (let i = 0; i < AGENT_COUNT; i++) {

    agents.push({

        x: centerX + Math.random() * 500 - 250,

        y: centerY + Math.random() * 500 - 250,

        vx: (Math.random() - 0.5) * 2,

        vy: (Math.random() - 0.5) * 2,

        radius: Math.random() * 3 + 2,

        energy: Math.random() * 100,

        role: Math.random() > 0.5
            ? "PREDATOR"
            : "PREY",

        panic: 0
    })
}



/*
========================================
TRADES
========================================
*/

const trades = []



/*
========================================
ARBITRAGE WAVES
========================================
*/

const arbitrageWaves = []



/*
========================================
WEBSOCKET
========================================
*/

socket.onmessage = (event) => {

    const data = JSON.parse(event.data)

    volatility =
        data.trades.length * 0.8

    arbitragePressure =
        data.arbitrage.length * 18

    liquidityPressure =
        Math.random() * 20

    marketStress =
        volatility +
        arbitragePressure +
        liquidityPressure

    updateMarketState()

    createTrades(data.trades)

    createArbitrage(data.arbitrage)

    updateHUD(data)
}



/*
========================================
MARKET STATES
========================================
*/

function updateMarketState() {

    if (marketStress < 40) {

        marketState = "STABLE"

    }

    else if (marketStress < 80) {

        marketState = "VOLATILE"

    }

    else if (marketStress < 120) {

        marketState = "UNSTABLE"

    }

    else {

        marketState = "FLASH CRASH"

        screenShake = 20
    }
}



/*
========================================
HUD
========================================
*/

function updateHUD(data) {

    document.getElementById(
        "agentCount"
    ).innerText = AGENT_COUNT

    document.getElementById(
        "tradeRate"
    ).innerText = data.trades.length

    document.getElementById(
        "arbCount"
    ).innerText = data.arbitrage.length

    document.getElementById(
        "marketState"
    ).innerText = marketState
}



/*
========================================
CREATE TRADES
========================================
*/

function createTrades(serverTrades) {

    trades.length = 0

    serverTrades.forEach(() => {

        const a =
            agents[
                Math.floor(
                    Math.random() * agents.length
                )
            ]

        const b =
            agents[
                Math.floor(
                    Math.random() * agents.length
                )
            ]

        trades.push({

            x1: a.x,
            y1: a.y,

            x2: b.x,
            y2: b.y,

            life: 1
        })
    })
}



/*
========================================
ARBITRAGE
========================================
*/

function createArbitrage(arbs) {

    arbitrageWaves.length = 0

    arbs.forEach(() => {

        arbitrageWaves.push({

            radius:
                Math.random() * 300 + 100,

            pulse: 0
        })
    })
}



/*
========================================
BACKGROUND GRID
========================================
*/

function drawGrid() {

    ctx.strokeStyle =
        `rgba(0,255,255,${
            0.03 + marketStress * 0.0005
        })`

    for (let x = 0; x < canvas.width; x += 60) {

        ctx.beginPath()

        ctx.moveTo(x, 0)

        ctx.lineTo(x, canvas.height)

        ctx.stroke()
    }

    for (let y = 0; y < canvas.height; y += 60) {

        ctx.beginPath()

        ctx.moveTo(0, y)

        ctx.lineTo(canvas.width, y)

        ctx.stroke()
    }
}



/*
========================================
MARKET REACTOR
========================================
*/

function drawReactor() {

    reactorRotation +=
        0.002 +
        marketStress * 0.00005

    ctx.save()

    ctx.translate(centerX, centerY)

    ctx.rotate(reactorRotation)

    const ringCount =
        marketState === "FLASH CRASH"
        ? 12
        : 6

    for (let i = 0; i < ringCount; i++) {

        ctx.beginPath()

        ctx.arc(
            0,
            0,
            100 + i * 35,
            0,
            Math.PI * 1.5
        )

        let color = "cyan"

        if (marketState === "VOLATILE") {

            color = "orange"
        }

        if (
            marketState === "UNSTABLE"
        ) {

            color = "red"
        }

        if (
            marketState === "FLASH CRASH"
        ) {

            color = "#ff0033"
        }

        ctx.strokeStyle =
            `rgba(255,0,80,${
                0.12 + i * 0.01
            })`

        ctx.lineWidth = 2 + i * 0.3

        ctx.shadowBlur =
            20 + marketStress * 0.2

        ctx.shadowColor = color

        ctx.stroke()
    }

    ctx.restore()
}



/*
========================================
AI AGENTS
========================================
*/

function drawAgents() {

    agents.forEach(agent => {

        const dx = centerX - agent.x
        const dy = centerY - agent.y

        const dist =
            Math.sqrt(dx * dx + dy * dy)

        if (marketState === "STABLE") {

            agent.vx += dx * 0.0002
            agent.vy += dy * 0.0002
        }

        if (marketState === "VOLATILE") {

            agent.vx += dx * 0.0005
            agent.vy += dy * 0.0005
        }

        if (
            marketState === "UNSTABLE"
        ) {

            agent.vx += dx * 0.001
            agent.vy += dy * 0.001
        }

        if (
            marketState === "FLASH CRASH"
        ) {

            agent.vx +=
                (Math.random() - 0.5) * 0.8

            agent.vy +=
                (Math.random() - 0.5) * 0.8
        }

        agent.x += agent.vx
        agent.y += agent.vy

        if (agent.role === "PREDATOR") {

            ctx.fillStyle =
                marketState === "FLASH CRASH"
                ? "#ff0033"
                : "#00ffee"

        } else {

            ctx.fillStyle =
                marketState === "FLASH CRASH"
                ? "orange"
                : "#00ff88"
        }

        ctx.beginPath()

        ctx.arc(
            agent.x,
            agent.y,
            agent.radius +
            marketStress * 0.01,
            0,
            Math.PI * 2
        )

        ctx.shadowBlur =
            10 + marketStress * 0.2

        ctx.shadowColor = ctx.fillStyle

        ctx.fill()
    })
}



/*
========================================
TRADES
========================================
*/

function drawTrades() {

    trades.forEach(trade => {

        ctx.beginPath()

        ctx.moveTo(trade.x1, trade.y1)

        ctx.lineTo(trade.x2, trade.y2)

        ctx.strokeStyle =
            marketState === "FLASH CRASH"
            ? `rgba(255,0,0,${trade.life})`
            : `rgba(0,255,255,${trade.life})`

        ctx.lineWidth =
            1 + marketStress * 0.01

        ctx.shadowBlur =
            10 + marketStress * 0.2

        ctx.stroke()

        trade.life -= 0.015
    })
}



/*
========================================
ARBITRAGE WAVES
========================================
*/

function drawArbitrage() {

    arbitrageWaves.forEach(wave => {

        wave.pulse += 0.04

        ctx.beginPath()

        ctx.arc(
            centerX,
            centerY,

            wave.radius +
            Math.sin(wave.pulse) * 30,

            0,
            Math.PI * 2
        )

        ctx.strokeStyle =
            `rgba(255,0,120,${
                0.3 + Math.sin(wave.pulse) * 0.2
            })`

        ctx.lineWidth = 3

        ctx.shadowBlur = 40

        ctx.shadowColor = "#ff0055"

        ctx.stroke()
    })
}



/*
========================================
FLASH CRASH EFFECT
========================================
*/

function applyScreenShake() {

    if (screenShake > 0) {

        const dx =
            (Math.random() - 0.5)
            * screenShake

        const dy =
            (Math.random() - 0.5)
            * screenShake

        ctx.translate(dx, dy)

        screenShake *= 0.9
    }
}



/*
========================================
MAIN LOOP
========================================
*/

function animate() {

    ctx.setTransform(
        1,
        0,
        0,
        1,
        0,
        0
    )

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    )

    applyScreenShake()

    drawGrid()

    drawReactor()

    drawTrades()

    drawAgents()

    drawArbitrage()

    requestAnimationFrame(animate)
}

animate()