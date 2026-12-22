import { useEffect, useRef, useState } from 'react'
import { playCrunch } from '../lib/sound.js'
import Button from './Button.jsx'
import Dialog from './Dialog.jsx'
import GajabMascot from './GajabMascot.jsx'

const W = 800
const H = 520
const SECONDS = 30
const MILESTONE = 10
const BOWL = { width: 150, height: 62, y: H - 78 }
const SNACKS = ['chip', 'peanut', 'makhana', 'edamame', 'shot']

/** Turns the page's own snack drawings into images the canvas can draw. */
const loadSnack = (type) => {
  const image = new Image(80, 80)
  const { innerHTML } = document.getElementById(`snack-${type}`)
  image.src = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="80" height="80">${innerHTML}</svg>`)}`
  return image
}

const drawBowl = (ctx, x) => {
  ctx.beginPath()
  ctx.moveTo(x - BOWL.width / 2, BOWL.y)
  ctx.bezierCurveTo(x - 64, BOWL.y + 84, x + 64, BOWL.y + 84, x + BOWL.width / 2, BOWL.y)
  ctx.closePath()
  ctx.fillStyle = '#c14126'
  ctx.strokeStyle = '#14100e'
  ctx.lineWidth = 5
  ctx.lineJoin = 'round'
  ctx.fill()
  ctx.stroke()
}

/** Runs one round on a canvas. Returns a stop function. */
function runRound(canvas, { onCatch, onTick, onEnd }) {
  const ctx = canvas.getContext('2d')
  const images = SNACKS.map(loadSnack)
  const keys = new Set()
  let x = W / 2
  let falling = []
  let elapsed = 0
  let nextDrop = 0
  let last = performance.now()
  let frame

  const point = (e) => {
    const box = canvas.getBoundingClientRect()
    x = ((e.clientX - box.left) / box.width) * W
  }
  const key = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    e.type === 'keydown' ? keys.add(e.key) : keys.delete(e.key)
  }

  const loop = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000)
    last = now
    elapsed += dt
    x += ((keys.has('ArrowRight') ? 1 : 0) - (keys.has('ArrowLeft') ? 1 : 0)) * 620 * dt
    x = Math.min(W - BOWL.width / 2, Math.max(BOWL.width / 2, x))

    if (elapsed > nextDrop) {
      falling.push({ image: images[Math.floor(Math.random() * images.length)], x: 50 + Math.random() * (W - 100), y: -50, speed: 170 + elapsed * 5 + Math.random() * 70, turn: Math.random() * 6 })
      nextDrop = elapsed + 0.72 - elapsed * 0.009
    }

    ctx.clearRect(0, 0, W, H)
    falling = falling.filter((s) => {
      s.y += s.speed * dt
      if (s.y > BOWL.y - 12 && s.y < BOWL.y + 30 && Math.abs(s.x - x) < BOWL.width / 2) {
        onCatch()
        return false
      }
      ctx.save()
      ctx.translate(s.x, s.y)
      ctx.rotate(s.turn + s.y / 160)
      ctx.drawImage(s.image, -30, -30, 60, 60)
      ctx.restore()
      return s.y < H + 60
    })
    drawBowl(ctx, x)

    onTick(Math.max(0, Math.ceil(SECONDS - elapsed)))
    if (elapsed >= SECONDS) onEnd()
    else frame = requestAnimationFrame(loop)
  }

  canvas.addEventListener('pointermove', point)
  canvas.addEventListener('pointerdown', point)
  window.addEventListener('keydown', key)
  window.addEventListener('keyup', key)
  frame = requestAnimationFrame(loop)

  return () => {
    cancelAnimationFrame(frame)
    canvas.removeEventListener('pointermove', point)
    canvas.removeEventListener('pointerdown', point)
    window.removeEventListener('keydown', key)
    window.removeEventListener('keyup', key)
  }
}

export default function SnackGame({ onClose }) {
  const canvas = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(SECONDS)
  const milestone = Math.floor(score / MILESTONE)
  const cheering = milestone > 0 && score % MILESTONE < 4

  useEffect(() => {
    if (!playing) return
    return runRound(canvas.current, {
      onCatch: () => {
        setScore((s) => s + 1)
        playCrunch(4)
      },
      onTick: setTime,
      onEnd: () => setPlaying(false),
    })
  }, [playing])

  const start = () => {
    setScore(0)
    setTime(SECONDS)
    setPlaying(true)
  }

  return (
    <Dialog label="Catch the Crunch" onClose={onClose} className="theme-mustard page-colours">
      <div className="mx-auto flex min-h-full max-w-5xl flex-col items-center justify-center gap-4 px-4 py-14">
        <h2 className="shout text-center text-5xl text-rust lg:text-6xl">Catch the Crunch</h2>
        <div className="flex w-full items-end justify-between px-2 text-2xl font-extrabold tabular-nums">
          <p>Caught: {score}</p>
          <GajabMascot pose={cheering ? 'celebrate' : 'idle'} className="-mb-2 w-24 lg:w-28" />
          <p>Time: {time}</p>
        </div>
        <div className="relative w-full max-w-[calc((90dvh-19rem)*1.54)]">
          <canvas ref={canvas} width={W} height={H} className="inked block w-full touch-none rounded-[2rem_1.5rem_2.2rem_1.6rem] bg-cream" aria-label="Game area: move the bowl with your mouse, finger or arrow keys" role="img" />
          {!playing && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-4 text-center">
              <p className="font-display text-2xl lg:text-3xl">
                {time === 0 ? `You caught ${score}!` : 'Slide the bowl. Catch the snacks. 30 seconds.'}
              </p>
              <Button onClick={start}>{time === 0 ? 'Play again' : 'Start'}</Button>
              <p className="text-base">Use your mouse, finger or the arrow keys.</p>
            </div>
          )}
        </div>
        <p role="status" className="sr-only">{milestone > 0 ? `${milestone * MILESTONE} caught. GAJAB is celebrating!` : ''}</p>
      </div>
    </Dialog>
  )
}
