import { useState } from "react"
import { Plus } from "lucide-react"
import { EXPERIMENTS } from "../data/experiments"
import ExperimentModal from "./ExperimentModal"
import useReveal from "./useReveal"
import "./ExperimentsPanel.css"

function ExperimentsPanel() {
    const [ref, revealed] = useReveal({ threshold: 0.15 })
    const [active, setActive] = useState(null)

    return (
        <section
            className={`experiments${revealed ? " is-revealed" : ""}`}
            id="experiments"
            ref={ref}
            aria-labelledby="experiments-heading"
        >
            <div className="shell">
                <h2 className="experiments-heading" id="experiments-heading">
                    Personal AI Experiments
                </h2>

                <div className="experiments-grid">
                    {EXPERIMENTS.map((item) =>
                        item.placeholder ? (
                            <div className="exp-card exp-card--empty" key={item.key}>
                                <div className="exp-thumb exp-thumb--empty">
                                    <Plus size={22} aria-hidden="true" />
                                </div>
                                <span className="exp-badge">{item.badge}</span>
                                <h3 className="exp-title">{item.title}</h3>
                                <p className="exp-blurb">{item.blurb}</p>
                            </div>
                        ) : (
                            <button
                                type="button"
                                className="exp-card"
                                key={item.key}
                                onClick={() => setActive(item)}
                            >
                                <div className="exp-thumb">
                                    {item.screenshot ? (
                                        <img src={item.screenshot} alt="" loading="lazy" />
                                    ) : (
                                        <span className="exp-thumb-initials" aria-hidden="true">
                                            {item.title
                                                .split(" ")
                                                .map((word) => word[0])
                                                .join("")
                                                .slice(0, 3)}
                                        </span>
                                    )}
                                </div>
                                <span className="exp-badge">{item.badge}</span>
                                <h3 className="exp-title">{item.title}</h3>
                                <p className="exp-blurb">{item.blurb}</p>
                            </button>
                        )
                    )}
                </div>
            </div>

            <ExperimentModal experiment={active} onClose={() => setActive(null)} />
        </section>
    )
}

export default ExperimentsPanel
