import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    text: "The Healthy Green Bowl was a revelation! Fresh, flavorful, and perfectly balanced. The delivery was incredibly fast too.",
    author: "Sarah Johnson",
    role: "Food Blogger",
  },
  {
    text: "Exquisite presentation and even better taste. The Truffle Pasta is a must-try for anyone who appreciates fine dining.",
    author: "Michael Chen",
    role: "Restaurant Critic",
  },
  {
    text: "Dami Restaurant has become my go-to for dinner. The convenience doesn't compromise the high-end quality I expect.",
    author: "Emma Williams",
    role: "Tech Executive",
  },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const textRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    gsap.fromTo(textRef.current,
      { opacity: 0, x: 20 },
      { opacity: 1, x: 0, duration: 1, ease: 'power2.out' }
    );
  }, [index]);

  return (
    <section className="testimonials-section py-24 bg-black/5">
      <div className="container testimonials-container text-center">
        <Quote className="mx-auto text-primary-green mb-8 opacity-20" size={64} />
        
        <div ref={textRef} className="max-w-3xl mx-auto min-h-[200px] flex flex-col justify-center">
          <p className="text-3xl font-medium mb-8 leading-relaxed italic text-black/80">
            "{testimonials[index].text}"
          </p>
          <div className="flex justify-center gap-1 mb-4 text-primary-orange">
            {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
          </div>
          <h4 className="text-xl font-bold">{testimonials[index].author}</h4>
          <span className="text-sm font-bold tracking-widest uppercase text-black/40">{testimonials[index].role}</span>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button 
              key={i}
              onClick={() => setIndex(i)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${i === index ? 'bg-primary-green w-8' : 'bg-black/10'}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
