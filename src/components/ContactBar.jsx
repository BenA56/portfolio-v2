import { useState } from "react"
import { ArrowUpRight, Check, Copy, Download, Mail, Phone } from "lucide-react"
import { CONTACT } from "../data/profile"
import "./ContactBar.css"

function ContactBar() {
    const [copied, setCopied] = useState(null)

    function handleCopy(value, field) {
        navigator.clipboard.writeText(value)
        setCopied(field)
        setTimeout(() => setCopied((cur) => (cur === field ? null : cur)), 1500)
    }

    return (
        <footer className="contact">
            <div className="shell contact-inner">
                <div className="contact-lead">
                    <span className="eyebrow">Get in touch</span>
                    <h2>Let&rsquo;s talk about the work.</h2>
                </div>

                <div className="contact-actions">
                    <button
                        type="button"
                        className="contact-pill"
                        onClick={() => handleCopy(CONTACT.email, "email")}
                    >
                        <Mail size={16} aria-hidden="true" />
                        <span>{copied === "email" ? "Copied!" : CONTACT.email}</span>
                        {copied === "email" ? <Check size={16} /> : <Copy size={16} />}
                    </button>

                    <button
                        type="button"
                        className="contact-pill"
                        onClick={() => handleCopy(CONTACT.phoneRaw, "phone")}
                    >
                        <Phone size={16} aria-hidden="true" />
                        <span>{copied === "phone" ? "Copied!" : CONTACT.phoneDisplay}</span>
                        {copied === "phone" ? <Check size={16} /> : <Copy size={16} />}
                    </button>

                    <a
                        className="contact-pill"
                        href={CONTACT.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <span>LinkedIn</span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                    </a>

                    <a className="contact-pill" href={CONTACT.resume} download>
                        <span>Resume</span>
                        <Download size={16} aria-hidden="true" />
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default ContactBar
