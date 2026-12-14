import { useEffect } from "react"
import { ArrowUpRight, X } from "lucide-react"
import "./ExperimentModal.css"

/* Laid out like a LinkedIn post: visual on the left, write-up on the right. */
function ExperimentModal({ experiment, onClose }) {
    useEffect(() => {
        if (!experiment) return

        function onKeyDown(event) {
            if (event.key === "Escape") onClose()
        }

        document.addEventListener("keydown", onKeyDown)

        // Stop the page scrolling behind the modal.
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"

        return () => {
            document.removeEventListener("keydown", onKeyDown)
            document.body.style.overflow = previousOverflow
        }
    }, [experiment, onClose])

    if (!experiment) return null

    return (
        <div className="exp-modal-backdrop" onClick={onClose}>
            <div
                className="exp-modal"
                role="dialog"
                aria-modal="true"
                aria-label={experiment.title}
                onClick={(event) => event.stopPropagation()}
            >
                <button
                    type="button"
                    className="exp-modal-close"
                    onClick={onClose}
                    aria-label="Close"
                >
                    <X size={18} aria-hidden="true" />
                </button>

                <div className="exp-modal-media">
                    {experiment.screenshot ? (
                        <img src={experiment.screenshot} alt={`${experiment.title} screenshot`} />
                    ) : (
                        <span className="exp-modal-initials" aria-hidden="true">
                            {experiment.title
                                .split(" ")
                                .map((word) => word[0])
                                .join("")
                                .slice(0, 3)}
                        </span>
                    )}
                </div>

                <div className="exp-modal-body">
                    <span className="exp-badge">{experiment.badge}</span>
                    <h3 className="exp-modal-title">{experiment.title}</h3>

                    {experiment.post.map((paragraph, i) => (
                        <p className="exp-modal-text" key={i}>{paragraph}</p>
                    ))}

                    {experiment.url ? (
                        <a
                            className="exp-modal-link"
                            href={experiment.url}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            Open the live site
                            <ArrowUpRight size={16} aria-hidden="true" />
                        </a>
                    ) : null}
                </div>
            </div>
        </div>
    )
}

export default ExperimentModal
