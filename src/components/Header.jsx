import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`header ${scrolled ? 'scrolled' : ''}`}>
            <div className="header-container">
                <div className="logo">
                    GeoConnect
                    <span className="logo-dot">.</span>
                </div>

                {/* Desktop Navigation */}
                <nav className="desktop-nav">
                    <a href="#portfolio" className="nav-link">Portfólio</a>
                    <a href="#como-funciona" className="nav-link">Como Funciona</a>
                    <a href="#sobre" className="nav-link">Sobre Mim</a>
                </nav>

                <div className="header-actions">
                    <a href="#contato" className="btn btn-primary d-none-mobile">
                        Elevar minha marca
                    </a>
                    <button
                        className="mobile-menu-btn"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Navigation */}
            <div className={`mobile-nav ${mobileMenuOpen ? 'open' : ''}`}>
                <nav className="mobile-nav-links">
                    <a href="#portfolio" onClick={() => setMobileMenuOpen(false)}>Portfólio</a>
                    <a href="#como-funciona" onClick={() => setMobileMenuOpen(false)}>Como Funciona</a>
                    <a href="#sobre" onClick={() => setMobileMenuOpen(false)}>Sobre Mim</a>
                    <a href="#contato" className="btn btn-primary mt-4" onClick={() => setMobileMenuOpen(false)}>
                        Elevar minha marca
                    </a>
                </nav>
            </div>
        </header>
    );
};

export default Header;
