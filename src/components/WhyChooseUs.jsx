import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { UtensilsCrossed, Clock, Award, ShieldCheck } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    icon: <UtensilsCrossed size={32} />,
    title: 'Master Chefs',
    description: 'Our kitchen is led by world-class chefs with a passion for innovation and flavor.',
  },
  {
    icon: <Clock size={32} />,
    title: 'Fast Delivery',
    description: 'Enjoy restaurant-quality meals delivered hot and fresh to your doorstep in minutes.',
  },
  {
    icon: <Award size={32} />,
    title: 'Gourmet Quality',
    description: 'We use only the finest, locally-sourced ingredients to ensure top-tier taste.',
  },
  {
    icon: <ShieldCheck size={32} />,
    title: 'Hygiene First',
    description: 'Your health is our priority. We maintain the highest standards of safety and cleanliness.',
  },
];

const WhyChooseUs = () => {
  const sectionRef = useRef(null);
  const featureRefs = useRef([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    gsap.fromTo(featureRefs.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        stagger: 0.15,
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
    <section ref={sectionRef} className="features-section py-24 bg-white">
      <div className="container features-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <div 
              key={i} 
              ref={el => featureRefs.current[i] = el}
              className="feature-card p-10 rounded-[3rem] border border-black/5 hover:border-primary-active/20 hover:bg-primary-active/10 transition-all duration-500"
            >
              <div className="feature-icon mb-6 p-4 w-fit rounded-2xl bg-black/5 text-primary-active">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-black/60 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
