import React, { useState, useEffect, useRef } from 'react';
import bgImage from '../assets/A.webp'; // Adjust path & file type


const Accessibility = () => {
  const [activeSection, setActiveSection] = useState('overview'); // Used internally for rendering both needed sections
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

  const HeroSection = () => (
  <div
    style={{
      position: 'relative',
      color: '#ffffff',
      padding: '120px 20px 80px',
      textAlign: 'center',
      overflow: 'hidden',
      backgroundImage: `linear-gradient(135deg, rgba(26, 26, 26, 0.8), rgba(45, 45, 45, 0.8)), url(${bgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
    }}
  >
      <div
        style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          maxWidth: '800px',
          margin: '0 auto',
          position: 'relative',
          zIndex: 2
        }}
      >
        {/* <div style={{ fontSize: '4rem', marginBottom: '20px' }}>♿</div> */}
        <h1
          style={{
            fontSize: '3.5rem',
            fontWeight: '700',
            marginBottom: '24px',
            background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: '1.2'
          }}
        >
          Accessibility
        </h1>
        <p
          style={{
            fontSize: '1.25rem',
            marginBottom: '40px',
            color: '#e0e0e0',
            lineHeight: '1.6',
            maxWidth: '600px',
            margin: '0 auto 40px'
          }}
        >
          We're committed to making our fashion showcase website accessible to everyone, regardless of ability or technology used
        </p>
      </div>
    </div>
  );

  const ContentSection = ({ title, children, icon }) => (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '32px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
        border: '1px solid #f0f0f0'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          marginBottom: '24px',
          gap: '12px'
        }}
      >
        <span style={{ fontSize: '2rem' }}>{icon}</span>
        <h3
          style={{
            fontSize: '1.8rem',
            fontWeight: '700',
            color: '#333333',
            margin: 0
          }}
        >
          {title}
        </h3>
      </div>
      {children}
    </div>
  );

  const renderCommitments = () => (
    <ContentSection title="Our Accessibility Commitment" icon="🤝">
      <p style={{ color: '#666666', lineHeight: '1.8', fontSize: '1.1rem', marginBottom: '24px' }}>
        At LUXE, we believe that luxury fashion inspiration should be accessible to everyone. We are committed to providing 
        an inclusive digital experience that accommodates users of all abilities and helps everyone enjoy our 
        fashion showcase content.
      </p>

      <div
        style={{
          backgroundColor: '#e8f4fd',
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid #bde0ff',
          marginBottom: '24px'
        }}
      >
        <h4
          style={{
            fontSize: '1.3rem',
            fontWeight: '600',
            marginBottom: '16px',
            color: '#0066cc'
          }}
        >
          Our Mission
        </h4>
        <p style={{ color: '#0066cc', lineHeight: '1.7', margin: 0 }}>
          To create a fashion showcase website that is usable by people with diverse abilities, including those who use 
          assistive technologies such as screen readers, voice recognition software, and alternative 
          navigation methods.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px',
          marginTop: '24px'
        }}
      >
        {[
          {
            title: 'Universal Design',
            description: 'We design with accessibility in mind from the start, ensuring our fashion content is viewable by all',
            icon: '🌐',
          },
          {
            title: 'Continuous Improvement',
            description: 'We regularly test and improve our accessibility features based on user feedback',
            icon: '📈',
          },
          {
            title: 'Expert Consultation',
            description: 'We work with accessibility experts to guide our website improvements',
            icon: '👥',
          },
          {
            title: 'Legal Compliance',
            description: 'We strive to meet or exceed accessibility laws and international standards',
            icon: '⚖️',
          }
        ].map((principle, index) => (
          <div
            key={index}
            style={{
              backgroundColor: '#f8f9fa',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid #e9ecef',
              textAlign: 'center'
            }}
          >
            <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>{principle.icon}</div>
            <h4
              style={{
                fontSize: '1.1rem',
                fontWeight: '600',
                marginBottom: '8px',
                color: '#333333'
              }}
            >
              {principle.title}
            </h4>
            <p style={{ color: '#666666', fontSize: '0.9rem', lineHeight: '1.5', margin: 0 }}>
              {principle.description}
            </p>
          </div>
        ))}
      </div>
    </ContentSection>
  );

  const renderOngoingImprovements = () => (
    <ContentSection title="Ongoing Improvements" icon="🔄">
      <p style={{ color: '#666666', lineHeight: '1.8', marginBottom: '24px' }}>
        Accessibility is an ongoing journey, not a destination. We continuously work to improve 
        our fashion showcase website's accessibility through regular audits, user testing, and feature updates.
      </p>

      <div
        style={{
          backgroundColor: '#d4edda',
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid #c3e6cb',
          marginBottom: '32px'
        }}
      >
        <h4 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '16px', color: '#155724' }}>
          Recent Improvements (2024)
        </h4>
        <ul style={{ color: '#155724', lineHeight: '1.7', paddingLeft: '20px', margin: 0 }}>
          <li>Enhanced keyboard navigation throughout all fashion content</li>
          <li>Improved screen reader announcements for fashion image descriptions</li>
          <li>Added high contrast mode option for viewing fashion photos</li>
          <li>Implemented skip links for faster content navigation</li>
          <li>Updated all fashion images with descriptive alt text</li>
          <li>Improved form accessibility for contact and newsletter features</li>
        </ul>
      </div>

      <div style={{ marginBottom: '32px' }}>
        <h4 style={{ fontSize: '1.3rem', fontWeight: '600', marginBottom: '20px', color: '#333333' }}>
          Upcoming Improvements (2025)
        </h4>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
          {[
            {
              quarter: 'Q1 2025',
              improvements: [
                'Voice search functionality for fashion content discovery',
                'Enhanced mobile accessibility features',
                'Improved fashion image description capabilities'
              ]
            },
            {
              quarter: 'Q2 2025',
              improvements: [
                'AI-powered alt text generation for new fashion images',
                'Personalized accessibility preferences dashboard',
                'Advanced keyboard shortcuts for fashion content browsing'
              ]
            },
            {
              quarter: 'Q3 2025',
              improvements: [
                'Integration with emerging assistive technologies',
                'Multi-language accessibility features',
                'Enhanced color customization options for fashion viewing'
              ]
            }
          ].map((plan, index) => (
            <div
              key={index}
              style={{
                backgroundColor: '#f8f9fa',
                padding: '20px',
                borderRadius: '12px',
                border: '1px solid #e9ecef'
              }}
            >
              <h5 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '12px', color: '#d4af37' }}>
                {plan.quarter}
              </h5>
              <ul style={{ color: '#666666', lineHeight: '1.6', paddingLeft: '20px', margin: 0 }}>
                {plan.improvements.map((improvement, impIndex) => (
                  <li key={impIndex} style={{ marginBottom: '4px' }}>
                    {improvement}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          backgroundColor: '#fff3cd',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid #ffeaa7'
        }}
      >
        <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '8px', color: '#856404' }}>
          Get Involved
        </h4>
        <p style={{ color: '#856404', lineHeight: '1.6', margin: 0 }}>
          We invite users with disabilities to participate in our user testing sessions and provide 
          feedback on new fashion content features. Contact our accessibility team to join our user advisory panel.
        </p>
      </div>
    </ContentSection>
  );

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#ffffff'
      }}
    >
      <style>
        {`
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
        `}
      </style>

      <HeroSection />
      <div
        ref={sectionRef}
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '60px 20px'
        }}
        className={isVisible ? 'fade-in-up' : ''}
      >
        {renderCommitments()}
        {renderOngoingImprovements()}
      </div>
    </div>
  );
};

export default Accessibility;
