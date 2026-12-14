import { useEffect, useRef, useState } from "react"
import { useLocation } from "react-router-dom"
import NavPanel from "./NavPanel"
import "./ScrollLogo.css"

const RADIUS = 21
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

/* Fixed top-left mark that does three jobs: shows you're past the intro, shows
   how far through the page you are, and opens the nav.

   Scroll progress is written straight to a CSS custom property rather than
   React state — a scroll handler that re-renders on every tick is the easy way
   to make a page like this feel heavy. */
function ScrollLogo() {
    const rootRef = useRef(null)
    const frameRef = useRef(0)
    const [scrolledPastIntro, setScrolledPastIntro] = useState(false)
    const [navOpen, setNavOpen] = useState(false)
    const { pathname } = useLocation()

    // Only the home page has an intro to hide behind. Anywhere else the logo
    // is the sole route back, so it stays up regardless of scroll — short
    // pages like /about never scroll far enough to earn it otherwise.
    const isHome = pathname === "/"
    const visible = isHome ? scrolledPastIntro : true

    useEffect(() => {
        function measure() {
            const scrollable = document.documentElement.scrollHeight - window.innerHeight
            const progress = scrollable > 0 ? window.scrollY / scrollable : 0

            rootRef.current?.style.setProperty(
                "--progress",
                Math.min(1, Math.max(0, progress)).toFixed(4)
            )

            // Reveal once the intro is mostly behind us.
            setScrolledPastIntro(window.scrollY > window.innerHeight * 0.6)
        }

        function onScroll() {
            cancelAnimationFrame(frameRef.current)
            frameRef.current = requestAnimationFrame(measure)
        }

        measure()
        window.addEventListener("scroll", onScroll, { passive: true })
        window.addEventListener("resize", onScroll)

        return () => {
            cancelAnimationFrame(frameRef.current)
            window.removeEventListener("scroll", onScroll)
            window.removeEventListener("resize", onScroll)
        }
    }, [])

    // Closing the nav when the logo scrolls away avoids a panel anchored to an
    // invisible trigger.
    useEffect(() => {
        if (!visible) setNavOpen(false)
    }, [visible])

    // A panel left open across a route change would hang over the new page.
    useEffect(() => {
        setNavOpen(false)
    }, [pathname])

    return (
        <div
            className={`scroll-logo${visible ? " is-visible" : ""}`}
            ref={rootRef}
            style={{ "--circumference": CIRCUMFERENCE }}
        >
            <button
                type="button"
                className="scroll-logo-button"
                onClick={() => setNavOpen((open) => !open)}
                aria-expanded={navOpen}
                aria-haspopup="dialog"
                aria-label={navOpen ? "Close navigation" : "Open navigation"}
                tabIndex={visible ? 0 : -1}
            >
                <svg className="scroll-logo-ring" viewBox="0 0 48 48" aria-hidden="true">
                    <circle className="scroll-logo-track" cx="24" cy="24" r={RADIUS} />
                    <circle className="scroll-logo-progress" cx="24" cy="24" r={RADIUS} />
                </svg>

                <span className="scroll-logo-mark">BA</span>
            </button>

            <NavPanel open={navOpen} onClose={() => setNavOpen(false)} />
        </div>
    )
}

export default ScrollLogo
