import React from 'react';
import './About.css';

const About = () => {
    return (
        <section className="about fade-up" id="sobre">
            <div className="container">
                <div className="about-grid">
                    <div className="about-image">
                        <div className="image-wrapper">
                            <img
                                src="/geo2.jpg"
                                alt="Geo - Videomaker e Social Media"
                                className="profile-img"
                            />
                            <div className="experience-badge">
                                <span className="years">5+</span>
                                <span className="text">Anos de<br />Experiência</span>
                            </div>
                        </div>
                    </div>

                    <div className="about-content">
                        <div className="section-header">
                            <h2>Quem está por trás das lentes</h2>
                            <p className="subtitle">GeoConnect | Videomaker | Social Media</p>
                        </div>

                        <div className="about-text">
                            <p>
                                Acreditamos que a presença digital vai muito além de apenas postar fotos. Trata-se de construir autoridade, conectar-se com seu público e transmitir o verdadeiro valor da sua marca.
                            </p>
                            <p>
                                Nossa missão é focar no mercado audiovisual e na gestão estratégica de redes sociais, traduzindo a essência do seu negócio em conteúdos de alto padrão visual e grande engajamento.
                            </p>
                            <p>
                                Cada marca é única. Planejamos desde a sua identidade visual e roteirização até a captação e edição final, cuidando de cada detalhe para que seu posicionamento digital seja simplesmente impecável.
                            </p>
                        </div>

                        <div className="stats-container">
                            <div className="stat-item">
                                <span className="stat-number">50+</span>
                                <span className="stat-label">Clientes Atendidos</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">5M+</span>
                                <span className="stat-label">Views Alcançadas</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">100%</span>
                                <span className="stat-label">Comprometimento</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
