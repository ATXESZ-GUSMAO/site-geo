import React from 'react';
import './Testimonials.css';

const testimonialsData = [
    {
        quote: "A melhor escolha que nós poderíamos ter feito! Foi um divisor de águas fundamental na nossa empresa, um olhar atento, um profissional dedicado e de uma maestria ímpar no que se propõe a fazer. Muito satisfeita com a qualidade do serviço e não largo mais",
        name: "Soares Eventos",
        project: "Gestão e Captação"
    },
    {
        quote: "Queria deixar aqui meu breve feedback. Está sendo um divisor de águas no marketing da Newlimp. Pessoal disposto a agregar na empresa... sem dúvidas foi nossa melhor escolha. Tamo junto e é só o começo",
        name: "Matheus - New Limp",
        project: "Estratégia e Redes Sociais"
    },
    {
        quote: "Estou muito satisfeita com a assessoria, excelente profissional, sempre a disposição, super atualizado, atencioso, estou muito feliz com a escolha que fiz.",
        name: "Bolo com Cafe - JP",
        project: "Assessoria e Identidade"
    }
];

const Testimonials = () => {
    return (
        <section className="testimonials fade-up" id="depoimentos">
            <div className="container">
                <div className="section-header text-center">
                    <h2>O que nossos clientes dizem</h2>
                    <p>Experiências reais de quem já transformou seu espaço conosco.</p>
                </div>

                <div className="testimonials-grid">
                    {testimonialsData.map((testimonial, index) => (
                        <div className="testimonial-card" key={index}>
                            <div className="quote-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                </svg>
                            </div>
                            <p className="testimonial-quote">"{testimonial.quote}"</p>
                            <div className="testimonial-author">
                                <h4>{testimonial.name}</h4>
                                <span>{testimonial.project}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
