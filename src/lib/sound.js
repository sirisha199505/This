import { createStore } from './store.js'

/** Crunch mode: on from the start, and the visitor can switch it off. */
export const soundOn = createStore(true)

let audio
/** True when the chip broke while the browser was still blocking sound. */
let owedBreak = false

/** Asks the browser for sound. Resolves once it has answered; only a real tap, click or key gets a yes at first. */
export function unlockSound() {
  audio ??= new AudioContext()
  // Some browsers leave the request hanging instead of refusing it.
  return Promise.race([audio.resume(), new Promise((done) => setTimeout(done, 250))]).catch(() => {})
}

/** True when the visitor wants sound but the browser is still waiting for a tap. */
export const soundIsBlocked = () => soundOn.get() && audio?.state !== 'running'

/**
 * Tries straight away (desktop browsers often allow it on a refresh), then on every
 * interaction until it works. Touch screens only count the end of a touch. If the chip
 * already broke in silence, its crack is heard on that first tap instead.
 */
const GESTURES = ['pointerup', 'touchend', 'click', 'keydown']
export function prepareSound() {
  const stop = () => GESTURES.forEach((name) => window.removeEventListener(name, unlock))
  const unlock = () =>
    unlockSound().then(() => {
      if (audio.state !== 'running') return
      stop()
      wakeSpeakers()
      if (owedBreak) playBreak()
    })
  GESTURES.forEach((name) => window.addEventListener(name, unlock))
  unlock()
  return stop
}

/**
 * Bluetooth and laptop speakers doze off and swallow the first moment of a sound, which
 * can be a whole chip crack. An inaudible hum for a few seconds has them awake in time.
 */
export function wakeSpeakers() {
  if (!audible()) return
  const hum = new OscillatorNode(audio, { frequency: 30 })
  hum.connect(new GainNode(audio, { gain: 0.001 })).connect(audio.destination)
  hum.start()
  hum.stop(audio.currentTime + 12)
}

export function toggleSound() {
  soundOn.set(!soundOn.get())
  unlockSound().then(() => playCrunch())
}

/** One burst of filtered noise: every crunch, whoosh and thud. `to` slides its tone. */
function snap(at, { length, type = 'bandpass', frequency, to = frequency, volume }, output = audio.destination) {
  const buffer = audio.createBuffer(1, audio.sampleRate * length, audio.sampleRate)
  const samples = buffer.getChannelData(0)
  for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * (1 - i / samples.length) ** 3
  const source = new AudioBufferSourceNode(audio, { buffer })
  const filter = new BiquadFilterNode(audio, { type, frequency, Q: 0.8 })
  filter.frequency.setValueAtTime(frequency, at)
  filter.frequency.exponentialRampToValueAtTime(to, at + length)
  source.connect(filter).connect(new GainNode(audio, { gain: volume })).connect(output)
  source.start(at)
}

/** One musical note that slides from `frequency` to `to`, with an optional wobble in Hz. */
function note(at, { length, wave = 'sine', frequency, to = frequency, volume, wobble = 0 }, output) {
  const source = new OscillatorNode(audio, { type: wave, frequency })
  source.frequency.setValueAtTime(frequency, at)
  source.frequency.exponentialRampToValueAtTime(to, at + length * 0.6)
  if (wobble) {
    const shake = new OscillatorNode(audio, { frequency: 24 })
    shake.connect(new GainNode(audio, { gain: wobble })).connect(source.frequency)
    shake.start(at)
    shake.stop(at + length)
  }
  const level = new GainNode(audio, { gain: 0 })
  level.gain.setValueAtTime(0, at)
  level.gain.linearRampToValueAtTime(volume, at + 0.012)
  level.gain.exponentialRampToValueAtTime(0.001, at + length)
  source.connect(level).connect(output)
  source.start(at)
  source.stop(at + length)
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
  // The halves pull apart and crumbs scatter.
  [240, 9, 4600, 0.5], [278, 6, 6200, 0.38], [325, 10, 3700, 0.42], [372, 5, 6800, 0.28], [425, 7, 5000, 0.22], [490, 4, 7000, 0.12],
]

