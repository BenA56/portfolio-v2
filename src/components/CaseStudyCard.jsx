import { Link } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import "./CaseStudyCard.css"

function CaseStudyCard({ study, featured = false }) {
    return (
        <Link
            to={`/work/${study.slug}`}
            className={`cs-card${featured ? " cs-card--featured" : ""}`}
        >
            <div className="cs-card-media">
                <img src={study.cover} alt="" loading="lazy" />
            </div>

            <div className="cs-card-body">
                <div className="cs-card-meta">
                    <span className="eyebrow">{study.companyName}</span>
                    <span className="cs-card-year">{study.year}</span>
                </div>

                <h3 className="cs-card-title">{study.title}</h3>

                <p className="cs-card-question">
                    What if <strong>{study.audience}</strong> {study.question}
                </p>

                <span className="cs-card-cta">
                    Read case study
                    <ArrowRight size={16} aria-hidden="true" />
                </span>
            </div>
        </Link>
    )
}

export default CaseStudyCard
