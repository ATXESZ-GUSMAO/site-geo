import React from 'react';
import { TrendingUp, Users, DollarSign } from 'lucide-react';
import './Results.css';

const Results = () => {
    return (
        <section className="results-section fade-up" id="resultados">
            <div className="container">
                <div className="section-header text-center">
                    <h2>Resultados Comprovados</h2>
                    <p>Contra números não há argumentos. Veja o impacto real da nossa gestão nos perfis dos nossos clientes.</p>
                </div>

                <div className="results-grid">
                    <div className="result-card">
                        <div className="result-icon">
                            <TrendingUp size={32} />
                        </div>
                        <h3 className="result-metric">+340%</h3>
                        <p className="result-label">Engajamento Orgânico</p>
                        <p className="result-insight">Crescimento exponencial nas interações, salvamentos e compartilhamentos do perfil nos primeiros 90 dias de gestão estratégica.</p>
                    </div>

                    <div className="result-card highlight">
                        <div className="result-icon">
                            <DollarSign size={32} />
                        </div>
                        <h3 className="result-metric">+45%</h3>
                        <p className="result-label">Aumento em Vendas</p>
                        <p className="result-insight">Conversão direta através de um funil de conteúdo bem definido, direcionando o público qualificado direto para o fechamento.</p>
                    </div>

                    <div className="result-card">
                        <div className="result-icon">
                            <Users size={32} />
                        </div>
                        <h3 className="result-metric">+15k</h3>
                        <p className="result-label">Novos Seguidores Reais</p>
                        <p className="result-insight">Atração de público-alvo com real potencial de compra através de vídeos virais, cortes estratégicos e roteiros magnéticos.</p>
                    </div>
                </div>

                <div className="results-proof">
                    <div className="proof-image-wrapper">
                        <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Gráfico de crescimento no Instagram e Antes e Depois" className="proof-image" />
                        <div className="proof-caption">Acompanhamento transparente das métricas e dados de alcance direto do painel profissional.</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Results;