export function playBreak() {
  owedBreak = soundOn.get() && !audible()
  if (!audible()) return
  // A small tick in the hand on phones that can; browsers allow it only after a tap.
  if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.([18, 30, 12])
  CHIP_BREAK.forEach(([start, length, frequency, volume]) =>
    // Slight variation keeps it from sounding like the same recording every time.
    snap(audio.currentTime + start / 1000, { length: length / 1000, frequency: frequency * (0.92 + Math.random() * 0.16), volume: volume * 1.15 }),
  )
}

/** GAJAB's sounds, one per trick in content.js. `start` is in seconds; entries with `noise` are bursts, the rest are notes. */
const flap = { noise: true, type: 'lowpass', frequency: 1100, to: 350, length: 0.15, volume: 1.1 }
const stomp = { frequency: 170, to: 60, length: 0.24, volume: 0.8 }
const thud = { noise: true, type: 'lowpass', frequency: 700, length: 0.09, volume: 0.8 }
const GAJAB_SOUNDS = {
  // "Hel-lo!"
  wave: [{ start: 0, wave: 'triangle', frequency: 523, length: 0.2, volume: 0.4 }, { start: 0.15, wave: 'triangle', frequency: 784, length: 0.4, volume: 0.4 }],
  // Two tiny pops, one per blink.
  blink: [{ start: 0, frequency: 420, to: 1100, length: 0.08, volume: 0.5 }, { start: 0.28, frequency: 420, to: 1100, length: 0.08, volume: 0.5 }],
  // A little fanfare.
  celebrate: [523, 659, 784, 1047].map((frequency, i) => ({ start: i * 0.1, wave: 'triangle', frequency, length: i === 3 ? 0.6 : 0.18, volume: 0.4 })),
  // Big soft ears flapping.
  ear: [0, 0.2, 0.4, 0.6].map((start) => ({ ...flap, start })),
  // An elephant's trumpet: short toot, long toot.
  trunk: [
    { start: 0, wave: 'sawtooth', frequency: 330, to: 480, length: 0.18, volume: 0.22, wobble: 20 },
    { start: 0.17, wave: 'sawtooth', frequency: 440, to: 700, length: 0.7, volume: 0.26, wobble: 35 },
  ],
  // Ting-ting on the lenses.
  glasses: [0, 0.16].flatMap((start) => [{ start, frequency: 2093, length: 0.5, volume: 0.3 }, { start, frequency: 3322, length: 0.3, volume: 0.14 }]),
  // Whoosh, and up he goes.
  cape: [{ start: 0, noise: true, frequency: 350, to: 2600, length: 0.7, volume: 1.6 }, { start: 0.05, frequency: 260, to: 900, length: 0.6, volume: 0.2 }],
  // A bouncy belly.
  tummy: [0, 0.17, 0.31].map((start, i) => ({ start, frequency: 190 + i * 40, to: 380 + i * 60, length: 0.2, volume: 0.7 - i * 0.18, wobble: 25 })),
  // Heavy feet: left, right.
  feet: [0, 0.4].flatMap((start) => [{ ...stomp, start }, { ...thud, start }]),
  // A cheeky squeak.
  tail: [{ start: 0, frequency: 700, to: 1500, length: 0.14, volume: 0.35 }, { start: 0.13, frequency: 1500, to: 850, length: 0.2, volume: 0.35 }],
}

let speaking
export function playGajab(trick) {
  if (!audible()) return
  // A new tap cuts the last sound short, so quick tapping never piles up.
  speaking?.gain.setTargetAtTime(0, audio.currentTime, 0.015)
  speaking = new GainNode(audio, { gain: 0.8 })
  speaking.connect(audio.destination)
  GAJAB_SOUNDS[trick]?.forEach(({ start, noise, ...sound }) => (noise ? snap : note)(audio.currentTime + 0.01 + start, sound, speaking))
}
