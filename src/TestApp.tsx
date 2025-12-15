import React from 'react';

const TestApp: React.FC = () => {
  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      background: 'linear-gradient(to bottom right, #eff6ff, #faf5ff)',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        background: 'white',
        padding: '3rem',
        borderRadius: '1rem',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        <h1 style={{ color: '#0284c7', fontSize: '3rem', marginBottom: '1rem' }}>
          🌍 Language Learning App
        </h1>
        <p style={{ fontSize: '1.5rem', color: '#374151' }}>
          React is working! ✅
        </p>
        <p style={{ color: '#6b7280', marginTop: '1rem' }}>
          If you see this, the basic app is rendering correctly.
        </p>
      </div>
    </div>
  );
};

export default TestApp;
