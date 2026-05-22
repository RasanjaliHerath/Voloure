import React from 'react';
import { FaTshirt, FaShoePrints, FaShoppingBag } from 'react-icons/fa';

const CategoryNavigation = ({ activeCategory, setActiveCategory }) => (
  <div
    style={{
      backgroundColor: '#f8f9fa',
      padding: '40px 20px',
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
          gap: '20px',
          flexWrap: 'wrap',
        }}
      >
        {[
          { id: 'clothing', label: 'Clothing', icon: <FaTshirt size={20} /> },
          { id: 'footwear', label: 'Footwear', icon: <FaShoePrints size={20} /> },
          { id: 'accessories', label: 'Accessories', icon: <FaShoppingBag size={20} /> },
        ].map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            style={{
              padding: '16px 32px',
              border: 'none',
              borderRadius: '12px',
              cursor: 'pointer',
              fontSize: '1rem',
              fontWeight: '600',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              backgroundColor: activeCategory === category.id ? '#f3bd0eff' : '#0e0d0dff',
              color: activeCategory === category.id ? '#0a0a0aff' : '#f5d210ff',
              boxShadow: activeCategory === category.id
                ? '0 8px 25px rgba(212, 175, 55, 0.3)'
                : '0 2px 10px rgba(0, 0, 0, 0.1)',
              transform: activeCategory === category.id ? 'translateY(-2px)' : 'translateY(0)',
            }}
          >
            {category.icon}
            {category.label}
          </button>
        ))}
      </div>
    </div>
  </div>
);

export default CategoryNavigation;
