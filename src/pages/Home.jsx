import React, { useEffect } from 'react';
import HeroCarousel from '../components/HeroCarousel';
import About from '../components/About';
import PopularDishes from '../components/PopularDishes';
import WhyChooseUs from '../components/WhyChooseUs';
import Testimonials from '../components/Testimonials';

const Home = () => {
  return (
    <>
      <HeroCarousel />
      <About />
      <PopularDishes />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
};

export default Home;
