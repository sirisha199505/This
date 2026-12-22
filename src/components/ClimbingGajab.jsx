import { memo, useId } from 'react'
import { photos } from '../data/photos.js'

const W = 456
const H = 470
const SKIN = '#f7e7d8'
const SHADE = '#eccdb5'
const LINE = '#2a1210'
const CAPE = '#7a0d33'
const CAPE_SHADOW = '#5f0a20'

/**
 * The brand's climbing GAJAB, moved like a puppet. Each limb is the same photo
 * clipped to its outline (`clip`) and turned about its `joint`; `hole` is the area it
 * leaves empty in the body. `behind` limbs tuck under the body as they move, and
 * `patch` is plain colour that keeps a joint filled, or redraws what the photo lacks.
 */
const LIMBS = [
  {
    name: 'arm-far',
    joint: '374px 180px',
    behind: true,
    clip: 'M358 160L378 152L392 141L402 128L403 112L422 102L442 114L456 124V152L437 166L420 192L388 206L358 204Z',
    hole: 'M359 161L378 153L392 142L401 129V108L422 98L456 110V154L437 168L420 194L402 206L388 204L359 201Z',
    patch: <circle cx="374" cy="182" r="22" fill={SHADE} />,
  },
  {
    name: 'leg-back',
    joint: '322px 340px',
    behind: true,
    clip: 'M286 376H351L355 412L378 430V466H284V400Z',
    hole: 'M288 377L300 377L320 372L343 359L350 374L354 396L366 412L380 430V466H284V400Z',
    patch: <path d="M289 330V376L297 396H353L351 376V330Z" fill={SHADE} />,
  },
  {
    name: 'cape',
    joint: '275px 205px',
    clip: 'M0 372L20 300L120 246H238L262 226L283 203L270 250L246 280V322L270 372L280 404L190 424L80 400Z',
    hole: 'M0 372L20 300L120 246L228 250L250 236L262 232L252 262L234 284V326L256 372L262 404L190 424L80 400Z',
  },
  {
    name: 'leg-front',
    joint: '338px 326px',
    clip: 'M338 289L352 288L384 294L404 336L396 352L388 378L364 405L354 394L350 374L340 348A37 37 0 0 1 338 289Z',
    hole: 'M346 286L390 290L440 350V392L364 406L354 394L350 374L344 356Z',
    patch: (
      <>
        <path d="M380 296C393 312 403 332 410 349C426 348 437 357 436 368C435 373 431 375 426 377L382 396L372 350Z" fill={SKIN} />
        <path
          d="M383 296C394 313 403 332 410 349C426 348 437 357 436 368C435 373 431 375 426 377L376 397M394 358C398 353 404 350 411 349M400 383C399 378 398 375 399 372M417 375C416 370 415 368 416 365"
          fill="none"
          stroke={LINE}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },
  {
    name: 'arm-near',
    joint: '324px 234px',
    clip: 'M324 200L356 201L400 207L418 202L429 209L434 226L420 246L411 258L392 259V265L356 268L324 267A33 33 0 0 1 324 200Z',
    hole: 'M326 202L356 203L400 209L418 198H440V262L392 267L356 267L326 265Z',
  },
]

/** Seen only where a limb has swung away from the body. */
const Torso = () => (
  <>
    <path d="M200 262L262 222L290 200L276 290L240 300Z" fill={CAPE} />
    <path d="M234 284L256 300L286 378L262 398L236 360Z" fill={CAPE_SHADOW} />
    <path d="M318 206H366C372 232 372 262 368 292L400 330L352 380H318Z" fill={SKIN} />
    <path d="M366 206C372 232 372 262 368 290" fill="none" stroke={LINE} strokeWidth="2.6" />
  </>
)

/** Limbs swing with `--climb`, set by whoever moves him. */
function ClimbingGajab({ className = '', title }) {
  const id = useId()
  const image = <image href={photos.climber} width={W} height={H} />
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true }
  const limb = ({ name, joint, behind, patch }) => (
    <g key={name} className={`limb limb-${name}`} style={{ transformOrigin: joint }}>
      {behind && patch}
      <g clipPath={`url(#${id + name})`}>{image}</g>
      {!behind && patch}
    </g>
  )

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`climber overflow-visible ${className}`} {...a11y}>
      <clipPath id={`${id}body`}>
        <path clipRule="evenodd" d={`M0 0H${W}V${H}H0Z${LIMBS.map((l) => l.hole).join('')}`} />
      </clipPath>
      {LIMBS.map(({ name, clip }) => (
        <clipPath key={name} id={id + name}>
          <path d={clip} />
        </clipPath>
      ))}
      {LIMBS.filter((l) => l.behind).map(limb)}
      <Torso />
      <g clipPath={`url(#${id}body)`}>{image}</g>
      {LIMBS.filter((l) => !l.behind).map(limb)}
    </svg>
  )
}

export default memo(ClimbingGajab)
