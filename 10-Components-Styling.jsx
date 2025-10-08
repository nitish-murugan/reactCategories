import React, { useState } from 'react';

const Button = ({ children, onClick, variant = 'primary' }) => {
  const styles = {
    primary: { backgroundColor: '#007bff', color: 'white' },
    secondary: { backgroundColor: '#6c757d', color: 'white' },
    danger: { backgroundColor: '#dc3545', color: 'white' }
  };
  
  return (
    <button 
      onClick={onClick}
      style={{
        padding: '8px 16px',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        ...styles[variant]
      }}
    >
      {children}
    </button>
  );
};

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        minWidth: '300px'
      }}>
        <h3>{title}</h3>
        {children}
        <Button onClick={onClose}>Close</Button>
      </div>
    </div>
  );
};

const ComponentsApp = () => {
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState('');

  return (
    <div style={{ padding: '20px' }}>
      <h1>Components & Styling</h1>
      
      <div>
        <Button onClick={() => setShowModal(true)}>Open Modal</Button>
        <Button variant="secondary" onClick={() => alert('Secondary!')}>Secondary</Button>
        <Button variant="danger" onClick={() => alert('Danger!')}>Danger</Button>
      </div>

      <div style={{ margin: '20px 0' }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          style={{
            padding: '8px',
            border: '1px solid #ccc',
            borderRadius: '4px'
          }}
        />
        <p>Hello, {name}!</p>
      </div>

      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title="Sample Modal"
      >
        <p>This is a modal dialog!</p>
        <p>You can put any content here.</p>
      </Modal>
    </div>
  );
};

export default ComponentsStylingApp;