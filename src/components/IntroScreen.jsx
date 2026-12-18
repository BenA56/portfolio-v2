import { useCallback, useState } from "react"
import UIPuzzle from "./UIPuzzle"
import GraffitiText from "./GraffitiText"
import { PROFILE } from "../data/profile"
import "./IntroScreen.css"

/* The intro is the one screen before the narrative starts. The puzzle of UI
   pieces gives an immediate read on craft; everything else stays quiet.

   Sequence: the puzzle assembles (with "Hi, I'm" rising as it finishes),
   then "Ben" is sprayed on, then About Me follows the paint. */
function IntroScreen() {
    const [aboutOpen, setAboutOpen] = useState(false)
    const [assembled, setAssembled] = useState(false)
    const [painted, setPainted] = useState(false)

    const handleAssembled = useCallback(() => setAssembled(true), [])
    const handlePainted = useCallback(() => setPainted(true), [])

    return (
        <section className={`intro${painted ? " is-painted" : ""}`} id="intro">
            <UIPuzzle onAssembled={handleAssembled} />

            <div className="intro-copy">
                <h1 className="intro-greeting">
                    <span className="intro-greeting-lead">Hi, I&rsquo;m</span>{" "}
                    {/* Sprayed on once the puzzle has locked together. */}
                    <GraffitiText play={assembled} delay={150} onPainted={handlePainted}>
                        Ben
                    </GraffitiText>
                </h1>

                <button
                    type="button"
                    className="intro-about-trigger"
                    onClick={() => setAboutOpen((open) => !open)}
                    aria-expanded={aboutOpen}
                >
                    About Me
                </button>

                {aboutOpen ? (
                    <p className="intro-bio">{PROFILE.bio}</p>
                ) : null}
            </div>
        </section>
    )
}

export default IntroScreen
