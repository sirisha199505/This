import { photos } from '../data/photos.js'

/**
 * Hand-drawn snack illustrations in GAJAB's ink-and-flat-colour style.
 * SnackSprite is rendered once; every Snack is a lightweight reference to it.
 */
const ink = { stroke: '#14100e', strokeWidth: 4, strokeLinejoin: 'round', strokeLinecap: 'round' }

export const SnackSprite = () => (
  <svg width="0" height="0" className="absolute" aria-hidden="true">
    <symbol id="snack-chip" viewBox="0 0 100 100">
      <path {...ink} fill="#8f3a12" d="M10 60C2 38 26 12 54 10C82 8 98 28 94 50C90 72 70 78 54 86C36 95 16 82 10 60Z" />
      <path fill="#f8c13b" d="M15 55C10 36 30 16 55 14C79 12 93 29 89 47C85 65 67 70 52 78C36 86 20 74 15 55Z" />
      <path fill="none" stroke="#fdf0d0" strokeWidth="4" strokeLinecap="round" d="M28 40C34 30 44 24 54 23" />
      <path fill="#8f3a12" d="M42 48l6-3 1 6zM66 38l6 1-3 5zM56 62l6-4 1 6zM34 62l5-1-1 5zM74 54l4-3 1 5z" />
    </symbol>
    <symbol id="snack-peanut" viewBox="0 0 100 100">
      <path {...ink} fill="#e0a458" d="M22 20C38 6 58 16 58 34C58 44 66 46 76 50C94 58 94 82 78 90C60 98 44 86 44 70C44 60 36 58 26 52C12 44 10 30 22 20Z" />
      <path fill="none" stroke="#8f5a22" strokeWidth="3" strokeLinecap="round" d="M26 28l6 6M38 24l4 8M30 42l8 2M58 62l8 4M72 62l4 8M60 78l8-2" />
    </symbol>
    <symbol id="snack-makhana" viewBox="0 0 100 100">
      <path {...ink} fill="#fdf0d0" d="M20 36C22 16 44 8 58 16C76 10 94 28 88 46C98 62 84 86 66 84C54 96 30 92 26 76C8 72 6 48 20 36Z" />
      <path fill="none" stroke="#c98a3a" strokeWidth="4" strokeLinecap="round" d="M36 36C42 28 52 28 58 34M66 56C70 62 66 70 58 70M34 58C34 64 38 68 42 68" />
      <circle cx="52" cy="50" r="4" fill="#8f3a12" />
    </symbol>
    <symbol id="snack-edamame" viewBox="0 0 100 100">
      <path {...ink} fill="#7d9a4a" d="M8 74C10 44 40 14 90 14C94 44 66 84 30 90C16 92 8 86 8 74Z" />
      <circle cx="30" cy="68" r="12" fill="#b5cc77" />
      <circle cx="50" cy="51" r="12" fill="#b5cc77" />
      <circle cx="69" cy="35" r="10" fill="#b5cc77" />
    </symbol>
    <symbol id="snack-shot" viewBox="0 0 100 100">
      <circle {...ink} cx="50" cy="50" r="38" fill="#a4552b" />
      <path fill="none" stroke="#f0b97a" strokeWidth="5" strokeLinecap="round" d="M26 42C30 30 40 24 50 24" />
      <path fill="#62230c" d="M50 46l6-2 0 6zM64 58l6-1-2 6zM42 66l6-2-1 6zM66 38l5 0-3 4zM34 54l4-2 0 5z" />
    </symbol>
    <symbol id="snack-seed" viewBox="0 0 100 100">
      <path {...ink} fill="#c9b07a" d="M50 6C76 30 82 62 66 84C58 96 42 96 34 84C18 62 24 30 50 6Z" />
      <path fill="none" stroke="#fdf0d0" strokeWidth="4" strokeLinecap="round" d="M42 34C36 48 36 60 40 70" />
    </symbol>
    <symbol id="snack-nut" viewBox="0 0 100 100">
      <path {...ink} fill="#b8642c" d="M16 78C6 50 36 12 82 12C96 46 74 90 38 92C26 92 19 87 16 78Z" />
      <path fill="none" stroke="#7a3a12" strokeWidth="4" strokeLinecap="round" d="M30 78C34 56 48 36 70 24M46 80C52 64 62 48 76 38" />
    </symbol>
    <symbol id="snack-leaf" viewBox="0 0 100 100">
      <path {...ink} fill="#7d9a4a" d="M12 88C6 40 40 8 90 10C94 60 64 94 12 88Z" />
      <path fill="none" stroke="#2b352a" strokeWidth="4" strokeLinecap="round" d="M14 86C34 62 52 44 74 28M40 60L40 42M54 46L70 48" />
    </symbol>
  </svg>
)

export const Snack = ({ type, className, style }) => (
  <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
    <use href={`#snack-${type}`} />
  </svg>
)

/** Scattered drifting snacks; uses the brand photo of a snack when there is one. `items`: [type, left %, top %, size in px, mouse depth]. */
export const FloatingIngredients = ({ items, className = '' }) => (
  <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
    {items.map(([type, left, top, size, depth = 30], i) => (
      <div key={i} data-depth={depth} className="absolute" style={{ left: `${left}%`, top: `${top}%`, width: size }}>
        <div className="drift" style={{ animationDelay: `${-1.3 * i}s`, animationDuration: `${5 + (i % 4)}s` }}>
          {photos[type] ? (
            <img src={photos[type]} alt="" className="w-full" />
          ) : (
            <Snack type={type} style={{ transform: `rotate(${(i * 67) % 360}deg)` }} />
          )}
        </div>
      </div>
    ))}
  </div>
)
