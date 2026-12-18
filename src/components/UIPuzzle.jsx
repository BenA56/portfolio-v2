import { useEffect } from "react"
import "./UIPuzzle.css"

/* Components cut from the case-study screenshots, sliding in from around the
   page and locking together into one tight mosaic. Purely a tease — nothing
   here is interactive.

   Layout: three columns whose widths are solved so every column comes out
   the same height with each piece at its natural aspect ratio — the pieces
   fill a 1000 × 514 rectangle with even 14px seams. Positions are percentages
   of that box (left/width of 1000, top/height of 514), so the puzzle scales as
   one unit. Recompute them if a piece is recut. */
export const PUZZLE_ASPECT = "1000 / 514.44"

const PIECES = [
    // Left column
    { src: "/puzzle/search-card.png", left: 0, top: 0, width: 29.29, height: 58.847, order: 2 },
    { src: "/puzzle/version-popover.png", left: 0, top: 61.568, width: 29.29, height: 38.432, order: 4 },
    // Middle column
    { src: "/puzzle/chemo-card.png", left: 30.69, top: 0, width: 31.291, height: 37.325, order: 1 },
    { src: "/puzzle/timing-panel.png", left: 30.69, top: 40.046, width: 31.291, height: 49.593, order: 5 },
    { src: "/puzzle/result-row.png", left: 30.69, top: 92.361, width: 31.291, height: 7.639, order: 7 },
    // Right column: the popover sits over its action bar, as in the product.
    { src: "/puzzle/aus-popover.png", left: 63.38, top: 0, width: 36.62, height: 47.542, order: 0 },
    { src: "/puzzle/action-bar.png", left: 63.38, top: 50.263, width: 36.62, height: 5.78, order: 6 },
    { src: "/puzzle/diff-panel.png", left: 63.38, top: 58.764, width: 36.62, height: 41.236, order: 3 },
]

// Keep in step with UIPuzzle.css.
const START_MS = 150
const STAGGER_MS = 120
const SLIDE_MS = 760
export const PUZZLE_MS = START_MS + (PIECES.length - 1) * STAGGER_MS + SLIDE_MS

/* Each piece starts pushed outward along the line from the puzzle's center
   through its own center, so everything converges on the middle. */
function entryOffset(piece) {
    const cx = piece.left + piece.width / 2 - 50
    const cy = piece.top + piece.height / 2 - 50
    const len = Math.hypot(cx, cy) || 1
    // In cqw (board widths), so every piece travels the same distance
    // whatever its size.
    return {
        dx: (cx / len) * 16,
        dy: (cy / len) * 12,
        rot: (cx >= 0 ? 1 : -1) * (2 + (piece.order % 3)),
    }
}

function UIPuzzle({ onAssembled }) {
    useEffect(() => {
        if (!onAssembled) return
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        const timer = window.setTimeout(onAssembled, reduceMotion ? 0 : PUZZLE_MS)
        return () => clearTimeout(timer)
    }, [onAssembled])

    return (
        <div className="puzzle" aria-hidden="true">
            <div
                className="puzzle-board"
                style={{ aspectRatio: PUZZLE_ASPECT, "--lock-delay": `${PUZZLE_MS - 120}ms` }}
            >
                {PIECES.map((piece) => {
                    const { dx, dy, rot } = entryOffset(piece)
                    return (
                        <img
                            key={piece.src}
                            className="puzzle-piece"
                            src={piece.src}
                            alt=""
                            loading="eager"
                            draggable="false"
                            style={{
                                left: `${piece.left}%`,
                                top: `${piece.top}%`,
                                width: `${piece.width}%`,
                                height: `${piece.height}%`,
                                "--dx": `${dx}cqw`,
                                "--dy": `${dy}cqw`,
                                "--rot": `${rot}deg`,
                                "--delay": `${START_MS + piece.order * STAGGER_MS}ms`,
                            }}
                        />
                    )
                })}
            </div>
        </div>
    )
}

export default UIPuzzle
