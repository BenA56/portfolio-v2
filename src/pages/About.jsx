import { PROFILE } from "../data/profile"
import "./About.css"

const STORY_IMAGES = [
    "/story/My-Story-1.jpg",
    "/story/My-Story-2.jpg",
    "/story/My-Story-3.jpg",
    "/story/My-Story-4.jpg",
    "/story/My-Story-5.jpg",
]

function About() {
    return (
        <section className="about">
            <div className="shell about-grid">
                <div>
                    <span className="eyebrow">About</span>
                    <h1 className="about-title">Hi, I&rsquo;m {PROFILE.name}.</h1>
                    <p className="prose">{PROFILE.bio}</p>
                    <p className="prose">
                        I&rsquo;ve worked end to end — research, design, and front-end — which
                        means I tend to design with implementation in mind and build with
                        the original intent intact.
                    </p>
                </div>

                <img className="about-headshot" src={PROFILE.headshot} alt={PROFILE.name} />
            </div>

            <div className="shell">
                <div className="about-strip">
                    {STORY_IMAGES.map((src) => (
                        <img src={src} alt="" key={src} loading="lazy" />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default About
