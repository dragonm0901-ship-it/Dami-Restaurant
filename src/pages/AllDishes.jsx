import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

// Import all images
import plate1 from '../assets/images/plate_green.png';
import plate2 from '../assets/images/plate_popular_1.png';
import plate3 from '../assets/images/plate_popular_2.png';
import plate4 from '../assets/images/plate_pasta_tomato_1774194131865.png';
import plate5 from '../assets/images/plate_beef_steak_1774194150546.png';
import plate6 from '../assets/images/plate_fruit_pancake_1774194168887.png';
import plateBuffaloWings from '../assets/images/plate_buffalo_wings.png';
import plateChickenMomo from '../assets/images/plate_chicken_momo.png';
import plateThakaliDalBhat from '../assets/images/plate_thakali_dal_bhat.png';
import plateChickenChowmein from '../assets/images/plate_chicken_chowmein.png';
import plateSadekoChoila from '../assets/images/plate_sadeko_choila.png';
import plateSelRoti from '../assets/images/plate_sel_roti.png';
import plateOlive from '../assets/images/plate_olive.png';
import plateOrange from '../assets/images/plate_orange.png';
import aboutImage from '../assets/images/about_image.png';

gsap.registerPlugin(ScrollTrigger);

const allDishes = [
  { id: 1, name: 'Garden Fresh Salad', type: 'Breakfast', price: '$12.00', image: plate1 },
  { id: 2, name: 'Truffle Pasta', type: 'Lunch', price: '$22.00', image: plate2 },
  { id: 3, name: 'Chocolate Fondant', type: 'Dinner', price: '$15.00', image: plate3 },
  { id: 4, name: 'Classic Tomato Pasta', type: 'Italian', price: '$18.00', image: plate4 },
  { id: 5, name: 'Premium Ribeye Steak', type: 'Dinner', price: '$35.00', image: plate5 },
  { id: 6, name: 'Berry Bliss Pancakes', type: 'Breakfast', price: '$14.00', image: plate6 },
  { id: 7, name: 'Spicy Buffalo Wings', type: 'Appetizer', price: '$16.00', image: plateBuffaloWings },
  { id: 8, name: 'Steamed Chicken Momo', type: 'Dinner', price: '$18.00', image: plateChickenMomo },
  { id: 9, name: 'Thakali Dal Bhat', type: 'Lunch', price: '$25.00', image: plateThakaliDalBhat },
  { id: 10, name: 'Chicken Chowmein', type: 'Lunch', price: '$16.00', image: plateChickenChowmein },
  { id: 11, name: 'Sadeko Choila', type: 'Appetizer', price: '$14.00', image: plateSadekoChoila },
  { id: 12, name: 'Sel Roti with Curry', type: 'Breakfast', price: '$10.00', image: plateSelRoti },
  { id: 13, name: 'Olive Delight Plate', type: 'Dinner', price: '$20.00', image: plateOlive },
  { id: 14, name: 'Orange Zest Platter', type: 'Dessert', price: '$12.00', image: plateOrange },
];

const AllDishes = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // Staggered Entrance for cards
    gsap.fromTo(cardRefs.current,
      { opacity: 0, scale: 0.8, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="pt-32 pb-24 overflow-hidden bg-[#fbfbfb] min-h-screen">
      <div className="container">
        
        <div className="flex items-center gap-4 mb-12">
           <Link to="/" className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center hover:bg-black/5 hover:scale-105 transition-all">
             <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
           </Link>
           <div>
             <span className="uppercase tracking-[0.3em] text-black/40 font-bold text-sm block">Full Menu</span>
             <h1 className="text-4xl font-black">All Our Dishes</h1>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {allDishes.map((dish, i) => (
            <div 
              key={dish.id} 
              ref={el => cardRefs.current[i] = el}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-black/5 flex flex-col group"
            >
              <div className="aspect-square rounded-full bg-black/5 mb-6 overflow-hidden flex items-center justify-center group-hover:-translate-y-2 transition-transform duration-300">
                <img 
                  src={dish.image} 
                  alt={dish.name} 
                  className="w-4/5 h-4/5 object-cover rounded-full group-hover:scale-110 transition-transform duration-500 shadow-md" 
                />
              </div>
              <div className="flex-1 text-center flex flex-col">
                <span className="text-xs font-bold tracking-widest uppercase text-primary-active mb-2">{dish.type}</span>
                <h3 className="text-lg font-bold mb-2 flex-1">{dish.name}</h3>
                <span className="text-xl font-black mb-4">{dish.price}</span>
                
                <button className="mt-auto w-full flex items-center justify-center gap-2 mx-auto hero-cta bg-primary-active text-white border-0" style={{ padding: '0.9rem 2.2rem', fontSize: '1rem' }}>
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AllDishes;
