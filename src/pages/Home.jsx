import { CASE_STUDIES } from "../data/caseStudies"
import { COMPANIES, PROFILE } from "../data/profile"
import CaseStudyCard from "../components/CaseStudyCard"
import "./Home.css"

function Home() {
    return (
        <>
            <section className="hero">
                <div className="shell">
                    <span className="eyebrow">{PROFILE.title}</span>
                    <h1 className="hero-headline">
                        I design software that&rsquo;s intuitive to learn
                        and efficient once you know it.
                    </h1>
                    <p className="hero-bio prose">{PROFILE.bio}</p>

                    <div className="hero-stats">
                        {PROFILE.stats.map(({ label, value }) => (
                            <div className="hero-stat" key={label}>
                                <div className="hero-stat-value">{value}</div>
                                <div className="hero-stat-label">{label}</div>
                            </div>
                        ))}
                        <div className="hero-stat">
                            <div className="hero-stat-value">{PROFILE.industries.join(" · ")}</div>
                            <div className="hero-stat-label">Industries</div>
                        </div>
                    </div>
                </div>
            </section>

            {COMPANIES.map((company) => {
                const studies = CASE_STUDIES.filter((s) => s.company === company.key)
                if (!studies.length) return null

                return (
                    <section className="work" key={company.key}>
                        <div className="shell">
                            <div className="work-head">
                                <div>
                                    <h2>{company.name}</h2>
                                    <p className="work-descriptor">{company.descriptor}</p>
                                </div>
                                <span className="work-dates">
                                    {company.dateRange}
                                    {company.current ? <span className="work-current">Current</span> : null}
                                </span>
                            </div>

                            <div className="work-grid">
                                {studies.map((study, i) => (
                                    <CaseStudyCard
                                        study={study}
                                        key={study.slug}
                                        featured={studies.length === 1 || i === 0}
                                    />
                                ))}
                            </div>
                        </div>
                    </section>
                )
            })}
        </>
    )
}

export default Home
