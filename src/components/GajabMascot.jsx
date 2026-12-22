import { memo } from 'react'

/**
 * GAJAB, rigged from the original brand artwork: every outline below was traced
 * over the supplied drawing so proportions and colours match. The hands-on-hips
 * arms are original; the raised arm is an added part so he can wave and climb.
 *
 * Pure: what he does is decided entirely by `pose`. Motion lives in mascot.css.
 */
const SKIN = '#ecdac9'
const SHADE = '#cbb8a8'
const INK = '#0f0f0f'
const CAPE = '#70043c'
const LINING = '#ffc44b'
const FRAME = '#2b352a'

/** Which arm drawing each pose uses: [his right arm, his left arm]. */
const ARMS = {
  idle: ['hip', 'hip'],
  wave: ['hip', 'up'],
  point: ['up', 'hip'],
  hold: ['hip', 'up'],
  climb: ['up', 'up'],
  celebrate: ['up', 'up'],
  jump: ['up', 'up'],
  walk: ['hip', 'hip'],
}

const Line = (props) => <path fill="none" stroke={INK} strokeWidth="2.4" {...props} />
const Shade = (props) => <path fill="none" stroke={SHADE} strokeWidth="4" {...props} />

const HipArmLeft = () => (
  <g>
    <path
      fill={SKIN}
      d="M176 207C160 212 145 200 125 196C85 193 68 225 65 240C66 252 70 258 75 263C88 276 100 283 116 290C108 291 107 298 114 302C122 306 135 306 140 302C150 296 152 288 151 278C150 268 143 262 140 261C134 257 130 250 126 244L141 231L152 214Z"
    />
    <Line d="M176 207C160 212 145 200 125 196C85 193 68 225 65 240C66 252 70 258 75 263C88 276 100 283 116 290C108 291 107 298 114 302C122 306 135 306 140 302C150 296 152 288 151 278C150 268 143 262 140 261C130 256 127 246 111 234" />
    <Line d="M126 244C132 242 138 236 141 231L140 261M116 290L122 297" />
  </g>
)

const HipArmRight = () => (
  <g>
    <path
      fill={SKIN}
      d="M251 204C262 192 278 187 292 190C310 200 333 215 341 236C338 250 325 262 318 270C308 278 300 282 296 285C297 292 292 297 285 301C276 304 262 300 256 290C252 275 255 260 265 257L267 261L278 238L272 234L268 206Z"
    />
    <Line d="M251 204C262 192 278 187 292 190C310 200 333 215 341 236C338 250 325 262 318 270C308 278 300 282 296 285C297 292 292 297 285 301C276 304 262 300 256 290C252 275 255 260 265 257C272 236 273 222 268 206" />
    <Line d="M284 236C278 243 272 252 267 261M272 234L278 238M296 285C291 286 287 290 285 294" />
  </g>
)

const RaisedArm = () => (
  <g>
    <path
      fill={SKIN}
      d="M150 206C140 222 124 236 106 236C80 234 62 212 52 190C46 178 42 170 38 163C27 163 20 153 24 144C28 135 36 137 38 140C40 130 54 128 58 137C66 134 72 142 68 151C68 156 66 158 65 160C72 174 84 190 104 196C120 198 140 198 150 206Z"
    />
    <Line d="M140 219C130 230 119 236 106 236C80 234 62 212 52 190C46 178 42 170 38 163C27 163 20 153 24 144C28 135 36 137 38 140C40 130 54 128 58 137C66 134 72 142 68 151C68 156 66 158 65 160C72 174 84 190 104 196C116 198 128 198 138 200" />
    <Line d="M38 140C38 146 40 149 43 151M58 137C56 142 56 146 57 149" />
  </g>
)

const SnackPacket = () => (
  <g transform="translate(12 78) rotate(-12)">
    <path fill="#c14126" stroke={INK} strokeWidth="2.4" d="M0 0L6 4L12 0L18 4L24 0L30 4L36 0L42 4L48 0L46 62L42 58L36 62L30 58L24 62L18 58L12 62L6 58L2 62Z" />
    <path fill="#f8c13b" stroke={INK} strokeWidth="2" d="M10 34C8 22 22 16 32 20C42 25 38 40 28 44C20 46 12 44 10 34Z" />
  </g>
)

const Arm = ({ side, kind, packet }) => {
  if (kind === 'hip') return side === 'left' ? <HipArmLeft /> : <HipArmRight />
  const arm = (
    <g className={`gj-arm gj-arm-${side}`}>
      {packet && <SnackPacket />}
      <RaisedArm />
    </g>
  )
  return side === 'left' ? arm : <g transform="translate(402 0) scale(-1 1)">{arm}</g>
}

