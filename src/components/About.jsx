import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import aboutImg from '../assets/images/about_image.png';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    // GSAP ScrollTrigger Animation
    gsap.fromTo(textRef.current.children, 
      { opacity: 0, y: 50 },
      { 
        opacity: 1, 
        y: 0, 
        stagger: 0.2, 
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    gsap.fromTo(imageRef.current,
      { opacity: 0, scale: 0.9, x: 100 },
      { 
        opacity: 1, 
        scale: 1, 
        x: 0,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 70%',
          toggleActions: 'play none none reverse',
        }
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="about-section">
      <div className="container about-container">
        <div ref={textRef} className="about-content">
          <span className="about-subtitle uppercase tracking-[0.3em] text-black/40 font-bold mb-4 block">Our Story</span>
          <h2 className="about-title text-5xl font-black mb-8 leading-tight">
            Crafting Culinary <br />
            <span className="text-primary-active">Masterpieces</span> Daily
          </h2>
          <p className="about-description text-lg text-black/60 mb-8 leading-relaxed">
            At Dami Restaurant, we believe that every meal is an opportunity to create a memory. Our master chefs combine traditional techniques with modern culinary art to bring you dishes that are as beautiful as they are delicious.
          </p>
          <div className="about-stats flex gap-12 mt-12">
            <div className="stat-item">
              <span className="stat-number text-4xl font-black block">15+</span>
              <span className="stat-label text-sm uppercase font-bold text-black/40">Years Exp</span>
            </div>
            <div className="stat-item">
              <span className="stat-number text-4xl font-black block">50+</span>
              <span className="stat-label text-sm uppercase font-bold text-black/40">Gourmet Dishes</span>
            </div>
            <div className="stat-item">
              <span className="stat-number text-4xl font-black block">12</span>
              <span className="stat-label text-sm uppercase font-bold text-black/40">Master Chefs</span>
            </div>
          </div>
        </div>
        
        <div className="about-image-wrapper">
          <img ref={imageRef} src={aboutImg} alt="Culinary Art" className="about-image" />
          <div className="about-image-accent absolute -bottom-10 -left-10 w-40 h-40 bg-primary-orange/20 rounded-full blur-3xl z-0" />
        </div>
      </div>
    </section>
  );
};

export default About;
