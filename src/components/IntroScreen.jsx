import { useState } from "react"
import { ChevronDown } from "lucide-react"
import CardDeck from "./CardDeck"
import { PROFILE } from "../data/profile"
import "./IntroScreen.css"

/* The intro is the one screen before the narrative starts. The deck gives an
   immediate read on craft; everything else stays quiet so "See my work" is
   clearly the thing to do. */
function IntroScreen() {
    const [aboutOpen, setAboutOpen] = useState(false)

    function handleSeeWork() {
        const first = document.querySelector(".panel")
        first?.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    return (
        <section className="intro" id="intro">
            <CardDeck />

            <div className="intro-copy">
                <h1 className="intro-greeting">Hi, I&rsquo;m Ben</h1>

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

                <button type="button" className="intro-cta" onClick={handleSeeWork}>
                    See my work
                    <ChevronDown size={18} aria-hidden="true" />
                </button>
            </div>
        </section>
    )
}

export default IntroScreen
