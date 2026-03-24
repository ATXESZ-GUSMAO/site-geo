import React from 'react';
import './HowItWorks.css';

const steps = [
    {
        number: "01",
        title: "Briefing & Imersão",
        description: "Entendemos a fundo a cultura da sua empresa, seu público-alvo e os objetivos da sua marca para criar uma estratégia certeira."
    },
    {
        number: "02",
        title: "Planejamento Estratégico",
        description: "Desenvolvemos o cronograma de conteúdo, roteiros para vídeos e linha editorial com foco no crescimento e engajamento."
    },
    {
        number: "03",
        title: "Captação & Edição",
        description: "Dia de ação! Produzimos os vídeos e fotos com qualidade premium, seguido por uma edição dinâmica e focada em retenção."
    },
    {
        number: "04",
        title: "Gestão & Resultados",
        description: "Publicamos, interagimos com a audiência e entregamos relatórios constantes mensurando o impacto real na sua marca."
    }
];

const HowItWorks = () => {
    return (
        <section className="how-it-works fade-up" id="metodologia">
            <div className="container">
                <div className="section-header text-center">
                    <h2>Como Funciona</h2>
                    <p>Um processo transparente e sem estresse, do início ao fim.</p>
                </div>

                <div className="steps-container">
                    {steps.map((step, index) => (
                        <div className="step-card" key={index}>
                            <div className="step-number">{step.number}</div>
                            <div className="step-content">
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
