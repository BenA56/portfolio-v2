import "./Section.css"

/* One narrative block of a case study: eyebrow label, headline, prose, figures. */
function Section({ section }) {
    const { id, label, title, body = [], images = [] } = section

    return (
        <section className="section" id={id}>
            <div className="shell">
                <div className="section-head">
                    {label ? <span className="eyebrow">{label}</span> : null}
                    <h2>{title}</h2>
                </div>

                {body.length ? (
                    <div className="section-body prose">
                        {body.map((paragraph, i) => (
                            <p key={i}>{paragraph}</p>
                        ))}
                    </div>
                ) : null}

                {images.length ? (
                    <div
                        className="section-figures"
                        data-count={images.length > 2 ? "many" : images.length}
                    >
                        {images.map((src) => (
                            <figure className="section-figure" key={src}>
                                <img src={src} alt="" loading="lazy" />
                            </figure>
                        ))}
                    </div>
                ) : null}
            </div>
        </section>
    )
}

export default Section
