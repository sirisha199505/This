import { createStore } from './store.js'

/** Counts intro plays. It plays on every page load; bumping this plays it again. */
export const introRun = createStore(0)
export const replayIntro = () => introRun.set(introRun.get() + 1)
