import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyConsult from './components/WhyConsult';
import Specialties from './components/Specialties';
import Treatments from './components/Treatments';
import DiscoveryCallCTA from './components/DiscoveryCallCTA';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <WhyConsult />
        <Specialties />
        <Treatments />
        <DiscoveryCallCTA />
        <About />
        <Testimonials />
        <Pricing />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;