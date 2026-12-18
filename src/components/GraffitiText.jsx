import { useEffect, useRef } from "react"
import "./GraffitiText.css"

/* A word that gets spray-painted onto the page.

   The real text is in the DOM (transparent) so it sets the layout, stays
   selectable and is read by screen readers. A canvas over it does the paint:
   a virtual nozzle zigzags left to right, dusting dots that land inside the
   letterforms solid and a faint overspray outside them, then a few coats
   firm the letters up and a couple of drips run down.

   The spray is seeded, so redrawing on resize reproduces the same piece. */

const FONT_FAMILY = '"Sedgwick Ave Display", "Permanent Marker", cursive'

// Timings in ms, measured from when the spray starts.
const SPRAY_MS = 1100
const COAT_MS = 280
const DRIP_MS = 900

function mulberry32(seed) {
    return function () {
        seed |= 0
        seed = (seed + 0x6d2b79f5) | 0
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
}

const easeOut = (t) => 1 - Math.pow(1 - t, 3)

/* Everything the painter needs for one size of the word: the canvas geometry,
   an alpha mask of the letters, the nozzle path and where the drips fall. */
function buildScene(canvas, word, span, color) {
    const fontSize = parseFloat(getComputedStyle(span).fontSize)
    const font = `${fontSize}px ${FONT_FAMILY}`
    const box = span.getBoundingClientRect()

    const bleed = Math.round(fontSize * 0.4)
    const dripRoom = Math.round(fontSize * 0.7)
    const width = Math.ceil(box.width + bleed * 2)
    const height = Math.ceil(box.height + bleed + dripRoom)
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    canvas.style.width = `${width}px`
    canvas.style.height = `${height}px`
    canvas.style.left = `${-bleed}px`
    canvas.style.top = `${-bleed}px`

    const ctx = canvas.getContext("2d")
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)
    ctx.font = font
    ctx.textBaseline = "alphabetic"

    // Match the DOM text's baseline: half-leading plus the font's ascent.
    const m = ctx.measureText(word)
    const ascent = m.fontBoundingBoxAscent ?? fontSize * 0.8
    const descent = m.fontBoundingBoxDescent ?? fontSize * 0.2
    const baseline = bleed + (box.height - (ascent + descent)) / 2 + ascent
    const textX = bleed

    // Letter mask at CSS-pixel resolution.
    const mask = document.createElement("canvas")
    mask.width = width
    mask.height = height
    const mctx = mask.getContext("2d", { willReadFrequently: true })
    mctx.font = font
    mctx.textBaseline = "alphabetic"
    mctx.fillText(word, textX, baseline)
    const alpha = mctx.getImageData(0, 0, width, height).data

    const inside = (x, y) => {
        const xi = x | 0
        const yi = y | 0
        if (xi < 0 || yi < 0 || xi >= width || yi >= height) return false
        return alpha[(yi * width + xi) * 4 + 3] > 110
    }

    // Ink extents, so the nozzle only covers where there are letters.
    const inkTop = baseline - (m.actualBoundingBoxAscent ?? ascent)
    const inkBottom = baseline + (m.actualBoundingBoxDescent ?? 0)
    const inkLeft = textX - (m.actualBoundingBoxLeft ?? 0)
    const inkRight = textX + (m.actualBoundingBoxRight ?? m.width)

    // Drips hang off the lowest painted pixel in a few columns.
    const rand = mulberry32(word.length * 7919 + Math.round(fontSize))
    const drips = []
    const dripCount = 3
    for (let i = 0; i < dripCount; i++) {
        const x = inkLeft + (inkRight - inkLeft) * ((i + 0.3 + rand() * 0.4) / dripCount)
        let y = -1
        for (let yy = Math.floor(inkBottom) + 2; yy > inkTop; yy--) {
            if (inside(x, yy)) {
                y = yy
                break
            }
        }
        if (y < 0) continue
        drips.push({
            x,
            y: y - 1,
            length: fontSize * (0.12 + rand() * 0.38),
            width: Math.max(1.6, fontSize * (0.028 + rand() * 0.02)),
            delay: rand() * 0.35,
        })
    }

    return {
        ctx,
        width,
        height,
        fontSize,
        font,
        baseline,
        textX,
        inside,
        inkTop,
        inkBottom,
        inkLeft,
        inkRight,
        drips,
        color,
    }
}

/* Nozzle position at spray progress t: sweeps left to right while swinging
   top to bottom, a few passes per letter, like someone filling a tag. */
function nozzleAt(scene, t) {
    const { inkLeft, inkRight, inkTop, inkBottom } = scene
    const passes = 7
    const midY = (inkTop + inkBottom) / 2
    const amp = (inkBottom - inkTop) * 0.42
    return {
        x: inkLeft + (inkRight - inkLeft) * t,
        y: midY + amp * Math.sin(t * passes * Math.PI * 2),
    }
}

function sprayBetween(scene, rand, t0, t1) {
    const { ctx, fontSize, inside, color } = scene
    const radius = fontSize * 0.32
    // Dots are sized for display text; at small sizes (the nav logo) they'd
    // swamp the letters, so shrink them and thin the overspray to match.
    const scale = Math.min(1, fontSize / 60)
    const steps = Math.max(1, Math.ceil((t1 - t0) * 180))
    ctx.fillStyle = color

    for (let s = 1; s <= steps; s++) {
        const t = t0 + ((t1 - t0) * s) / steps
        const n = nozzleAt(scene, t)
        for (let i = 0; i < 70; i++) {
            const a = rand() * Math.PI * 2
            // Squared random clusters dots toward the nozzle's center.
            const d = radius * rand() * rand() * 1.6
            const x = n.x + Math.cos(a) * d
            const y = n.y + Math.sin(a) * d
            const size = (0.7 + rand() * 1.5) * scale
            if (inside(x, y)) {
                ctx.globalAlpha = 0.5
                ctx.fillRect(x, y, size, size)
            } else if (rand() < 0.05 * scale) {
                ctx.globalAlpha = 0.22
                ctx.fillRect(x, y, size * 0.8, size * 0.8)
            }
        }
    }
    ctx.globalAlpha = 1
}

