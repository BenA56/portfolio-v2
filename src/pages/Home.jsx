import IntroScreen from "../components/IntroScreen"
import CaseStudyPanel from "../components/CaseStudyPanel"
import ExperimentsPanel from "../components/ExperimentsPanel"
import { CASE_STUDIES } from "../data/caseStudies"
import "./Home.css"

function Home() {
    return (
        <>
            <IntroScreen />

            <div id="work">
                {CASE_STUDIES.map((study, index) => (
                    <CaseStudyPanel study={study} index={index} key={study.slug} />
                ))}
            </div>

            <ExperimentsPanel />
        </>
    )
}

export default Home
