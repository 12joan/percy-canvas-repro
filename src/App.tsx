function App() {
  return (
    <>
      <p>200px CSS width canvas with 400px DOM width in 200px container:</p>
      <div style={{ width: 200 }}>
        <canvas ref={initCanvas} width={400} height={200} style={{ width: 200, height: 100 }} />
      </div>

      <p>300px CSS width canvas with 600px DOM width in 200px container:</p>
      <div style={{ width: 200 }}>
        <canvas ref={initCanvas} width={600} height={200} style={{ width: 300, height: 100 }} />
      </div>
    </>
  )
}

function initCanvas(canvas: HTMLCanvasElement | null) {
  if (!canvas) return

  const { width, height } = canvas
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  ctx.fillStyle = 'blue'
  ctx.fillRect(0, 0, width, height)

  ctx.fillStyle = 'orange'
  ctx.fillRect(0, 0, 400, height)
}

export default App