const Eye = ({ cx, cy, rx, ry, px, py, prx, pry }) => (
  <g data-part="glasses">
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#f6f3f1" stroke={INK} strokeWidth="1.6" />
    <ellipse className="gj-pupil" cx={px} cy={py} rx={prx} ry={pry} fill="#000" />
    <ellipse className="gj-lid" cx={cx} cy={cy} rx={rx + 0.8} ry={ry + 0.8} fill={SKIN} stroke={INK} strokeWidth="1.6" />
  </g>
)

function GajabMascot({ pose = 'idle', className = '', title, svgRef }) {
  const [left, right] = ARMS[pose] ?? ARMS.idle
  const a11y = title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true }

  return (
    <svg
      ref={svgRef}
      viewBox="-10 -4 410 400"
      className={`gajab ${className}`}
      data-pose={pose}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11y}
    >
      <g className="gj-all">
        <g className="gj-cape" data-part="cape">
          <path
            fill={LINING}
            stroke={INK}
            strokeWidth="2.4"
            d="M76 246L46 344C60 332 76 345 86 350C96 355 102 355 108 354L186 355L220 346L283 332C300 326 314 331 321 340L316 256L280 210L100 210Z"
          />
          <path
            fill={CAPE}
            stroke={INK}
            strokeWidth="2.4"
            d="M135 152C124 165 112 168 100 168C82 178 76 194 70 208C62 238 50 260 34 278C18 294 10 306 9 330C9 352 20 360 46 373C43 360 44 350 45 343C46 310 58 282 72 260L100 215L280 215L309 278C322 290 322 310 320 340C321 350 318 360 314 368C325 357 342 352 354 334C352 312 340 285 328 260L312 200C309 188 306 183 299 177C288 172 279 165 271 154Z"
          />
          <Line d="M100 168C92 176 80 192 72 208" strokeWidth="1.8" />
        </g>

        <path className="gj-tail" data-part="tail" fill={SHADE} stroke={INK} strokeWidth="2.4" d="M52 308C62 322 78 331 92 325C104 320 110 310 118 303L134 308C126 322 104 334 84 335C68 334 60 322 52 308Z" />
        {/* The tail is thin, so an invisible, fatter copy makes it easy to tap. */}
        <path data-part="tail" fill="none" stroke="transparent" strokeWidth="24" d="M58 314C66 326 80 332 94 328C104 324 110 316 118 308" />

        <g className="gj-leg gj-leg-left" data-part="feet">
          <path fill={SKIN} stroke={INK} strokeWidth="2.4" d="M134 300C130 325 119 334 115 352C100 360 95 368 97 376C100 384 106 384 110 383C118 385 128 385 138 385C152 386 165 386 172 375C179 366 181 350 192 305" />
          <Shade d="M108 380C104 372 108 364 114 361M134 380C131 374 134 368 138 366" />
          <Line d="M110 383C107 373 110 365 118 361M138 385C133 377 136 369 142 366" />
          <Line d="M121 353C130 349 142 350 151 353" strokeWidth="1.6" />
        </g>
        <g className="gj-leg gj-leg-right" data-part="feet">
          <path fill={SKIN} stroke={INK} strokeWidth="2.4" d="M215 305C220 330 223 347 232 368C238 380 245 383 253 383C262 383 264 380 268 382C278 384 284 383 289 379C297 382 303 376 302 368C300 357 292 350 286 347C284 330 279 318 270 298" />
          <Shade d="M260 364C268 369 270 377 266 381M285 359C292 364 293 374 289 379" />
          <Line d="M257 365C266 368 267 376 262 382M282 359C290 364 291 372 288 379" />
          <Line d="M260 353C268 349 277 348 286 348" strokeWidth="1.6" />
        </g>

        <path data-part="tummy" fill={SKIN} d="M120 204C134 197 155 210 176 207L252 203C262 198 276 200 284 210C278 235 262 250 266 270C266 285 268 296 271 306L216 311C208 313 199 313 191 311L133 306C142 298 150 290 150 278L140 261L141 231Z" />
        <Line d="M191 310C199 313 208 313 215 309" />
        {left === 'up' && <Line d="M120 214C136 226 142 246 146 270C149 286 140 298 134 304" />}
        {right === 'up' && <Line d="M283 214C270 226 262 246 264 268C264 284 267 294 270 300" />}

        {left === 'hip' && <Arm side="left" kind="hip" />}
        {right === 'hip' && <Arm side="right" kind="hip" />}

        <path fill={LINING} stroke={INK} strokeWidth="2.4" d="M181 190C174 200 174 210 182 215C190 218 196 216 201 214Z" />

        <g className="gj-head">
          <g className="gj-ear gj-ear-left" data-part="ear">
            <path fill={SKIN} stroke={INK} strokeWidth="2.6" d="M154 60C140 45 115 38 90 32C75 28 60 25 45 26C38 27 36 32 40 38C50 60 58 90 61 110C64 140 75 165 100 167C115 169 128 160 137 151" />
            <Shade d="M78 35C104 42 128 54 145 69" strokeWidth="6" />
            <Line d="M94 42C112 48 130 60 147 72" strokeWidth="1.6" />
          </g>
          <g className="gj-ear gj-ear-right" data-part="ear">
            <path fill={SKIN} stroke={INK} strokeWidth="2.6" d="M242 60C243 45 260 37 290 27C310 20 325 13 337 12C342 12 343 17 340 24C332 50 332 90 328 112C322 140 312 155 285 156C278 156 274 155 270 152" />
            <Shade d="M254 68C262 50 282 34 318 20" strokeWidth="6" />
            <Line d="M256 76C264 58 280 42 298 35" />
          </g>

          <path fill={SKIN} d="M149 70C158 58 172 48 194 47C190 38 182 33 173 27C168 22 185 22 195 28C207 35 210 45 215 46C220 45 222 38 228 34C226 42 226 48 228 50C240 59 246 62 258 87C269 118 269 135 261 150L246 172L170 177C158 177 145 168 135 154C126 140 124 100 149 70Z" />
          <Line d="M149 70C158 58 172 48 194 47C190 38 182 33 173 27C168 22 185 22 195 28C207 35 210 45 215 46C220 45 222 38 228 34C226 42 226 48 228 50C240 59 246 62 258 87C269 118 269 135 261 150L247 170" />
          <Line d="M128 124C127 140 130 148 135 154C145 168 158 177 170 177" />
          <Line d="M174 70C179 60 187 59 194 65M226 74C228 62 236 62 243 78" />
          <Shade d="M157 151C155 162 162 170 167 173" />

          <Eye cx={171} cy={110} rx={16} ry={23} px={179} py={114} prx={7.5} pry={12} />
          <Eye cx={238} cy={118} rx={12.5} ry={19.5} px={230.5} py={121.5} prx={6.5} pry={11} />

          <path
            data-part="glasses"
            fill={FRAME}
            fillRule="evenodd"
            stroke={INK}
            strokeWidth="1.6"
            d="M131 88C136 78 150 75 165 75C185 76 200 80 203 92C205 98 204 104 204 109L215 109C215 95 222 87 235 86C252 85 275 92 283 100C287 105 287 109 289 110C292 113 291 120 288 124L285 123C282 135 276 148 272 155C265 160 250 160 243 156C230 150 213 138 213 120L204 120C200 135 195 142 187 145C170 149 150 148 140 143C130 135 127 120 127 108C127 100 128 92 131 88ZM136 100C135 115 137 130 144 136C150 140 170 142 183 138C194 135 196 112 196 97C196 86 180 83 160 82.5C143 83 136 88 136 100ZM222 112C221 128 226 140 250 150C258 151 266 150 270 142C277 125 281 112 278 106C272 99 255 96 240 95C230 94 223 98 222 112Z"
          />

          <g className="gj-trunk" data-part="trunk">
            <path fill={SKIN} d="M201 131C218 131 228 141 236 151C245 163 250 178 251 205C251 225 240 245 228 264C236 266 236 280 225 282C218 284 213 279 211 277C205 282 195 278 195 270C195 262 203 260 208 261C213 250 213 235 200 214C188 196 168 176 164 157L166 150C180 151 196 146 201 131Z" />
            <Shade d="M210 195C216 188 230 188 237 197M218 209C225 205 233 206 238 211" strokeWidth="3.4" />
            <Line d="M201 131C218 131 228 141 236 151C245 163 250 178 251 205C251 225 240 245 228 264C236 266 236 280 225 282C218 284 213 279 211 277C205 282 195 278 195 270C195 262 203 260 208 261C213 250 213 235 200 214C188 196 168 176 164 157L165 154" strokeWidth="2.8" />
            <Line d="M206 269C207 274 214 274 215 271M211 277L209 274" />
          </g>
          <Line d="M158 149C156 155 160 158 164 159" strokeWidth="2.8" />
        </g>

        {left === 'up' && <Arm side="left" kind="up" />}
        {right === 'up' && <Arm side="right" kind="up" packet={pose === 'hold'} />}
      </g>
    </svg>
  )
}

export default memo(GajabMascot)
