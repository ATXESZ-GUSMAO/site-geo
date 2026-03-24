import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-background">
                <div className="hero-overlay"></div>
                <img
                    src="https://images.unsplash.com/photo-1627398363654-e0c15ffeb303?auto=format&fit=crop&w=2000&q=80"
                    alt="Criação de Conteúdo e Videomaker"
                    className="hero-image"
                />
            </div>

            <div className="hero-content container fade-up">
                <h1 className="hero-headline">
                    Destaque sua marca<br />nas Redes Sociais.
                </h1>
                <p className="hero-subheadline">
                    Gestão estratégica, Identidade Visual e Captação de Alta Qualidade.
                    Videomaker e Social Media focados em resultados reais.
                </p>
                <div className="hero-cta">
                    <a href="#contato" className="btn btn-primary btn-large">
                        Começar meu projeto <ArrowRight size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
