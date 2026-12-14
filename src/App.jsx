import { Route, Routes } from "react-router-dom"
import Nav from "./components/Nav"
import ContactBar from "./components/ContactBar"
import ScrollToTop from "./components/ScrollToTop"
import Home from "./pages/Home"
import About from "./pages/About"
import CaseStudy from "./pages/CaseStudy"
import NotFound from "./pages/NotFound"

function App() {
    return (
        <>
            <ScrollToTop />
            <Nav />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/work/:slug" element={<CaseStudy />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </main>
            <ContactBar />
        </>
    )
}

export default App
