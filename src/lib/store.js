import { useSyncExternalStore } from 'react'

/** A minimal shared value. Components re-render only when the value changes. */
export function createStore(initial) {
  let value = initial
  const listeners = new Set()
  return {
    get: () => value,
    getInitial: () => initial,
    set(next) {
      if (Object.is(next, value)) return
      value = next
      listeners.forEach((fn) => fn())
    },
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
  }
}

export const useStore = (store) => useSyncExternalStore(store.subscribe, store.get, store.getInitial)
