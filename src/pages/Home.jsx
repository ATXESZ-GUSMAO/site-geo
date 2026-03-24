import React from 'react';
import Hero from '../components/sections/Hero';
import Portfolio from '../components/sections/Portfolio';
import BeforeAfter from '../components/sections/BeforeAfter';
import HowItWorks from '../components/sections/HowItWorks';
import Deliverables from '../components/sections/Deliverables';
import Testimonials from '../components/sections/Testimonials';
import About from '../components/sections/About';
import SmartContact from '../components/sections/SmartContact';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            <Portfolio />
            <BeforeAfter />
            <HowItWorks />
            <Deliverables />
            <Testimonials />
            <About />
            <SmartContact />
        </div>
    );
};

export default Home;
