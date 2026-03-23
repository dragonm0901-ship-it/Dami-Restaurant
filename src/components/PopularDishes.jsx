import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import existing images
import plate1 from '../assets/images/plate_green.png';
import plate2 from '../assets/images/plate_popular_1.png';
import plate3 from '../assets/images/plate_popular_2.png';
// Import new images
import plateBuffaloWings from '../assets/images/plate_buffalo_wings.png';
import plateChickenMomo from '../assets/images/plate_chicken_momo.png';
import plateThakaliDalBhat from '../assets/images/plate_thakali_dal_bhat.png';
import plateChickenChowmein from '../assets/images/plate_chicken_chowmein.png';
import plateSadekoChoila from '../assets/images/plate_sadeko_choila.png';
import plateSelRoti from '../assets/images/plate_sel_roti.png';

gsap.registerPlugin(ScrollTrigger);

const popularDishes = [
  { id: 1, name: 'Garden Fresh Salad', type: 'Breakfast', price: '$12.00', image: plate1 },
  { id: 2, name: 'Truffle Pasta', type: 'Lunch', price: '$22.00', image: plate2 },
  { id: 3, name: 'Chocolate Fondant', type: 'Dinner', price: '$15.00', image: plate3 },
  { id: 4, name: 'Spicy Buffalo Wings', type: 'Appetizer', price: '$16.00', image: plateBuffaloWings },
  { id: 5, name: 'Steamed Chicken Momo', type: 'Dinner', price: '$18.00', image: plateChickenMomo },
  { id: 6, name: 'Thakali Dal Bhat', type: 'Lunch', price: '$25.00', image: plateThakaliDalBhat },
];

import { Link } from 'react-router-dom';

const PopularDishes = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Staggered Entrance for cards
    gsap.fromTo(cardRefs.current,
      { opacity: 0, scale: 0.8, y: 100 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        stagger: 0.2,
        duration: 1.2,
        ease: 'back.out(1.7)',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="popular-section overflow-hidden">
      <div className="container popular-container py-24">
        <div className="text-center mb-16">
          <span className="uppercase tracking-[0.3em] text-black/40 font-bold mb-4 block">Specialties</span>
          <h2 className="text-5xl font-black mb-4">Our Popular Dishes</h2>
          <p className="text-lg text-black/60 max-w-2xl mx-auto">
            Each dish is crafted with the finest ingredients and a passion for flavor that will leave you wanting more.
          </p>
        </div>

        <div className="popular-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {popularDishes.map((dish, i) => (
            <div 
              key={dish.id} 
              ref={el => cardRefs.current[i] = el}
              className="popular-card relative group"
            >
              <div className="popular-image-wrapper bg-black/5">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="popular-dish-img" 
                />
              </div>
              <div className="popular-details mt-8 text-center px-4">
                <span className="text-sm font-bold tracking-widest uppercase text-primary-active mb-2 block">{dish.type}</span>
                <h3 className="text-2xl font-bold mb-2">{dish.name}</h3>
                <span className="text-xl font-black">{dish.price}</span>
                
                <button className="mt-8 flex items-center justify-center gap-2 mx-auto hero-cta bg-primary-active text-white border-0" style={{ padding: '0.9rem 2.2rem', fontSize: '1rem' }}>
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-24 pt-8 flex justify-center">
          <Link to="/dishes" className="hero-cta bg-white text-black border border-black/10 text-sm py-3 px-8 hover:bg-black/5 flex items-center gap-2 no-underline">
            View All Dishes
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PopularDishes;
