import { createStore } from './store.js'

/** Crunch mode: on from the start, and the visitor can switch it off. */
export const soundOn = createStore(true)

let audio

/**
 * Browsers keep a page silent until the visitor has clicked, tapped or pressed a
 * key on the site. This asks for sound straight away (allowed on most refreshes)
 * and again on the first interaction, whichever the browser accepts.
 */
export function prepareSound() {
  audio ??= new AudioContext()
  const unlock = () => audio.resume()
  unlock()
  const events = ['pointerdown', 'keydown']
  events.forEach((name) => window.addEventListener(name, unlock, { once: true }))
  return () => events.forEach((name) => window.removeEventListener(name, unlock))
}

export function toggleSound() {
  soundOn.set(!soundOn.get())
  playCrunch()
}

/** One burst of filtered noise: the building block of every sound here. */
function snap(at, { length, type = 'bandpass', frequency, volume }) {
  const buffer = audio.createBuffer(1, audio.sampleRate * length, audio.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length) ** 3
  const source = new AudioBufferSourceNode(audio, { buffer })
  source
    .connect(new BiquadFilterNode(audio, { type, frequency, Q: 0.8 }))
    .connect(new GainNode(audio, { gain: volume }))
    .connect(audio.destination)
  source.start(at)
}

const audible = () => soundOn.get() && audio?.state === 'running'

/** A light crunch: a handful of tiny snaps. */
export function playCrunch(snaps = 9) {
  if (!audible()) return
  for (let i = 0; i < snaps; i++) {
    snap(audio.currentTime + i * 0.022 + Math.random() * 0.018, {
      length: 0.02 + Math.random() * 0.04,
      frequency: 1400 + Math.random() * 3200,
      volume: 0.5 * (1 - i / (snaps * 1.4)),
    })
  }
}

/**
 * A thin chip snapping: a tight cluster of dry, bright cracks as the break races
 * across it, then a few loose crumbs. No low end and no tail, or it sounds like wood.
 * Each entry: [start in ms, length in ms, tone in Hz, volume].
 */
const CHIP_BREAK = [
  [0, 9, 5200, 1], [0, 16, 2600, 0.9], [7, 7, 6400, 0.7], [13, 12, 3400, 1], [21, 6, 7200, 0.6], [29, 10, 4300, 0.75],
  [44, 5, 5800, 0.35], [63, 7, 3900, 0.3], [88, 4, 6900, 0.22], [121, 5, 5100, 0.16], [168, 4, 7400, 0.1],
]

export function playBreak() {
  if (!audible()) return
  CHIP_BREAK.forEach(([start, length, frequency, volume]) =>
    // Slight variation keeps it from sounding like the same recording every time.
    snap(audio.currentTime + start / 1000, { length: length / 1000, frequency: frequency * (0.92 + Math.random() * 0.16), volume: volume * 1.15 }),
  )
}
