import { DECK_IMAGES } from "../data/caseStudies"
import "./CardDeck.css"

/* Four UI screenshots stacked like a deck of cards under an overhead light.
   Purely a tease — nothing here is interactive. Index 0 sits front and
   brightest; each card behind it steps back, up, and into shade. */
function CardDeck() {
    return (
        <div className="deck" aria-hidden="true">
            <div className="deck-light" />

            <div className="deck-stack">
                {/* Painted back-to-front so the first image ends up on top. */}
                {[...DECK_IMAGES].reverse().map((src, i) => {
                    const depth = DECK_IMAGES.length - 1 - i
                    return (
                        <div
                            className="deck-card"
                            key={src}
                            style={{ "--depth": depth }}
                        >
                            <img src={src} alt="" loading="eager" />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default CardDeck
