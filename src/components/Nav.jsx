import { Link, NavLink } from "react-router-dom"
import { PROFILE } from "../data/profile"
import "./Nav.css"

function Nav() {
    return (
        <header className="nav">
            <div className="shell nav-inner">
                <Link to="/" className="nav-brand">
                    <span className="nav-mark" aria-hidden="true">BA</span>
                    <span className="nav-brand-text">
                        <span className="nav-name">{PROFILE.name}</span>
                        <span className="nav-title">{PROFILE.title}</span>
                    </span>
                </Link>

                <nav className="nav-links" aria-label="Main">
                    <NavLink to="/" end className="nav-link">Work</NavLink>
                    <NavLink to="/about" className="nav-link">About</NavLink>
                </nav>
            </div>
        </header>
    )
}

export default Nav
