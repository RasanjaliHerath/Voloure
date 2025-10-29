import React from 'react';
import bgImage from "../../assets/SG.webp";

const HeroSection = () => (
  <div
    style={{
      backgroundImage: `linear-gradient(135deg, rgba(26, 26, 26, 0.8), rgba(45, 45, 45, 0.8)), url(${bgImage})`,
      color: '#ffffff',
      padding: '120px 20px 80px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden',
      backgroundSize: 'cover',
      backgroundPosition: 'center center',
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}
    />
    <div
      style={{
        maxWidth: '800px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <h1
        style={{
          fontSize: '3.5rem',
          fontWeight: '700',
          marginBottom: '24px',
          background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: '1.2',
        }}
      >
        Size Guide
      </h1>
      <p
        style={{
          fontSize: '1.25rem',
          marginBottom: '40px',
          color: '#e0e0e0',
          lineHeight: '1.6',
          maxWidth: '600px',
          margin: '0 auto 40px',
        }}
      >
        Find your perfect fit with our comprehensive sizing guide for clothing, footwear, and accessories
      </p>
    </div>
  </div>
);

export default HeroSection;
