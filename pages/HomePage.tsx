import React from 'react';
import Hero from '../components/Hero';
import ChannelPartners from '../components/ChannelPartners';
import Services from '../components/Services';
import AMCCalculator from '../components/AMCCalculator';
import WhyChooseUs from '../components/WhyChooseUs';
import CTA from '../components/CTA';
import Contact from '../components/Contact';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <ChannelPartners />
      <Services />
      <AMCCalculator />
      <WhyChooseUs />
      <CTA />
      <Contact />
    </>
  );
};

export default HomePage;
