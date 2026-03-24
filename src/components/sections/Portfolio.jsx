import { useState } from 'react';
import './Portfolio.css';

const projects = [
    {
        id: 1,
        title: 'Campanha de Lançamento',
        category: 'Videomaker',
        image: 'https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?auto=format&fit=crop&w=800&q=80',
        description: 'Captação cinematográfica para produto.'
    },
    {
        id: 2,
        title: 'Gestão Instagram - Estética',
        category: 'Social Media',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80',
        description: 'Design e linha editorial para clínica.'
    },
    {
        id: 3,
        title: 'Cobertura de Evento Tech',
        category: 'Videomaker',
        image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
        description: 'Highlights e Aftermovie de conferência.'
    },
    {
        id: 4,
        title: 'Rebranding Visual',
        category: 'Design',
        image: 'https://images.unsplash.com/photo-1560414239-d28a14ce7064?auto=format&fit=crop&w=800&q=80',
        description: 'Nova paleta, logo e templates.'
    }
];

const Portfolio = () => {
    const [activeCategory, setActiveCategory] = useState('Todos');
    const categories = ['Todos', 'Videomaker', 'Social Media', 'Design'];

    const filteredProjects = activeCategory === 'Todos'
        ? projects
        : projects.filter(p => p.category === activeCategory);

    return (
        <section id="portfolio" className="section portfolio-section">
            <div className="container">
                <div className="section-header fade-up">
                    <h2 className="section-title">Portfólio</h2>
                    <p className="section-subtitle">Obras que falam por si. Explore nossos projetos mais recentes.</p>
                </div>

                <div className="portfolio-filters fade-up">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                <div className="portfolio-grid">
                    {filteredProjects.map((project, index) => (
                        <div
                            key={project.id}
                            className="portfolio-item fade-up"
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <div className="portfolio-image-wrapper">
                                <img src={project.image} alt={project.title} className="portfolio-image" loading="lazy" />
                                <div className="portfolio-overlay">
                                    <div className="portfolio-info">
                                        <span className="portfolio-category">{project.category}</span>
                                        <h3 className="portfolio-item-title">{project.title}</h3>
                                        <p className="portfolio-desc">{project.description}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Portfolio;
