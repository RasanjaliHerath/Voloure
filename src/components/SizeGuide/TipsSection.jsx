import React from 'react';

const TipsSection = () => (
  <div
    style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '40px',
      border: '2px solid #d4af37',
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
      Sizing Tips & Recommendations
    </h3>

    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '24px',
      }}
    >
      <div>
        <h4
          style={{
            fontSize: '1.1rem',
            fontWeight: '600',
            marginBottom: '12px',
            color: '#fcc308ff',
          }}
        >
          📏 Accurate Measurements
        </h4>
        <ul
          style={{
            color: '#666666',
            lineHeight: '1.6',
            paddingLeft: '20px',
          }}
        >
          <li>Use a soft measuring tape</li>
          <li>Measure over undergarments</li>
          <li>Keep tape parallel to the floor</li>
          <li>Don't pull the tape too tight</li>
        </ul>
      </div>

      <div>
        <h4
          style={{
            fontSize: '1.1rem',
            fontWeight: '600',
            marginBottom: '12px',
            color: '#f8c10bff',
          }}
        >
          🤔 Between Sizes?
        </h4>
        <ul
          style={{
            color: '#666666',
            lineHeight: '1.6',
            paddingLeft: '20px',
          }}
        >
          <li>Size up for relaxed fit</li>
          <li>Size down for fitted look</li>
          <li>Check fabric stretch</li>
          <li>Consider garment style</li>
        </ul>
      </div>

      <div>
        <h4
          style={{
            fontSize: '1.1rem',
            fontWeight: '600',
            marginBottom: '12px',
            color: '#ffc609ff',
          }}
        >
          📞 Need Help?
        </h4>
        <ul
          style={{
            color: '#666666',
            lineHeight: '1.6',
            paddingLeft: '20px',
          }}
        >
          <li>Contact our style experts</li>
          <li>Free returns within 30 days</li>
          <li>Personal shopping assistance</li>
          <li>Size exchange guarantee</li>
        </ul>
      </div>
    </div>
  </div>
);

export default TipsSection;
