import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyConsult from './components/WhyConsult';
import Specialties from './components/Specialties';
import About from './components/About';
import Treatments from './components/Treatments';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import DiscoveryCallCTA from './components/DiscoveryCallCTA';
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
        <About />
        <Treatments />
        <Testimonials />
        <Pricing />
        <DiscoveryCallCTA />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;