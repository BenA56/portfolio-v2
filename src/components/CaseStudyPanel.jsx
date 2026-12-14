import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import useReveal from "./useReveal"
import "./CaseStudyPanel.css"

/* One case study in the home-page scroll narrative. Media left, text right.
   The whole panel is meant to carry the story on its own — the "Full story"
   link is depth for people who want it, not the point of the panel. */
function CaseStudyPanel({ study, index }) {
    const [ref, revealed] = useReveal()
    const [lead, ...rest] = study.media

    return (
        <section
            className={`panel${revealed ? " is-revealed" : ""}${study.staggerLead ? " panel--stagger-lead" : ""}`}
            ref={ref}
            id={study.slug}
            aria-labelledby={`${study.slug}-headline`}
        >
            <div className="shell panel-grid">
                <div className="panel-media">
                    <figure className="panel-media-lead">
                        <img src={lead} alt={`${study.name} interface`} loading="lazy" />
                    </figure>

                    {rest.length ? (
                        <div className="panel-media-rest">
                            {rest.map((src) => (
                                <figure className="panel-media-item" key={src}>
                                    <img src={src} alt="" loading="lazy" />
                                </figure>
                            ))}
                        </div>
                    ) : null}
                </div>

                <div className="panel-text">
                    <span className="panel-index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="panel-name">{study.name}</span>

                    <h2 className="panel-headline" id={`${study.slug}-headline`}>
                        {study.headline}
                    </h2>

                    <p className="panel-summary">{study.summary}</p>

                    <div className="panel-pills">
                        {study.pills.map((pill) => (
                            <span className="pill" key={pill}>{pill}</span>
                        ))}
                    </div>

                    <Link className="panel-cta" to={`/work/${study.slug}`}>
                        Full story
                        <ChevronRight size={18} aria-hidden="true" />
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default CaseStudyPanel
