import { MapPin, Mail, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <h2 className="footer-logo">GeoConnect.</h2>
                        <p className="footer-desc text-muted">
                            Te ajudamos a se destacar nas Redes Sociais. Gestão, identidade visual e captação de alto nível.
                        </p>
                    </div>

                    <div className="footer-links-group">
                        <h3 className="footer-title">Links Rápidos</h3>
                        <ul className="footer-list">
                            <li><a href="#portfolio">Portfólio</a></li>
                            <li><a href="#como-funciona">Como Funciona</a></li>
                            <li><a href="#sobre">Sobre Mim</a></li>
                            <li><a href="#contato">Fale Conosco</a></li>
                        </ul>
                    </div>

                    <div className="footer-links-group">
                        <h3 className="footer-title">Contato</h3>
                        <ul className="footer-list contact-list">
                            <li>
                                <MapPin size={18} />
                                <span>Atendimento Online para todo o Brasil</span>
                            </li>
                            <li>
                                <Phone size={18} />
                                <span>+55 (11) 99999-9999</span>
                            </li>
                            <li>
                                <Mail size={18} />
                                <span>contato@geointeriores.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p className="copyright text-muted">
                        &copy; {new Date().getFullYear()} GeoConnect. Todos os direitos reservados.
                    </p>
                    <div className="social-links">
                        <a href="#" aria-label="Instagram">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
