import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowLeft, ArrowRight } from 'lucide-react';

// Import images
import plateGreen from '../assets/images/plate_green.png';
import plateOlive from '../assets/images/plate_olive.png';
import plateOrange from '../assets/images/plate_orange.png';
import platePasta from '../assets/images/plate_pasta_tomato_1774194131865.png';
import plateChickenMomo from '../assets/images/plate_chicken_momo.png';
import plateBuffaloWings from '../assets/images/plate_buffalo_wings.png';
import plateThakaliDalBhat from '../assets/images/plate_thakali_dal_bhat.png';

const dishes = [
  { id: 1, name: 'Breakfast', title: 'Healthy Green Bowl', description: 'A vibrant mix of fresh greens, avocado, and nutrient-rich grains to start your day with energy.', color: '#77BC1F', image: plateGreen },
  { id: 2, name: 'Lunch', title: 'Grilled Salmon Herb', description: 'Expertly grilled salmon served with artisan herb butter and seasonal roasted asparagus.', color: '#A2AA31', image: plateOlive },
  { id: 3, name: 'Dinner', title: 'Roasted Citrus Glaze', description: 'Slow-roasted salmon with a tangy orange citrus glaze and smooth carrot puree for a gourmet evening.', color: '#FF6B00', image: plateOrange },
  { id: 4, name: 'Steamed', title: 'Chicken Momo Delights', description: 'Authentic steamed chicken dumplings served with a special spicy roasted tomato and sesame chutney.', color: '#F39C12', image: plateChickenMomo },
  { id: 5, name: 'Appetizer', title: 'Spicy Buffalo Wings', description: 'Crispy chicken wings tossed in our signature spicy buffalo sauce, served with cool ranch dressing.', color: '#E74C3C', image: plateBuffaloWings },
  { id: 6, name: 'Traditional', title: 'Thakali Dal Bhat', description: 'An authentic Nepalese platter featuring lentil soup, rice, seasonal vegetable curries, and tangy pickles.', color: '#E67E22', image: plateThakaliDalBhat },
];

const HeroCarousel = () => {
  const [index, setIndex] = useState(0);
  const carouselRef = useRef(null);
  const mainDishRef = useRef(null);
  const bgAccentRef = useRef(null);
  const textRef = useRef(null);
  const satellitesRef = useRef([]);

  const tlRef = useRef(null);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % dishes.length);
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + dishes.length) % dishes.length);
  };

  useEffect(() => {
    const dish = dishes[index];
    
    // Update dynamic primary color globally
    document.documentElement.style.setProperty('--dynamic-primary', dish.color);
    
    if (tlRef.current) {
      tlRef.current.kill();
    }
    
    const tl = gsap.timeline({ defaults: { ease: 'power4.inOut', duration: 1.2 } });
    tlRef.current = tl;

    tl.to(bgAccentRef.current, { backgroundColor: dish.color }, 0);
    tl.fromTo(mainDishRef.current, 
      { scale: 0.8, opacity: 0, rotation: -45 },
      { scale: 1, opacity: 1, rotation: 0 },
      0.1
    );

    satellitesRef.current.forEach((el, i) => {
      if (el) {
        tl.to(el, {
          rotation: ((index * -60) + (i * 60)) + "_short", 
          duration: 1.5,
          ease: 'power3.out'
        }, 0);
      }
    });
    
    return () => tl.kill();
  }, [index]);

  return (
    <section ref={carouselRef} className="hero-section">
      <div ref={bgAccentRef} className="hero-bg-accent" />

      <div className="container hero-container">
        <div ref={textRef} className="hero-content">
          <span className="hero-category text-primary-active font-bold uppercase tracking-widest text-sm mb-4 block">
            {dishes[index].name}
          </span>
          <h1 className="hero-title">
            Delicious <br />
            <span className="text-primary-active">
              {dishes[index].title.split(' ')[0]}
            </span> {dishes[index].title.split(' ').slice(1).join(' ')}
          </h1>
          <p className="hero-description">{dishes[index].description}</p>
          <button className="hero-cta bg-primary-active">
            Quench Now
          </button>
        </div>

        <div className="hero-visuals">
          <div className="hero-dotted-arc" />
          
          <div className="hero-main-dish-wrapper">
            <div className="hero-main-dish-frame">
              <img ref={mainDishRef} src={dishes[index].image} alt={dishes[index].title} className="hero-main-dish" />
            </div>
          </div>

          <div className="hero-satellites">
             {dishes.map((dish, i) => (
               <div 
                key={dish.id}
                ref={el => satellitesRef.current[i] = el}
                className="hero-satellite-rotator"
                style={{ transform: `rotate(${(i * 60) - 60}deg)` }}
               >
                 <div className="hero-satellite-translator" onClick={() => setIndex(i)}>
                   <img src={dish.image} className="hero-satellite-img" alt="satellite dish" />
                 </div>
               </div>
             ))}
          </div>

          <div className="hero-nav">
            <button onClick={handlePrev} className="hero-nav-btn"><ArrowLeft /></button>
            <button onClick={handleNext} className="hero-nav-btn"><ArrowRight /></button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
