import { Link, useParams } from "react-router-dom"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { CASE_STUDIES, getCaseStudy } from "../data/caseStudies"
import Section from "../components/Section"
import NotFound from "./NotFound"
import "./CaseStudy.css"

function CaseStudy() {
    const { slug } = useParams()
    const study = getCaseStudy(slug)

    if (!study) return <NotFound />

    const index = CASE_STUDIES.findIndex((s) => s.slug === slug)
    const next = CASE_STUDIES[(index + 1) % CASE_STUDIES.length]

    return (
        <article className="case-study">
            <header className="cs-hero">
                <div className="shell">
                    <Link to="/" className="cs-back">
                        <ArrowLeft size={16} aria-hidden="true" />
                        All work
                    </Link>

                    <span className="eyebrow">{study.companyName} · {study.year}</span>
                    <h1>{study.title}</h1>

                    <p className="cs-hero-question">
                        What if <strong>{study.audience}</strong> {study.question}
                    </p>

                    <div className="cs-hero-media">
                        <img src={study.cover} alt={`${study.title} interface`} />
                    </div>
                </div>
            </header>

            <section className="cs-mission">
                <div className="shell cs-mission-grid">
                    <div>
                        <span className="eyebrow">{study.mission.label}</span>
                        <h2 className="cs-mission-title">{study.mission.title}</h2>
                        <ul className="cs-bullets">
                            {study.mission.bullets.map((bullet) => (
                                <li key={bullet}>{bullet}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="cs-role">
                        <span className="eyebrow">My Role</span>
                        {study.myRole.map((line) => {
                            const [lead, ...rest] = line.split(". ")
                            return (
                                <p className="cs-role-line" key={line}>
                                    <strong>{lead}.</strong> {rest.join(". ")}
                                </p>
                            )
                        })}
                    </div>
                </div>
            </section>

            {study.sections.map((section) => (
                <Section section={section} key={section.id} />
            ))}

            <section className="cs-next">
                <div className="shell">
                    <span className="eyebrow">Next up</span>
                    <Link to={`/work/${next.slug}`} className="cs-next-link">
                        <h2>{next.title}</h2>
                        <ArrowRight size={24} aria-hidden="true" />
                    </Link>
                </div>
            </section>
        </article>
    )
}

export default CaseStudy
