import { useEffect, useState } from 'react'

/** Says one line at a time with quiet gaps, and only while `active`. */
export function useSpeech(lines, active, { first = 1500, show = 3600, gap = 6000 } = {}) {
  const [index, setIndex] = useState(-1)
  useEffect(() => {
    if (!active) return
    let i = 0
    let timer
    const speak = () => {
      setIndex(i++ % lines.length)
      timer = setTimeout(() => {
        setIndex(-1)
        timer = setTimeout(speak, gap)
      }, show)
    }
    timer = setTimeout(speak, first)
    return () => {
      clearTimeout(timer)
      setIndex(-1)
    }
  }, [lines, active, first, show, gap])
  return lines[index] ?? null
}
