import React, { useState, useEffect, useRef } from 'react';

import HeroSection from '../components/Care/HeroSection';
import CategoryNavigation from '../components/Care/CategoryNavigation';
import ClothingContent from '../components/Care/ClothingContent';
import AccessoriesContent from '../components/Care/AccessoriesContent';
import FootwearContent from '../components/Care/FootwearContent';
import ProfessionalCare from '../components/Care/ProfessionalCare';

const Care = () => {
  const [activeCategory, setActiveCategory] = useState('clothing');
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Pass category + setter to CategoryNavigation for controlled component
  // Note: your provided CategoryNavigation lacked props in the main page, so we added them now.

  const renderContent = () => {
    switch (activeCategory) {
      case 'clothing':
        return <ClothingContent />;
      case 'accessories':
        return <AccessoriesContent />;
      case 'footwear':
        return <FootwearContent />;
      default:
        return <ClothingContent />;
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#ffffff' }}>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }
      `}</style>

      <HeroSection />
      <CategoryNavigation activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      <div
        ref={sectionRef}
        style={{ maxWidth: '1200px', margin: '0 auto', padding: '60px 20px' }}
        className={isVisible ? 'fade-in-up' : ''}
      >
        {renderContent()}

        {/* <ProfessionalCare /> */}
      </div>
    </div>
  );
};

export default Care;
