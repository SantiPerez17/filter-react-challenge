import { useState } from "react";
import MainPage from "./MainPage";
import About from "./About";
import '../styles/layout.css'

export default function Layout() {
    const [viewAbout, setViewAbout] = useState(() => window.location.pathname === '/about')

    const handleNavClick = (view: 'home' | 'about') => {
        if (view === 'home') {
            setViewAbout(false)
            window.history.pushState(null, '', '/')
        } else {
            setViewAbout(true)
            window.history.pushState(null, '', '/about')
        }
    }
    return (
        <div className="layout">
            <header className="header">
                <span className="header-logo">BotFilter Jobs</span>
                <nav className="header-nav">
                    <button
                        onClick={() => handleNavClick('home')}
                        className={!viewAbout ? 'active' : ''}
                    >
                        Home
                    </button>
                    <button
                        onClick={() => handleNavClick('about')}
                        className={viewAbout ? 'active' : ''}
                    >
                        About
                    </button>
                </nav>
            </header>

            <main className="main">
                {viewAbout ? <About /> : <MainPage />}
            </main>

            <footer className="footer">
                <span>BotFilter Jobs</span>
                <span>{new Date().getFullYear()}</span>
            </footer>
        </div>
    )
}