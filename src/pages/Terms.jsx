import React, { useState, useEffect, useRef } from 'react';

const Terms = () => {
  const [activeSection, setActiveSection] = useState('agreement');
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
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '700',
          marginBottom: '24px',
          background: 'linear-gradient(135deg, #d4af37 0%, #f4d03f 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: '1.2'
        }}>
          Terms of Service
        </h1>
        <p style={{
          fontSize: '1.25rem',
          marginBottom: '40px',
          color: '#e0e0e0',
          lineHeight: '1.6',
          maxWidth: '600px',
          margin: '0 auto 40px'
        }}>
          Please read these terms carefully before browsing our fashion showcase website.
        </p>
        <div style={{
          fontSize: '0.9rem',
          color: '#b0b0b0',
          marginTop: '20px'
        }}>
          Last updated: December 2024
        </div>
      </div>
    </div>
  );

  const TableOfContents = () => (
    <div style={{
      backgroundColor: '#f8f9fa',
      padding: '40px 20px',
      borderBottom: '1px solid #e9ecef'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        <h2 style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          textAlign: 'center',
          marginBottom: '30px',
          color: '#333333'
        }}>
          Table of Contents
        </h2>
        
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minWidth(250px, 1fr))',
          gap: '15px'
        }}>
          {[
            { id: 'agreement', label: 'Agreement', icon: '📋' },
            { id: 'website', label: 'Website Usage', icon: '🌐' },
            { id: 'content', label: 'Content & Display', icon: '🎨' },
            { id: 'conduct', label: 'User Conduct', icon: '⚖️' },
            { id: 'intellectual', label: 'Intellectual Property', icon: '©️' },
            { id: 'communication', label: 'Communication', icon: '📞' },
            { id: 'limitation', label: 'Limitation of Liability', icon: '🛡️' },
            { id: 'changes', label: 'Changes & Updates', icon: '🔄' }
          ].map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              style={{
                padding: '12px 20px',
                border: `2px solid ${activeSection === section.id ? '#d4af37' : '#e9ecef'}`,
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '0.9rem',
                fontWeight: '600',
                transition: 'all 0.3s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                backgroundColor: activeSection === section.id ? '#d4af37' : '#ffffff',
                color: activeSection === section.id ? '#ffffff' : '#333333',
                textAlign: 'left'
              }}
            >
              <span style={{ fontSize: '1.1rem' }}>{section.icon}</span>
              {section.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const ContentSection = ({ title, children, icon }) => (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '32px',
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
      border: '1px solid #f0f0f0'
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: '24px',
        gap: '12px'
      }}>
        <span style={{ fontSize: '2rem' }}>{icon}</span>
        <h3 style={{
          fontSize: '1.8rem',
          fontWeight: '700',
          color: '#333333',
          margin: 0
        }}>
          {title}
        </h3>
      </div>
      {children}
    </div>
  );

  const TermsClause = ({ title, content, important = false }) => (
    <div style={{
      marginBottom: '24px',
      padding: '20px',
      backgroundColor: important ? '#fff3cd' : '#f8f9fa',
      borderRadius: '12px',
      border: `1px solid ${important ? '#ffeaa7' : '#e9ecef'}`,
      borderLeft: `4px solid ${important ? '#856404' : '#d4af37'}`
    }}>
      <h4 style={{
        fontSize: '1.2rem',
        fontWeight: '600',
        marginBottom: '12px',
        color: important ? '#856404' : '#333333'
      }}>
        {title}
      </h4>
      <div style={{
        color: important ? '#856404' : '#666666',
        lineHeight: '1.7'
      }}>
        {content}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'agreement':
        return (
          <ContentSection title="Terms of Service Agreement" icon="📋">
            <p style={{
              color: '#666666',
              lineHeight: '1.8',
              fontSize: '1.1rem',
              marginBottom: '24px'
            }}>
              Welcome to LUXE Fashion Showcase. These Terms of Service ("Terms") govern your use of our website 
              and viewing of our fashion content. By accessing or browsing our website, you agree to be bound by these Terms.
            </p>

            <TermsClause 
              title="Acceptance of Terms"
              important={true}
              content={
                <div>
                  <p>By using our website, you confirm that:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>You are at least 13 years old or have parental consent</li>
                    <li>You have the legal capacity to enter into these Terms</li>
                    <li>You will comply with all applicable laws and regulations</li>
                    <li>You will use the website for lawful purposes only</li>
                  </ul>
                </div>
              }
            />

            <TermsClause 
              title="Nature of Website"
              content={
                <p>
                  This is a fashion showcase website designed to display luxury fashion content, collections, 
                  and related information. It is a frontend-only website without e-commerce functionality, 
                  shopping carts, payment processing, or product sales.
                </p>
              }
            />

            <TermsClause 
              title="Changes to Terms"
              content={
                <p>
                  We reserve the right to modify these Terms at any time. We will notify users of any changes 
                  by posting the new Terms on our website and updating the "Last Updated" date. Your continued 
                  use of our website after such changes constitutes acceptance of the new Terms.
                </p>
              }
            />

            <TermsClause 
              title="Governing Law"
              content={
                <p>
                  These Terms are governed by and construed in accordance with the laws of New York State, 
                  without regard to its conflict of law principles. Any disputes arising from these Terms 
                  will be subject to the exclusive jurisdiction of the courts in New York.
                </p>
              }
            />
          </ContentSection>
        );

      case 'website':
        return (
          <ContentSection title="Website Usage" icon="🌐">
            <p style={{
              color: '#666666',
              lineHeight: '1.8',
              marginBottom: '24px'
            }}>
              LUXE provides a fashion showcase platform for viewing luxury fashion collections, content, and related information.
            </p>

            <TermsClause 
              title="Website Description"
              content={
                <div>
                  <p>Our website provides:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>Fashion collection galleries and showcases</li>
                    <li>Style inspiration and fashion content</li>
                    <li>Brand information and history</li>
                    <li>Fashion trends and editorial content</li>
                    <li>Contact forms for inquiries</li>
                    <li>Newsletter subscription options</li>
                  </ul>
                </div>
              }
            />

            <TermsClause 
              title="Website Availability"
              important={true}
              content={
                <p>
                  While we strive to ensure our website is available 24/7, we do not guarantee uninterrupted 
                  access. We may temporarily suspend the website for maintenance, updates, or technical issues. 
                  We will provide advance notice when possible for planned maintenance.
                </p>
              }
            />

            <TermsClause 
              title="Permitted Use"
              content={
                <div>
                  <p>You may use our website to:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>Browse and view fashion content</li>
                    <li>Read articles and fashion information</li>
                    <li>Contact us through provided forms</li>
                    <li>Subscribe to newsletters</li>
                    <li>Share content through social media (where applicable)</li>
                  </ul>
                </div>
              }
            />

            <TermsClause 
              title="No E-commerce"
              content={
                <p>
                  This website is for showcase and informational purposes only. We do not process payments, 
                  sell products, handle shipping, or maintain shopping carts. Any product displays are for 
                  fashion inspiration and information only.
                </p>
              }
            />
          </ContentSection>
        );

      case 'content':
        return (
          <ContentSection title="Content & Display" icon="🎨">
            <p style={{
              color: '#666666',
              lineHeight: '1.8',
              marginBottom: '24px'
            }}>
              All content displayed on our website is for showcase and informational purposes.
            </p>

            <TermsClause 
              title="Fashion Content"
              content={
                <p>
                  Fashion items, collections, and products displayed on our website are shown for inspiration 
                  and informational purposes only. Images, descriptions, and styling suggestions are provided 
                  to showcase fashion trends and design concepts.
                </p>
              }
            />

            <TermsClause 
              title="Content Accuracy"
              important={true}
              content={
                <p>
                  While we strive to provide accurate information about fashion items and trends, we do not 
                  warrant that all content is current, complete, or error-free. Fashion information may change 
                  seasonally and trends evolve constantly.
                </p>
              }
            />

            <TermsClause 
              title="Image Display"
              content={
                <div>
                  <p>Fashion images and content are displayed for:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>Style inspiration and fashion education</li>
                    <li>Showcasing design aesthetics and trends</li>
                    <li>Demonstrating fashion concepts and themes</li>
                    <li>Providing visual fashion references</li>
                  </ul>
                </div>
              }
            />

            <TermsClause 
              title="No Availability Guarantee"
              content={
                <p>
                  Items shown in our fashion showcase may not be available for purchase anywhere, may be 
                  discontinued, or may be concept pieces. We do not guarantee the availability, pricing, 
                  or purchasability of any displayed items.
                </p>
              }
            />
          </ContentSection>
        );

      case 'conduct':
        return (
          <ContentSection title="User Conduct" icon="⚖️">
            <p style={{
              color: '#666666',
              lineHeight: '1.8',
              marginBottom: '24px'
            }}>
              By using our website, you agree to conduct yourself in accordance with applicable laws and these guidelines.
            </p>

            <TermsClause 
              title="Prohibited Activities"
              important={true}
              content={
                <div>
                  <p>You may not:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>Use our website for any illegal or unauthorized purpose</li>
                    <li>Violate any international, federal, provincial, or state laws</li>
                    <li>Transmit viruses, malware, or other harmful code</li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                    <li>Interfere with or disrupt our website or servers</li>
                    <li>Copy, download, or reproduce content without permission</li>
                    <li>Use automated systems to access or scrape our content</li>
                    <li>Misrepresent your identity or affiliation</li>
                  </ul>
                </div>
              }
            />

            <TermsClause 
              title="Content Interaction"
              content={
                <div>
                  <p>When interacting with our content or using contact forms:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>Be respectful and professional in communications</li>
                    <li>Do not submit spam or irrelevant content</li>
                    <li>Respect intellectual property rights</li>
                    <li>Do not include personal information of others</li>
                    <li>Use contact forms for their intended purpose only</li>
                  </ul>
                </div>
              }
            />

            <TermsClause 
              title="Consequences of Violations"
              content={
                <p>
                  Violation of these conduct rules may result in restriction or termination of your access 
                  to our website, removal of any submitted content, or legal action. We reserve the right 
                  to take appropriate action at our sole discretion.
                </p>
              }
            />
          </ContentSection>
        );

      case 'intellectual':
        return (
          <ContentSection title="Intellectual Property" icon="©️">
            <p style={{
              color: '#666666',
              lineHeight: '1.8',
              marginBottom: '24px'
            }}>
              Our website contains intellectual property owned by LUXE and third parties.
            </p>

            <TermsClause 
              title="Our Intellectual Property"
              content={
                <div>
                  <p>LUXE owns or licenses all content on our website, including:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>Website design, graphics, and user interface</li>
                    <li>LUXE trademarks, logos, and brand names</li>
                    <li>Original fashion content and editorial materials</li>
                    <li>Website code and technical implementations</li>
                    <li>Custom photography and imagery</li>
                    <li>Written content and fashion articles</li>
                  </ul>
                </div>
              }
            />

            <TermsClause 
              title="Third-Party Content"
              important={true}
              content={
                <p>
                  Fashion brand names, designer trademarks, and product images may be the property of their 
                  respective owners. We display this content for educational and inspirational purposes under 
                  fair use principles. You may not use this content without proper authorization from the rights holders.
                </p>
              }
            />

            <TermsClause 
              title="Usage Restrictions"
              content={
                <div>
                  <p>You may not:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>Copy, reproduce, or distribute our content without permission</li>
                    <li>Use our content for commercial purposes</li>
                    <li>Remove copyright notices or attribution</li>
                    <li>Create derivative works based on our content</li>
                    <li>Use our trademarks or brand elements</li>
                  </ul>
                </div>
              }
            />

            <TermsClause 
              title="DMCA Compliance"
              content={
                <p>
                  We respect intellectual property rights and respond to valid DMCA takedown notices. 
                  If you believe your copyright has been infringed, please contact us with the required 
                  information under the Digital Millennium Copyright Act.
                </p>
              }
            />
          </ContentSection>
        );

      case 'communication':
        return (
          <ContentSection title="Communication" icon="📞">
            <p style={{
              color: '#666666',
              lineHeight: '1.8',
              marginBottom: '24px'
            }}>
              We provide various ways for you to contact us and receive updates about our fashion content.
            </p>

            <TermsClause 
              title="Contact Forms"
              content={
                <div>
                  <p>Our contact forms are provided for:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>General inquiries about our fashion showcase</li>
                    <li>Press and media inquiries</li>
                    <li>Business partnership discussions</li>
                    <li>Technical support requests</li>
                    <li>Feedback about our website content</li>
                  </ul>
                </div>
              }
            />

            <TermsClause 
              title="Newsletter Subscriptions"
              content={
                <p>
                  You may subscribe to our newsletter to receive updates about fashion trends, new content, 
                  and website updates. Subscription is voluntary and you can unsubscribe at any time using 
                  the unsubscribe link in our emails or by contacting us directly.
                </p>
              }
            />

            <TermsClause 
              title="Response Times"
              content={
                <p>
                  We aim to respond to all inquiries within 2-3 business days. Response times may vary 
                  depending on the nature of your inquiry and current volume of communications.
                </p>
              }
            />

            <TermsClause 
              title="Communication Guidelines"
              important={true}
              content={
                <div>
                  <p>When contacting us, please:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>Provide clear and relevant subject lines</li>
                    <li>Include necessary context for your inquiry</li>
                    <li>Be respectful and professional</li>
                    <li>Use the appropriate contact method for your inquiry type</li>
                  </ul>
                </div>
              }
            />
          </ContentSection>
        );

      case 'limitation':
        return (
          <ContentSection title="Limitation of Liability" icon="🛡️">
            <p style={{
              color: '#666666',
              lineHeight: '1.8',
              marginBottom: '24px'
            }}>
              Please read this section carefully as it limits our liability to you.
            </p>

            <TermsClause 
              title="Disclaimer of Warranties"
              important={true}
              content={
                <p>
                  Our website and content are provided "AS IS" and "AS AVAILABLE" without any warranties 
                  of any kind, either express or implied. We disclaim all warranties, including but not 
                  limited to warranties of accuracy, completeness, and fitness for a particular purpose.
                </p>
              }
            />

            <TermsClause 
              title="Limitation of Liability"
              important={true}
              content={
                <div>
                  <p>To the maximum extent permitted by law, LUXE shall not be liable for:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>Any direct, indirect, incidental, or consequential damages</li>
                    <li>Loss of profits, revenue, data, or use</li>
                    <li>Business interruption or other commercial damages</li>
                    <li>Damages arising from third-party content or links</li>
                    <li>Inaccuracies in fashion information or trends</li>
                  </ul>
                  <p style={{ marginTop: '12px' }}>
                    Our total liability shall not exceed $100 or the amount you paid to access our services (which is $0 for this free website).
                  </p>
                </div>
              }
            />

            <TermsClause 
              title="Indemnification"
              content={
                <p>
                  You agree to indemnify and hold harmless LUXE, its affiliates, officers, directors, and 
                  employees from any claims, damages, losses, or expenses arising from your use of our website, 
                  violation of these Terms, or infringement of any third-party rights.
                </p>
              }
            />

            <TermsClause 
              title="Force Majeure"
              content={
                <p>
                  We are not liable for any failure or delay in performance due to circumstances beyond our 
                  reasonable control, including but not limited to acts of God, natural disasters, war, 
                  terrorism, labor disputes, or government actions.
                </p>
              }
            />
          </ContentSection>
        );

      case 'changes':
        return (
          <ContentSection title="Changes & Updates" icon="🔄">
            <p style={{
              color: '#666666',
              lineHeight: '1.8',
              marginBottom: '24px'
            }}>
              We may update our website, content, and these Terms from time to time.
            </p>

            <TermsClause 
              title="Website Updates"
              content={
                <p>
                  We regularly update our fashion content, add new collections, and improve our website 
                  functionality. These updates are made to enhance your browsing experience and provide 
                  current fashion information.
                </p>
              }
            />

            <TermsClause 
              title="Terms Updates"
              important={true}
              content={
                <p>
                  We may revise these Terms of Service at any time by updating this page. We will notify 
                  users of significant changes by posting a notice on our website and updating the 
                  "Last Updated" date. It is your responsibility to review these Terms periodically.
                </p>
              }
            />

            <TermsClause 
              title="Content Changes"
              content={
                <div>
                  <p>Fashion content may change due to:</p>
                  <ul style={{ paddingLeft: '20px', marginTop: '12px' }}>
                    <li>Seasonal fashion updates and new collections</li>
                    <li>Trend changes and style evolution</li>
                    <li>Content refresh and curation</li>
                    <li>Rights and licensing considerations</li>
                    <li>Technical improvements and optimizations</li>
                  </ul>
                </div>
              }
            />

            <TermsClause 
              title="Notification of Changes"
              content={
                <p>
                  We will make reasonable efforts to notify users of significant changes to our website 
                  or these Terms. Notifications may be provided through website banners, email (for 
                  newsletter subscribers), or updates to this page.
                </p>
              }
            />

            <div style={{
              backgroundColor: '#e8f4fd',
              padding: '20px',
              borderRadius: '12px',
              border: '1px solid #bde0ff',
              marginTop: '24px'
            }}>
              <h4 style={{
                fontSize: '1.1rem',
                fontWeight: '600',
                marginBottom: '8px',
                color: '#0066cc'
              }}>
                Effective Date
              </h4>
              <p style={{
                color: '#0066cc',
                lineHeight: '1.6',
                margin: 0
              }}>
                Any changes to these Terms become effective immediately upon posting on our website. 
                Your continued use of the website after changes are posted constitutes acceptance of the updated Terms.
              </p>
            </div>
          </ContentSection>
        );

      default:
        return null;
    }
  };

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
          
          .fade-in-up {
            animation: fadeInUp 0.8s ease-out;
          }
        `}
      </style>
      
      <HeroSection />
      <TableOfContents />
      
      <div 
        ref={sectionRef}
        style={{
          maxWidth: '1000px',
          margin: '0 auto',
          padding: '60px 20px'
        }}
        className={isVisible ? 'fade-in-up' : ''}
      >
        {renderContent()}
        
        <div style={{
          textAlign: 'center',
          padding: '40px 20px',
          backgroundColor: '#f8f9fa',
          borderRadius: '16px',
          border: '1px solid #e9ecef',
          marginTop: '40px'
        }}>
          <h3 style={{
            fontSize: '1.5rem',
            fontWeight: '700',
            marginBottom: '16px',
            color: '#333333'
          }}>
            Questions About These Terms?
          </h3>
          <p style={{
            color: '#666666',
            marginBottom: '24px',
            lineHeight: '1.6'
          }}>
            Contact us if you have any questions about our Terms of Service
          </p>
          <button style={{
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
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default Terms;