// One coat over the letters; repeated coats accumulate to solid paint.
function coat(scene, opacity) {
    const { ctx, font, baseline, textX, color, fontSize } = scene
    ctx.save()
    ctx.globalAlpha = opacity
    ctx.fillStyle = color
    ctx.font = font
    ctx.shadowColor = color
    ctx.shadowBlur = fontSize * 0.04
    ctx.fillText(scene.word, textX, baseline)
    ctx.restore()
}

function drawDrips(scene, progress) {
    const { ctx, drips, color } = scene
    ctx.save()
    ctx.fillStyle = color
    ctx.strokeStyle = color
    ctx.lineCap = "round"
    for (const drip of drips) {
        const p = Math.min(1, Math.max(0, (progress - drip.delay) / (1 - drip.delay)))
        if (p <= 0) continue
        const len = drip.length * easeOut(p)
        ctx.lineWidth = drip.width
        ctx.beginPath()
        ctx.moveTo(drip.x, drip.y)
        ctx.lineTo(drip.x, drip.y + len)
        ctx.stroke()
        // The bead of paint gathering at the tip.
        ctx.beginPath()
        ctx.arc(drip.x, drip.y + len, drip.width * 0.85, 0, Math.PI * 2)
        ctx.fill()
    }
    ctx.restore()
}

// Paint the finished piece in one go (resize, reduced motion).
function paintFinished(scene) {
    const rand = mulberry32(1)
    sprayBetween(scene, rand, 0, 1)
    for (let i = 0; i < 6; i++) coat(scene, 0.35)
    drawDrips(scene, 1)
}

/* play: start spraying (after `delay`) once true; until then the word is
   held blank. instant: skip the spray and show the finished piece (for small
   repeat uses like the nav logo). tone: any value that changes when the
   spray color does (e.g. a state class), so the paint is redone in it.
   onPainted: called when the letters are solid, before the drips finish, so
   whatever comes next can follow the paint. */
function GraffitiText({
    children,
    play = true,
    instant = false,
    tone,
    delay = 0,
    onPainted,
    className = "",
}) {
    const spanRef = useRef(null)
    const canvasRef = useRef(null)
    const onPaintedRef = useRef(onPainted)
    const word = String(children)

    useEffect(() => {
        onPaintedRef.current = onPainted
    }, [onPainted])

    useEffect(() => {
        const span = spanRef.current
        const canvas = canvasRef.current
        if (!span || !canvas || !play) return

        let frame = 0
        let timer = 0
        let done = false
        let cancelled = false
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

        const makeScene = () => {
            const color = getComputedStyle(span).getPropertyValue("--spray-color").trim()
                || getComputedStyle(span).color
            const scene = buildScene(canvas, word, span, color)
            scene.word = word
            return scene
        }

        const animate = () => {
            const scene = makeScene()
            const rand = mulberry32(1)
            const total = SPRAY_MS + COAT_MS + DRIP_MS
            let start = 0
            let lastT = 0
            let coats = 0
            let announced = false

            const tick = (now) => {
                if (cancelled) return
                if (!start) start = now
                const elapsed = now - start

                const sprayT = Math.min(1, elapsed / SPRAY_MS)
                if (sprayT > lastT) {
                    sprayBetween(scene, rand, lastT, sprayT)
                    lastT = sprayT
                }

                // Coats follow the nozzle out, so the letters firm up last.
                const coatTarget = Math.min(6, Math.floor(((elapsed - SPRAY_MS) / COAT_MS) * 6))
                while (coats < coatTarget) {
                    coat(scene, 0.35)
                    coats++
                }

                if (!announced && coats >= 6) {
                    announced = true
                    onPaintedRef.current?.()
                }

                const dripP = (elapsed - SPRAY_MS - COAT_MS * 0.5) / DRIP_MS
                if (dripP > 0) drawDrips(scene, Math.min(1, dripP))

                if (elapsed < total) {
                    frame = requestAnimationFrame(tick)
                } else {
                    done = true
                }
            }
            frame = requestAnimationFrame(tick)
        }

        const redrawFinished = () => {
            if (!done) return
            paintFinished(makeScene())
        }

        document.fonts.load(`64px ${FONT_FAMILY}`, word).then(() => {
            if (cancelled) return
            if (reduceMotion || instant) {
                done = true
                paintFinished(makeScene())
                onPaintedRef.current?.()
                return
            }
            timer = window.setTimeout(animate, delay)
        })

        window.addEventListener("resize", redrawFinished)
        // Re-paint in the new color if the theme flips.
        const scheme = window.matchMedia("(prefers-color-scheme: dark)")
        scheme.addEventListener("change", redrawFinished)
        const themeObserver = new MutationObserver(redrawFinished)
        themeObserver.observe(document.documentElement, { attributeFilter: ["data-theme"] })

        return () => {
            cancelled = true
            cancelAnimationFrame(frame)
            clearTimeout(timer)
            window.removeEventListener("resize", redrawFinished)
            scheme.removeEventListener("change", redrawFinished)
            themeObserver.disconnect()
        }
    }, [word, play, instant, tone, delay])

    return (
        <span className={`graffiti ${className}`} ref={spanRef}>
            {word}
            <canvas className="graffiti-canvas" ref={canvasRef} aria-hidden="true" />
        </span>
    )
}

export default GraffitiText
