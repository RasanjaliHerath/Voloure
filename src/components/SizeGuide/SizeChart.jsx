import React from 'react';

const SizeChart = ({ data, title, description }) => (
  <div
    style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      padding: '32px',
      marginBottom: '40px',
      boxShadow: '0 8px 30px rgba(0, 0, 0, 0.08)',
      border: '1px solid #f0f0f0',
    }}
  >
    <h3
      style={{
        fontSize: '1.5rem',
        fontWeight: '700',
        marginBottom: '12px',
        color: '#333333',
      }}
    >
      {title}
    </h3>
    {description && (
      <p
        style={{
          color: '#666666',
          marginBottom: '24px',
          lineHeight: '1.5',
        }}
      >
        {description}
      </p>
    )}

    <div style={{ overflowX: 'auto' }}>
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          minWidth: '600px',
        }}
      >
        <thead>
          <tr
            style={{
              backgroundColor: '#f8f9fa',
            }}
          >
            {data.headers.map((header, index) => (
              <th
                key={index}
                style={{
                  padding: '16px 12px',
                  textAlign: 'left',
                  fontWeight: '600',
                  color: '#333333',
                  borderBottom: '2px solid #f3bc07ff',
                }}
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.rows.map((row, rowIndex) => (
            <tr
              key={rowIndex}
              style={{
                borderBottom: '1px solid #f0f0f0',
                transition: 'background-color 0.2s ease',
              }}
              onMouseEnter={(e) =>
                e.currentTarget.style.backgroundColor = '#f8f9fa'
              }
              onMouseLeave={(e) =>
                e.currentTarget.style.backgroundColor = 'transparent'
              }
            >
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  style={{
                    padding: '16px 12px',
                    color: cellIndex === 0 ? '#fac20bff' : '#666666',
                    fontWeight: cellIndex === 0 ? '600' : '400',
                  }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default SizeChart;
