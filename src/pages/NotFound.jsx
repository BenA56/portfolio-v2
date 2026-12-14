import { Link } from "react-router-dom"

function NotFound() {
    return (
        <section className="shell" style={{ padding: "var(--space-7) 0" }}>
            <span className="eyebrow">404</span>
            <h1>That page doesn&rsquo;t exist.</h1>
            <p className="prose">
                The case study you&rsquo;re looking for may have moved.
            </p>
            <Link to="/" style={{ fontWeight: 600 }}>&larr; Back to all work</Link>
        </section>
    )
}

export default NotFound
