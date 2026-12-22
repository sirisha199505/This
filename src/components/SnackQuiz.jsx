import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { useState } from 'react'
import { quiz } from '../data/content.js'
import { getCategory } from '../data/products.js'
import { playCrunch } from '../lib/sound.js'
import Button from './Button.jsx'
import Dialog from './Dialog.jsx'
import GajabMascot from './GajabMascot.jsx'

/** Most-picked category wins; on a tie, the earliest pick does. */
const winner = (picks) =>
  picks.reduce((best, id) => {
    const count = (x) => picks.filter((p) => p === x).length
    return count(id) > count(best) ? id : best
  }, picks[0])

export default function SnackQuiz({ onClose }) {
  const [picks, setPicks] = useState([])
  const question = quiz.questions[picks.length]
  const category = question ? null : getCategory(winner(picks))
  const result = category && quiz.results[category.id]

  return (
    <Dialog label="Snack personality quiz" onClose={onClose} className="theme-mustard page-colours">
      <div className="grid min-h-full place-items-center px-6 py-14 text-center" aria-live="polite">
        <AnimatePresence mode="wait">
          <m.div key={picks.length} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.2 }} className="w-full max-w-2xl">
            {question ? (
              <>
                <p className="font-extrabold">Question {picks.length + 1} of {quiz.questions.length}</p>
                <h2 className="mb-8 mt-2 font-display text-4xl leading-tight lg:text-5xl">{question.text}</h2>
                <div className="grid gap-4">
                  {question.answers.map((a) => (
                    <Button
                      key={a.text}
                      look="cream"
                      className="min-h-16 text-xl"
                      onClick={() => {
                        playCrunch(4)
                        setPicks([...picks, a.category])
                      }}
                    >
                      {a.text}
                    </Button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <GajabMascot pose="celebrate" className="mx-auto w-48 lg:w-60" />
                <h2 className="shout mt-6 text-6xl text-rust">{result.title}</h2>
                <p className="mb-6 mt-3 text-xl">{result.text} We think you’d enjoy {category.name}.</p>
                <Button onClick={() => setPicks([])}>Play again</Button>
                <p className="mt-6 text-base">Just for fun, based on taste. Not dietary advice.</p>
              </>
            )}
          </m.div>
        </AnimatePresence>
      </div>
    </Dialog>
  )
}
