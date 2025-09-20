import React from 'react';

// Absolutely minimal Dashboard - no dependencies, no complex logic
export default function Dashboard() {
  console.log('Dashboard component is rendering...');
  
  return (
    <div style={{ 
      padding: '20px',
      backgroundColor: '#ffffff',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ 
        color: '#2563eb', 
        fontSize: '36px', 
        textAlign: 'center',
        marginBottom: '20px'
      }}>
        🎯 CRM Dashboard is Working!
      </h1>
      
      <p style={{ 
        color: '#6b7280', 
        fontSize: '18px', 
        textAlign: 'center',
        marginBottom: '40px'
      }}>
        If you can see this, the Dashboard is rendering correctly
      </p>
      
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
      }}>
        <div style={{
          backgroundColor: '#f3f4f6',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #d1d5db'
        }}>
          <h3 style={{ color: '#374151', marginBottom: '10px' }}>Total Revenue</h3>
          <p style={{ color: '#059669', fontSize: '24px', fontWeight: 'bold' }}>$124,500</p>
        </div>
        
        <div style={{
          backgroundColor: '#f3f4f6',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #d1d5db'
        }}>
          <h3 style={{ color: '#374151', marginBottom: '10px' }}>Active Deals</h3>
          <p style={{ color: '#2563eb', fontSize: '24px', fontWeight: 'bold' }}>47</p>
        </div>
        
        <div style={{
          backgroundColor: '#f3f4f6',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #d1d5db'
        }}>
          <h3 style={{ color: '#374151', marginBottom: '10px' }}>New Contacts</h3>
          <p style={{ color: '#7c3aed', fontSize: '24px', fontWeight: 'bold' }}>1,284</p>
        </div>
        
        <div style={{
          backgroundColor: '#f3f4f6',
          padding: '20px',
          borderRadius: '8px',
          border: '1px solid #d1d5db'
        }}>
          <h3 style={{ color: '#374151', marginBottom: '10px' }}>Conversion Rate</h3>
          <p style={{ color: '#ea580c', fontSize: '24px', fontWeight: 'bold' }}>3.2%</p>
        </div>
      </div>
      
      <div style={{
        backgroundColor: '#f3f4f6',
        padding: '20px',
        borderRadius: '8px',
        border: '1px solid #d1d5db',
        textAlign: 'center'
      }}>
        <h2 style={{ color: '#374151', marginBottom: '15px' }}>Test Button</h2>
        <button 
          style={{
            backgroundColor: '#2563eb',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '6px',
            fontSize: '16px',
            cursor: 'pointer'
          }}
          onClick={() => {
            console.log('Dashboard button clicked!');
            alert('Dashboard is working perfectly!');
          }}
        >
          Click Me - Dashboard Test
        </button>
      </div>
      
      <div style={{
        marginTop: '40px',
        padding: '20px',
        backgroundColor: '#fef3c7',
        borderRadius: '8px',
        border: '1px solid #f59e0b'
      }}>
        <h3 style={{ color: '#92400e', marginBottom: '10px' }}>Debug Info:</h3>
        <p style={{ color: '#92400e', fontSize: '14px' }}>
          Component rendered at: {new Date().toLocaleString()}
        </p>
        <p style={{ color: '#92400e', fontSize: '14px' }}>
          React version: {React.version}
        </p>
      </div>
    </div>
  );
}