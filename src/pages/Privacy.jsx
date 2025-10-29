import React, { useState, useEffect, useRef } from 'react';
import bgImage from '../assets/Privacy.webp'; 
const PrivacySimplified = () => {
  const [activeSection, setActiveSection] = useState('overview');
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
          Privacy Policy
        </h1>
        <p
          style={{
            fontSize: '1.25rem',
            marginBottom: '40px',
            color: '#e0e0e0',
            lineHeight: '1.6',
          }}
        >
          Your privacy is important to us. Learn how we handle information on our fashion showcase website.
        </p>
      </div>
    </div>
  );

  const ContentSection = ({ title, children }) => (
    <div
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        padding: '32px',
        marginBottom: '32px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
        border: '1px solid #f0f0f0',
      }}
    >
      <h3
        style={{
          fontSize: '1.8rem',
          fontWeight: '700',
          color: '#333333',
          marginBottom: '24px',
        }}
      >
        {title}
      </h3>
      {children}
    </div>
  );

  const OverviewContent = () => (
    <ContentSection title="Privacy Policy Overview">
      <p
        style={{
          color: '#666666',
          lineHeight: '1.8',
          fontSize: '1.1rem',
          marginBottom: '24px',
        }}
      >
        At LUXE, we are committed to protecting your privacy and ensuring the security of any information 
        you may provide while browsing our fashion showcase website. This Privacy Policy explains how we 
        handle information when you visit our website to view our fashion collections and content.
      </p>

      <div
        style={{
          backgroundColor: '#f8f9fa',
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid #e9ecef',
          marginBottom: '24px',
        }}
      >
        <h4
          style={{
            fontSize: '1.2rem',
            fontWeight: '600',
            marginBottom: '16px',
            color: '#d4af37',
          }}
        >
          Key Points
        </h4>
        <ul
          style={{
            color: '#666666',
            lineHeight: '1.8',
            paddingLeft: '20px',
            margin: 0,
          }}
        >
          <li>This is a frontend showcase website - no e-commerce functionality</li>
          <li>We collect minimal information only when you voluntarily provide it</li>
          <li>We never sell your personal information to third parties</li>
          <li>You have control over any data you provide and can request its deletion</li>
          <li>We use industry-standard security measures to protect information</li>
        </ul>
      </div>

      <p style={{ color: '#666666', lineHeight: '1.8' }}>
        By using our website, you agree to the collection and use of information in accordance 
        with this Privacy Policy. If you do not agree with our policies and practices, please do not use our website.
      </p>
    </ContentSection>
  );

  const DataSharingContent = () => (
    <ContentSection title="Information Sharing">
      <p style={{ color: '#666666', lineHeight: '1.8', marginBottom: '24px' }}>
        We do not sell, trade, or rent any personal information to third parties. We may share limited information 
        in the following circumstances:
      </p>

      <ul style={{ color: '#666666', lineHeight: '1.6', paddingLeft: '20px', marginBottom: '24px' }}>
        <li>
          <strong>Website Service Providers:</strong> We may share information with trusted third-party service providers who assist us in 
          operating our website, such as hosting providers and email services, provided they agree to keep this information confidential.
        </li>
        <li>
          <strong>Business Transfers:</strong> If we are involved in a merger, acquisition, or asset sale, any information may be transferred as part of the business assets.
        </li>
        <li>
          <strong>Legal Requirements:</strong> We may disclose information if required to do so by law or in response to valid requests by public authorities.
        </li>
        <li>
          <strong>Protection of Rights:</strong> We may share information to protect our rights, property, or safety, or that of our users or others.
        </li>
      </ul>

      <div
        style={{
          backgroundColor: '#d4edda',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid #c3e6cb',
        }}
      >
        <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '8px', color: '#155724' }}>
          Our Commitment
        </h4>
        <p style={{ color: '#155724', lineHeight: '1.6', margin: 0 }}>
          Since this is a showcase website without e-commerce functionality, we collect and share minimal information. 
          Any third-party sharing is limited to what is necessary to operate our website or as required by law.
        </p>
      </div>
    </ContentSection>
  );

  const DataSecurityContent = () => (
    <ContentSection title="Data Security">
      <p style={{ color: '#666666', lineHeight: '1.8', marginBottom: '24px' }}>
        We implement appropriate technical and organizational security measures to protect any information 
        against unauthorized access, alteration, disclosure, or destruction.
      </p>

      <ul style={{ color: '#666666', lineHeight: '1.6', paddingLeft: '20px' }}>
        <li><strong>Secure Hosting:</strong> Our website is hosted on secure, monitored infrastructure with regular security updates.</li>
        <li><strong>Encryption:</strong> All data transmission is encrypted using industry-standard SSL/TLS protocols.</li>
        <li><strong>Access Controls:</strong> We restrict access to any collected information to authorized personnel only.</li>
        <li><strong>Regular Monitoring:</strong> We monitor our systems for security threats and vulnerabilities.</li>
      </ul>

      <div
        style={{
          backgroundColor: '#f8d7da',
          padding: '20px',
          borderRadius: '12px',
          border: '1px solid #f5c6cb',
          marginTop: '24px',
        }}
      >
        <h4 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '8px', color: '#721c24' }}>
          Important Notice
        </h4>
        <p style={{ color: '#721c24', lineHeight: '1.6', margin: 0 }}>
          While we strive to protect any information you provide, no method of transmission over the Internet 
          or electronic storage is 100% secure. We cannot guarantee absolute security.
        </p>
      </div>
    </ContentSection>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <>
            <OverviewContent />
            <DataSharingContent />
            <DataSecurityContent />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: '#ffffff',
      }}
    >
      <HeroSection />
      <div
        ref={sectionRef}
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '60px 20px',
        }}
        className={isVisible ? 'fade-in-up' : ''}
      >
        {renderContent()}
      </div>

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
    </div>
  );
};

export default PrivacySimplified;
