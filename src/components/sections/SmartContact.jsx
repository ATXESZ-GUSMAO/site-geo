import React, { useState } from 'react';
import './SmartContact.css';

const SmartContact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        projectType: 'social-media',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Format message for WhatsApp
        const text = `Olá, meu nome é ${formData.name}. Gostaria de falar sobre um projeto ${formData.projectType}. %0A%0A${formData.message}`;
        const whatsappUrl = `https://wa.me/5511999999999?text=${text}`;
        window.open(whatsappUrl, '_blank');
    };

    return (
        <section className="smart-contact fade-up" id="contato">
            <div className="container">
                <div className="contact-wrapper">
                    <div className="contact-info">
                        <h2>Pronto para transformar seu espaço?</h2>
                        <p>Dê o primeiro passo para o ambiente dos seus sonhos. Entre em contato para agendarmos uma conversa sem compromisso.</p>

                        <div className="contact-details">
                            <div className="contact-detail-item">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                </svg>
                                <span>(11) 99999-9999</span>
                            </div>
                            <div className="contact-detail-item">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                    <polyline points="22,6 12,13 2,6"></polyline>
                                </svg>
                                <span>contato@geoconnect.com.br</span>
                            </div>
                            <div className="contact-detail-item">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                    <circle cx="12" cy="10" r="3"></circle>
                                </svg>
                                <span>São Paulo, SP</span>
                            </div>
                        </div>
                    </div>

                    <div className="contact-form-container">
                        <form onSubmit={handleSubmit} className="contact-form">
                            <div className="form-group">
                                <label htmlFor="name">Nome Completo</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Seu nome"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="email">E-mail</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="seu@email.com"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Telefone/WhatsApp</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        placeholder="(00) 00000-0000"
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="projectType">Tipo de Projeto</label>
                                <div className="select-wrapper">
                                    <select
                                        id="projectType"
                                        name="projectType"
                                        value={formData.projectType}
                                        onChange={handleChange}
                                    >
                                        <option value="social-media">Gestão de Redes Sociais</option>
                                        <option value="identidade-visual">Identidade Visual</option>
                                        <option value="captacao">Captação e Cobertura</option>
                                        <option value="outro">Outro Serviço</option>
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="message">Mensagem (Opcional)</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="4"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Conte um pouco sobre o que você deseja para o seu espaço..."
                                ></textarea>
                            </div>

                            <button type="submit" className="submit-btn">
                                <span>Enviar Mensagem via WhatsApp</span>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M5 12h14"></path>
                                    <path d="M12 5l7 7-7 7"></path>
                                </svg>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SmartContact;
