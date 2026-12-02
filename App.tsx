import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ChannelPartners from './components/ChannelPartners';
import Services from './components/Services';
import AMCCalculator from './components/AMCCalculator';
import WhyChooseUs from './components/WhyChooseUs';
import CTA from './components/CTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AIChatBot from './components/AIChatBot';

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-primary-600 selection:text-white">
      <Header />
      <main className="flex-grow">
        <Hero />
        <ChannelPartners />
        <Services />
        <AMCCalculator />
        <WhyChooseUs />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <AIChatBot />
    </div>
  );
};

export default App;
