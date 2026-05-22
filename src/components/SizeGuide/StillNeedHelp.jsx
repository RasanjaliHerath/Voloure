import React from 'react';
import { useNavigate } from 'react-router-dom';

const StillNeedHelp = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        textAlign: 'center',
        padding: '40px 20px',
        backgroundColor: '#f8f9fa',
        borderRadius: '16px',
        border: '1px solid #e9ecef',
      }}
    >
      <h3
        style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          marginBottom: '16px',
          color: '#333333',
        }}
      >
        Still Need Help?
      </h3>
      <p
        style={{
          color: '#666666',
          marginBottom: '24px',
          lineHeight: '1.6',
        }}
      >
        Our sizing experts are here to help you find the perfect fit
      </p>
      <button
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
          boxShadow: '0 4px 15px rgba(212, 175, 55, 0.3)',
        }}
        onMouseEnter={(e) => {
          e.target.style.backgroundColor = '#000000'; // black background
          e.target.style.color = '#d4af37'; // yellow text
          e.target.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.target.style.backgroundColor = '#eebb14ff'; // gold background
          e.target.style.color = '#0c0101ff'; // white text
          e.target.style.transform = 'translateY(0)';
        }}
        onClick={() => {
          navigate('/Team'); // navigate to /Team
        }}
        type="button"
      >
        Contact Size Expert
      </button>
    </div>
  );
};

export default StillNeedHelp;
