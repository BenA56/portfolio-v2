import { Link } from "react-router-dom"
import { ChevronRight } from "lucide-react"
import useReveal from "./useReveal"
import "./CaseStudyPanel.css"

/* One case study in the home-page scroll narrative. Media left, text right.
   The whole panel is meant to carry the story on its own — the "Full story"
   link is depth for people who want it, not the point of the panel. */
function CaseStudyPanel({ study }) {
    const [ref, revealed] = useReveal()
    const isSequence = study.mediaMode === "sequence"
    const [lead, ...rest] = study.media

    return (
        <section
            className={`panel${revealed ? " is-revealed" : ""}`}
            ref={ref}
            id={study.slug}
            aria-labelledby={`${study.slug}-headline`}
        >
            <div className="shell panel-grid">
                {study.mediaMode === "rows" ? (
                    /* Rows of one screen, stacked in reading order. Each
                       lands a beat after the one above it. */
                    <div className="panel-media panel-media--rows">
                        {study.media.map((src, i) => (
                            <figure
                                className="panel-row"
                                style={{ "--row-index": i }}
                                key={src}
                            >
                                <img
                                    src={src}
                                    alt={i === 0 ? `${study.name} interface` : ""}
                                    loading="lazy"
                                />
                            </figure>
                        ))}
                    </div>
                ) : study.mediaMode === "screens" ? (
                    /* Phone screens side by side, sliding up one at a time
                       from left to right. */
                    <div className="panel-media panel-media--screens">
                        {study.media.map((src, i) => (
                            <figure
                                className="panel-screen"
                                style={{ "--screen-index": i }}
                                key={src}
                            >
                                <img
                                    src={src}
                                    alt={i === 0 ? `${study.name} interface` : ""}
                                    loading="lazy"
                                />
                            </figure>
                        ))}
                    </div>
                ) : isSequence ? (
                    /* Two beats of one interaction. The popover sits above the
                       bar as it does in the product, but the bar reveals
                       first — so the popover reads as opening out of it. */
                    <div className="panel-media panel-media--sequence">
                        <figure className="panel-seq-follow">
                            <img src={rest[0]} alt={`${study.name} popover`} loading="lazy" />
                        </figure>

                        <figure className="panel-seq-first">
                            <img src={lead} alt={`${study.name} interface`} loading="lazy" />
                        </figure>
                    </div>
                ) : (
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
                )}

                <div className="panel-text">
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
