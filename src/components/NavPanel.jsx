import { useEffect, useRef } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { ArrowUpRight, Copy, Download, Mail, Phone } from "lucide-react"
import { groupByCompany } from "../data/caseStudies"
import { CONTACT, PROFILE } from "../data/profile"
import "./NavPanel.css"

/* Revealed by the logo. Lists the whole site in one panel: the studies grouped
   by where the work happened, the experiments, and contact details. */
function NavPanel({ open, onClose }) {
    const panelRef = useRef(null)
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const groups = groupByCompany()

    useEffect(() => {
        if (!open) return

        function onKeyDown(event) {
            if (event.key === "Escape") onClose()
        }

        function onPointerDown(event) {
            // The logo button is outside the panel; let it handle its own toggle.
            if (panelRef.current?.parentElement?.contains(event.target)) return
            onClose()
        }

        document.addEventListener("keydown", onKeyDown)
        document.addEventListener("mousedown", onPointerDown)

        return () => {
            document.removeEventListener("keydown", onKeyDown)
            document.removeEventListener("mousedown", onPointerDown)
        }
    }, [open, onClose])

    /* Anchors only exist on the home page. From a detail page, route home
       first and scroll once the panel has mounted. */
    function goToSection(id) {
        onClose()

        if (pathname !== "/") {
            navigate("/")
            // The target does not exist until Home commits, and ScrollToTop
            // fires its own jump on the route change. Poll a few frames and
            // scroll once the section is actually there.
            let attempts = 0
            const findTarget = () => {
                const target = document.getElementById(id)
                if (target) {
                    target.scrollIntoView({ behavior: "smooth" })
                } else if (attempts++ < 20) {
                    requestAnimationFrame(findTarget)
                }
            }
            requestAnimationFrame(findTarget)
            return
        }

        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
    }

    if (!open) return null

    return (
        <div className="nav-panel" role="dialog" aria-label="Navigation" ref={panelRef}>
            <div className="nav-panel-head">
                <span className="nav-panel-name">{PROFILE.name}</span>
                <span className="nav-panel-title">{PROFILE.title}</span>
            </div>

            <button type="button" className="nav-row" onClick={() => goToSection("intro")}>
                Home
            </button>

            <button type="button" className="nav-row" onClick={() => goToSection("work")}>
                Overview of my Work
                <span className="nav-row-chevron" aria-hidden="true">›</span>
            </button>

            {groups.map((group) => (
                <div className="nav-group" key={group.key}>
                    <span className="nav-group-label">{group.name}</span>
                    {group.studies.map((study) => (
                        <button
                            type="button"
                            className="nav-row"
                            key={study.slug}
                            onClick={() => goToSection(study.slug)}
                        >
                            {study.name}
                            <span className="nav-row-chevron" aria-hidden="true">›</span>
                        </button>
                    ))}
                </div>
            ))}

            <div className="nav-group">
                <span className="nav-group-label">Personal</span>
                <button
                    type="button"
                    className="nav-row"
                    onClick={() => goToSection("experiments")}
                >
                    AI Experiments
                    <span className="nav-row-chevron" aria-hidden="true">›</span>
                </button>
                <Link className="nav-row" to="/about" onClick={onClose}>
                    About Me
                    <span className="nav-row-chevron" aria-hidden="true">›</span>
                </Link>
            </div>

            <div className="nav-group nav-group--contact">
                <span className="nav-group-label">Contact</span>

                <button
                    type="button"
                    className="nav-row nav-row--contact"
                    onClick={() => navigator.clipboard.writeText(CONTACT.email)}
                >
                    <Mail size={15} aria-hidden="true" />
                    {CONTACT.email}
                    <Copy size={14} aria-hidden="true" className="nav-row-trail" />
                </button>

                <button
                    type="button"
                    className="nav-row nav-row--contact"
                    onClick={() => navigator.clipboard.writeText(CONTACT.phoneRaw)}
                >
                    <Phone size={15} aria-hidden="true" />
                    {CONTACT.phoneDisplay}
                    <Copy size={14} aria-hidden="true" className="nav-row-trail" />
                </button>

                <a
                    className="nav-row nav-row--contact"
                    href={CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <ArrowUpRight size={15} aria-hidden="true" />
                    LinkedIn
                </a>

                <a className="nav-row nav-row--contact" href={CONTACT.resume} download>
                    <Download size={15} aria-hidden="true" />
                    Resume
                </a>
            </div>
        </div>
    )
}

export default NavPanel
