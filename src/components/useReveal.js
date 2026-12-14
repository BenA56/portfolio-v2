import { useEffect, useRef, useState } from "react"

/* Adds a "revealed" state once the element has scrolled meaningfully into view.
   One-shot: scrolling back up does not re-hide content, which would make the
   page feel unstable when you scroll up to re-read something. */
export default function useReveal({ threshold = 0.25 } = {}) {
    const ref = useRef(null)
    const [revealed, setRevealed] = useState(false)

    useEffect(() => {
        const node = ref.current
        if (!node) return

        // No observer (or motion is unwelcome) — show everything immediately
        // rather than leaving content stuck at opacity 0.
        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches

        if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
            setRevealed(true)
            return
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setRevealed(true)
                    observer.disconnect()
                }
            },
            { threshold }
        )

        observer.observe(node)
        return () => observer.disconnect()
    }, [threshold])

    return [ref, revealed]
}
