import React from 'react';

const GenderNavigation = ({ activeGender, setActiveGender }) => (
  <div
    style={{
      backgroundColor: '#ffffff',
      padding: '30px 20px',
      borderBottom: '1px solid #e9ecef',
    }}
  >
    <div
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '15px',
          flexWrap: 'wrap',
        }}
      >
        {[
          { id: 'women', label: 'Women' },
          { id: 'men', label: 'Men' },
          { id: 'kids', label: 'Kids' },
        ].map((gender) => (
          <button
            key={gender.id}
            onClick={() => setActiveGender(gender.id)}
            style={{
              padding: '12px 24px',
              border: `2px solid ${activeGender === gender.id ? '#f3bd0eff' : '#0e0d0dff'}`,
              borderRadius: '25px',
              cursor: 'pointer',
              fontSize: '0.95rem',
              fontWeight: '500',
              transition: 'all 0.3s ease',
              backgroundColor: activeGender === gender.id ? '#f5bf0eff' : '#0e0d0dff',
              color: activeGender === gender.id ? '#0c0c0cff' : '#ebc90cff',
            }}
          >
            {gender.label}
          </button>
        ))}
      </div>
    </div>
  </div>
);

export default GenderNavigation;
