import { useEffect } from "react"
import { useLocation } from "react-router-dom"

/* Route changes keep the previous scroll offset by default, which lands you
   mid-case-study on navigation. */
function ScrollToTop() {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [pathname])

    return null
}

export default ScrollToTop
