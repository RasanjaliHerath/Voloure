import React from 'react';

const MeasurementGuide = () => (
  <div
    style={{
      backgroundColor: '#f8f9fa',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '40px',
    }}
  >
    <h3
      style={{
        fontSize: '1.5rem',
        fontWeight: '700',
        marginBottom: '24px',
        color: '#333333',
      }}
    >
      How to Measure
    </h3>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '24px',
      }}
    >
      {[
        {
          title: 'Chest/Bust',
          description: 'Measure around the fullest part of your chest/bust, keeping the tape horizontal.',
        },
        {
          title: 'Waist',
          description: 'Measure around your natural waistline, which is the narrowest part of your torso.',
        },
        {
          title: 'Hips',
          description: 'Measure around the fullest part of your hips, keeping the tape horizontal.',
        },
        {
          title: 'Inseam',
          description: 'Measure from the inside of your leg at the crotch down to your ankle.',
        },
      ].map((measurement, index) => (
        <div
          key={index}
          style={{
            backgroundColor: '#ffffff',
            padding: '20px',
            borderRadius: '12px',
            border: '1px solid #e9ecef',
          }}
        >
          <h4
            style={{
              fontSize: '1.1rem',
              fontWeight: '600',
              marginBottom: '8px',
              color: '#f0ba0aff',
            }}
          >
            {measurement.title}
          </h4>
          <p
            style={{
              color: '#666666',
              lineHeight: '1.5',
              fontSize: '0.9rem',
            }}
          >
            {measurement.description}
          </p>
        </div>
      ))}
    </div>
  </div>
);

export default MeasurementGuide;
