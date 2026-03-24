import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-background">
                <div className="hero-overlay"></div>
                <img
                    src="https://images.unsplash.com/photo-1627398363654-e0c15ffeb303?auto=format&fit=crop&w=2000&q=80"
                    alt="Captação e Estratégia Digital de Alto Padrão"
                    className="hero-image"
                />
            </div>

            <div className="hero-content container fade-up">
                <h1 className="hero-headline">
                    Transformamos o seu perfil<br />em uma máquina de vendas.
                </h1>
                <p className="hero-subheadline">
                    Chega de likes que não pagam as contas. Aplicamos estratégias avançadas de Gestão de Redes Sociais e Captação de Vídeo para atrair clientes reais e escalar o seu faturamento diário.
                </p>
                <div className="hero-cta">
                    <a href="#contato" className="btn btn-primary btn-large">
                        Quero Atrair Mais Clientes <ArrowRight size={20} />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Hero;
