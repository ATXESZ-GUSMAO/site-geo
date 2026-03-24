import React from 'react';
import './Deliverables.css';

const deliverablesData = [
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 7l-7 5 7 5V7z"></path>
                <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
            </svg>
        ),
        title: "Captação e Videomaker",
        description: "Vídeos institucionais, reels e coberturas de eventos com altíssima qualidade audiovisual, edição dinâmica e colorização primorosa."
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
                <line x1="8" y1="21" x2="16" y2="21"></line>
                <line x1="12" y1="17" x2="12" y2="21"></line>
            </svg>
        ),
        title: "Gestão de Redes Sociais",
        description: "Gerenciamento completo do seu Instagram e TikTok. Do planejamento tático à postagem e análise de métricas, cuidamos de tudo."
    },
    {
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path>
                <path d="M2 12h20"></path>
            </svg>
        ),
        title: "Identidade Visual e Design",
        description: "Criação de marcas, design para posts e materiais gráficos que transmitem profissionalismo e confiança instantânea ao seu público."
    }
];

const Deliverables = () => {
    return (
        <section className="deliverables fade-up" id="entregaveis">
            <div className="container">
                <div className="deliverables-grid">
                    <div className="deliverables-content">
                        <div className="section-header">
                            <h2>Nossas Especialidades</h2>
                            <p>Soluções completas de audiovisual e marketing para elevar o nível da sua comunicação.</p>
                        </div>

                        <div className="deliverables-list">
                            {deliverablesData.map((item, index) => (
                                <div className="deliverable-item" key={index}>
                                    <div className="deliverable-icon">{item.icon}</div>
                                    <div className="deliverable-text">
                                        <h3>{item.title}</h3>
                                        <p>{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="deliverables-image">
                        <div className="image-stack">
                            <img
                                src="https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=600&q=80"
                                alt="Agência de Criação"
                                className="img-main"
                            />
                            <img
                                src="https://images.unsplash.com/photo-1616423640778-28d1b53229bd?w=500&q=80"
                                alt="Câmera Fotográfica"
                                className="img-secondary"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Deliverables;
