function drawConnection(x1, y1, x2, y2) {

    const canvas = document.getElementById("marketCanvas")

    const ctx = canvas.getContext("2d")

    ctx.beginPath()

    ctx.moveTo(x1, y1)

    ctx.lineTo(x2, y2)

    ctx.strokeStyle = "rgba(0,255,255,0.2)"

    ctx.lineWidth = 1

    ctx.stroke()
}