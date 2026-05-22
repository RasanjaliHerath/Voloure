import React, { useState, useEffect, useRef } from 'react';

const CookieSettings = () => {
  const [cookiePreferences, setCookiePreferences] = useState({
    essential: true, // Always true, cannot be disabled
    analytics: true,
    preferences: true,
    social: false
  });
  const [isVisible, setIsVisible] = useState(false);
  const [showSaved, setShowSaved] = useState(false);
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

    // Load saved preferences from localStorage
    const savedPreferences = localStorage.getItem('luxe-cookie-preferences');
    if (savedPreferences) {
      setCookiePreferences({ ...cookiePreferences, ...JSON.parse(savedPreferences) });
    }

    return () => observer.disconnect();
  }, []);

  const handleToggle = (category) => {
    if (category === 'essential') return; // Essential cookies cannot be disabled
    
    setCookiePreferences(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const handleSavePreferences = () => {
    localStorage.setItem('luxe-cookie-preferences', JSON.stringify(cookiePreferences));
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  const handleAcceptAll = () => {
    const newPreferences = {
      essential: true,
      analytics: true,
      preferences: true,
      social: true
    };
    setCookiePreferences(newPreferences);
    localStorage.setItem('luxe-cookie-preferences', JSON.stringify(newPreferences));
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  const handleRejectOptional = () => {
    const newPreferences = {
      essential: true,
      analytics: false,
      preferences: false,
      social: false
    };
    setCookiePreferences(newPreferences);
    localStorage.setItem('luxe-cookie-preferences', JSON.stringify(newPreferences));
    setShowSaved(true);
    setTimeout(() => setShowSaved(false), 3000);
  };

  const HeroSection = () => (
    <div style={{
      background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
      color: '#ffffff',
      padding: '120px 20px 80px',
      textAlign: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'radial-gradient(ellipse at center, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />
      
      <div style={{
        maxWidth: '800px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 2
      }}>
        <div style={{
          fontSize: '4rem',
          marginBottom: '20px'
        }}>
          🍪
        </div>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '700',
          marginBottom: '24px',
          background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: '1.2'
        }}>
          Cookie Settings
        </h1>
        <p style={{
          fontSize: '1.25rem',
          marginBottom: '40px',
          color: '#e0e0e0',
          lineHeight: '1.6',
          maxWidth: '600px',
          margin: '0 auto 40px'
        }}>
          Manage your cookie preferences for our fashion showcase website
        </p>
      </div>
    </div>
  );

  const CookieCategory = ({ 
    title, 
    description, 
    examples, 
    enabled, 
    essential = false, 
    onToggle,
    icon 
  }) => (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '24px',
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
      border: enabled ? '2px solid #d4af37' : '1px solid #f0f0f0',
      transition: 'all 0.3s ease'
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: '20px'
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flex: 1
        }}>
          <span style={{ fontSize: '2rem' }}>{icon}</span>
          <div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#333333',
              margin: 0,
              marginBottom: '8px'
            }}>
              {title}
              {essential && (
                <span style={{
                  fontSize: '0.8rem',
                  backgroundColor: '#28a745',
                  color: '#ffffff',
                  padding: '4px 8px',
                  borderRadius: '12px',
                  marginLeft: '12px',
                  fontWeight: '600'
                }}>
                  Required
                </span>
              )}
            </h3>
            <p style={{
              color: '#666666',
              lineHeight: '1.6',
              margin: 0
            }}>
              {description}
            </p>
          </div>
        </div>
        
        <div style={{
          display: 'flex',
          alignItems: 'center',
          marginLeft: '20px'
        }}>
          <button
            onClick={onToggle}
            disabled={essential}
            style={{
              position: 'relative',
              width: '60px',
              height: '30px',
              backgroundColor: enabled ? '#d4af37' : '#e0e0e0',
              borderRadius: '15px',
              border: 'none',
              cursor: essential ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              opacity: essential ? 0.6 : 1
            }}
          >
            <div style={{
              position: 'absolute',
              top: '3px',
              left: enabled ? '33px' : '3px',
              width: '24px',
              height: '24px',
              backgroundColor: '#ffffff',
              borderRadius: '50%',
              transition: 'all 0.3s ease',
              boxShadow: '0 2px 4px rgba(0, 0, 0, 0.2)'
            }} />
          </button>
        </div>
      </div>
      
      {examples && examples.length > 0 && (
        <div style={{
          backgroundColor: '#f8f9fa',
          padding: '16px',
          borderRadius: '8px',
          marginTop: '16px'
        }}>
          <h4 style={{
            fontSize: '0.9rem',
            fontWeight: '600',
            marginBottom: '8px',
            color: '#333333',
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}>
            Examples of use:
          </h4>
          <ul style={{
            color: '#666666',
            fontSize: '0.9rem',
            lineHeight: '1.5',
            paddingLeft: '20px',
            margin: 0
          }}>
            {examples.map((example, index) => (
              <li key={index} style={{ marginBottom: '4px' }}>
                {example}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );

  const CookieInfo = () => (
    <div style={{
      backgroundColor: '#f8f9fa',
      padding: '40px 20px',
      borderBottom: '1px solid #e9ecef'
    }}>
      <div style={{
        maxWidth: '1000px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '2rem',
          fontWeight: '700',
          marginBottom: '20px',
          color: '#333333'
        }}>
          What are cookies?
        </h2>
        <p style={{
          fontSize: '1.1rem',
          color: '#666666',
          lineHeight: '1.7',
          maxWidth: '800px',
          margin: '0 auto 30px'
        }}>
          Cookies are small text files stored on your device when you visit our fashion showcase website. 
          They help us provide you with a better browsing experience by remembering your preferences 
          and helping us understand how you interact with our fashion content.
        </p>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minMax(250px, 1fr))',
          gap: '24px',
          marginTop: '40px'
        }}>
          {[
            {
              title: 'Session Cookies',
              description: 'Temporary cookies that expire when you close your browser',
              icon: '⏰'
            },
            {
              title: 'Persistent Cookies',
              description: 'Cookies that remain on your device for a set period',
              icon: '💾'
            },
            {
              title: 'Analytics Cookies',
              description: 'Help us understand which fashion content is most popular',
              icon: '📊'
            }
          ].map((item, index) => (
            <div key={index} style={{
              backgroundColor: '#ffffff',
              padding: '24px',
              borderRadius: '12px',
              border: '1px solid #e9ecef',
              textAlign: 'center'
            }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '12px' }}>
                {item.icon}
              </div>
              <h3 style={{
                fontSize: '1.2rem',
                fontWeight: '600',
                marginBottom: '8px',
                color: '#333333'
              }}>
                {item.title}
              </h3>
              <p style={{
                color: '#666666',
                fontSize: '0.9rem',
                lineHeight: '1.5',
                margin: 0
              }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#ffffff'
    }}>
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
          
          @keyframes slideDown {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          .fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }
          
          .slide-down {
            animation: slideDown 0.3s ease-out;
          }
        `}
      </style>
      
      <HeroSection />
      <CookieInfo />
      
      {showSaved && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          backgroundColor: '#28a745',
          color: '#ffffff',
          padding: '16px 24px',
          borderRadius: '12px',
          zIndex: 1000,
          boxShadow: '0 8px 25px rgba(40, 167, 69, 0.3)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}
        className="slide-down"
        >
          <span>✅</span>
          <span style={{ fontWeight: '600' }}>Cookie preferences saved!</span>
        </div>
      )}
      
      <div 
        ref={sectionRef}
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '60px 20px'
        }}
        className={isVisible ? 'fade-in-up' : ''}
      >
        <div style={{
          textAlign: 'center',
          marginBottom: '40px'
        }}>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: '700',
            marginBottom: '16px',
            color: '#333333'
          }}>
            Manage Your Cookie Preferences
          </h2>
          <p style={{
            color: '#666666',
            fontSize: '1.1rem',
            lineHeight: '1.6',
            maxWidth: '600px',
            margin: '0 auto'
          }}>
            Choose which cookies you want to allow on our fashion showcase website. You can change these settings at any time.
          </p>
        </div>

        <CookieCategory
          title="Essential Cookies"
          description="These cookies are necessary for the website to function and cannot be disabled. They enable basic website functionality and navigation."
          examples={[
            'Website navigation and menu functionality',
            'Form submissions and contact features',
            'Security and basic website protection',
            'Language and region preferences'
          ]}
          enabled={cookiePreferences.essential}
          essential={true}
          onToggle={() => {}}
          icon="🔒"
        />

        <CookieCategory
          title="Preference Cookies"
          description="These cookies remember your choices and preferences to provide a more personalized browsing experience of our fashion content."
          examples={[
            'Fashion content display preferences',
            'Layout and viewing mode choices',
            'Saved favorite content categories',
            'Theme and display customizations'
          ]}
          enabled={cookiePreferences.preferences}
          onToggle={() => handleToggle('preferences')}
          icon="⚙️"
        />

        <CookieCategory
          title="Analytics Cookies"
          description="These cookies help us understand how visitors interact with our fashion content by collecting anonymous information about browsing patterns."
          examples={[
            'Most viewed fashion collections',
            'Popular content and page views',
            'Website navigation patterns',
            'Content engagement metrics'
          ]}
          enabled={cookiePreferences.analytics}
          onToggle={() => handleToggle('analytics')}
          icon="📊"
        />

        <CookieCategory
          title="Social Media Cookies"
          description="These cookies allow you to share fashion content on social media platforms and see embedded social media content."
          examples={[
            'Social media sharing buttons',
            'Embedded social media posts',
            'Social login functionality',
            'Social media content integration'
          ]}
          enabled={cookiePreferences.social}
          onToggle={() => handleToggle('social')}
          icon="📱"
        />

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '16px',
          flexWrap: 'wrap',
          marginTop: '40px',
          padding: '40px 20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '16px',
          border: '1px solid #e9ecef'
        }}>
          <button
            onClick={handleSavePreferences}
            style={{
              backgroundColor: '#d4af37',
              color: '#ffffff',
              border: 'none',
              padding: '16px 32px',
              borderRadius: '25px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#b8941f';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#d4af37';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Save Preferences
          </button>
          
          <button
            onClick={handleAcceptAll}
            style={{
              backgroundColor: '#28a745',
              color: '#ffffff',
              border: 'none',
              padding: '16px 32px',
              borderRadius: '25px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 4px 15px rgba(40, 167, 69, 0.3)'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#218838';
              e.target.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#28a745';
              e.target.style.transform = 'translateY(0)';
            }}
          >
            Accept All
          </button>
          
          <button
            onClick={handleRejectOptional}
            style={{
              backgroundColor: 'transparent',
              color: '#dc3545',
              border: '2px solid #dc3545',
              padding: '14px 30px',
              borderRadius: '25px',
              fontSize: '1rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#dc3545';
              e.target.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#dc3545';
            }}
          >
            Essential Only
          </button>
        </div>

        <div style={{
          backgroundColor: '#e8f4fd',
          padding: '24px',
          borderRadius: '12px',
          border: '1px solid #bde0ff',
          marginTop: '40px'
        }}>
          <h3 style={{
            fontSize: '1.2rem',
            fontWeight: '600',
            marginBottom: '12px',
            color: '#0066cc'
          }}>
            Need More Information?
          </h3>
          <p style={{
            color: '#0066cc',
            lineHeight: '1.6',
            marginBottom: '16px'
          }}>
            For detailed information about how we use cookies on our fashion showcase website, 
            please read our Privacy Policy. You can also contact us with any questions about our cookie usage.
          </p>
          <div style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap'
          }}>
            <button style={{
              backgroundColor: 'transparent',
              color: '#0066cc',
              border: '2px solid #0066cc',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '0.9rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#0066cc';
              e.target.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#0066cc';
            }}
            >
              Read Privacy Policy
            </button>
            <button style={{
              backgroundColor: 'transparent',
              color: '#0066cc',
              border: '2px solid #0066cc',
              padding: '8px 16px',
              borderRadius: '20px',
              fontSize: '0.9rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#0066cc';
              e.target.style.color = '#ffffff';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#0066cc';
            }}
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieSettings;
