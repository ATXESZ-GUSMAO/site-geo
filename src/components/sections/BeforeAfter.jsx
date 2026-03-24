import React, { useState } from 'react';
import './BeforeAfter.css';

const BeforeAfter = () => {
    const [sliderPos, setSliderPos] = useState(50);

    const handleSliderChange = (e) => {
        setSliderPos(e.target.value);
    };

    return (
        <section className="before-after fade-up" id="projetos-destaque">
            <div className="container">
                <div className="section-header text-center">
                    <h2>Nossas Criações</h2>
                    <p>Identidades visuais desenvolvidas estrategicamente para cada marca.</p>
                </div>

                <div className="slider-wrapper">
                    <div className="image-container">
                        <img
                            src="/exemplo2.jpg"
                            alt="Projeto de Identidade Visual 2"
                            className="image-after"
                        />
                        <div
                            className="image-before-wrapper"
                            style={{ width: `${sliderPos}%` }}
                        >
                            <img
                                src="/exemplo1.jpg"
                                alt="Projeto de Identidade Visual 1"
                                className="image-before"
                            />
                        </div>

                        <input
                            type="range"
                            min="0"
                            max="100"
                            value={sliderPos}
                            onChange={handleSliderChange}
                            className="slider-input"
                        />

                        <div className="slider-line" style={{ left: `${sliderPos}%` }}>
                            <div className="slider-button">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <polyline points="15 18 9 12 15 6"></polyline>
                                    <polyline points="9 18 15 12 9 6" transform="translate(12, 0) scale(-1, 1) translate(-12, 0)"></polyline>
                                </svg>
                            </div>
                        </div>

                        <span className="label-before" style={{ opacity: sliderPos > 20 ? 1 : 0 }}>Projeto 1</span>
                        <span className="label-after" style={{ opacity: sliderPos < 80 ? 1 : 0 }}>Projeto 2</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BeforeAfter;
