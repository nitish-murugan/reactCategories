// Components & Styling Example
import React, { useState } from 'react';

// Button Component with different variants
const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'medium', 
  disabled = false, 
  onClick,
  fullWidth = false 
}) => {
  const baseStyles = {
    border: 'none',
    borderRadius: '4px',
    cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'inherit',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    width: fullWidth ? '100%' : 'auto',
    opacity: disabled ? 0.6 : 1
  };

  const variants = {
    primary: {
      backgroundColor: '#007bff',
      color: 'white',
      border: '1px solid #007bff'
    },
    secondary: {
      backgroundColor: '#6c757d',
      color: 'white',
      border: '1px solid #6c757d'
    },
    success: {
      backgroundColor: '#28a745',
      color: 'white',
      border: '1px solid #28a745'
    },
    danger: {
      backgroundColor: '#dc3545',
      color: 'white',
      border: '1px solid #dc3545'
    },
    outline: {
      backgroundColor: 'transparent',
      color: '#007bff',
      border: '1px solid #007bff'
    }
  };

  const sizes = {
    small: { padding: '6px 12px', fontSize: '12px' },
    medium: { padding: '8px 16px', fontSize: '14px' },
    large: { padding: '12px 24px', fontSize: '16px' }
  };

  const buttonStyle = {
    ...baseStyles,
    ...variants[variant],
    ...sizes[size]
  };

  return (
    <button 
      style={buttonStyle} 
      onClick={onClick} 
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// Card Component
const Card = ({ title, children, footer, className = '' }) => {
  const cardStyle = {
    border: '1px solid #dee2e6',
    borderRadius: '8px',
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
    margin: '10px',
    overflow: 'hidden'
  };

  const headerStyle = {
    padding: '16px',
    borderBottom: '1px solid #dee2e6',
    backgroundColor: '#f8f9fa',
    fontWeight: 'bold',
    fontSize: '18px'
  };

  const bodyStyle = {
    padding: '16px'
  };

  const footerStyle = {
    padding: '12px 16px',
    borderTop: '1px solid #dee2e6',
    backgroundColor: '#f8f9fa',
    textAlign: 'right'
  };

  return (
    <div style={cardStyle} className={className}>
      {title && <div style={headerStyle}>{title}</div>}
      <div style={bodyStyle}>{children}</div>
      {footer && <div style={footerStyle}>{footer}</div>}
    </div>
  );
};

// Input Component
const Input = ({ 
  type = 'text', 
  placeholder, 
  value, 
  onChange, 
  label,
  error,
  required = false,
  disabled = false,
  fullWidth = false
}) => {
  const containerStyle = {
    marginBottom: '16px',
    width: fullWidth ? '100%' : 'auto'
  };

  const labelStyle = {
    display: 'block',
    marginBottom: '4px',
    fontWeight: '500',
    color: '#333'
  };

  const inputStyle = {
    width: fullWidth ? '100%' : '200px',
    padding: '8px 12px',
    border: `1px solid ${error ? '#dc3545' : '#ced4da'}`,
    borderRadius: '4px',
    fontSize: '14px',
    backgroundColor: disabled ? '#f8f9fa' : 'white',
    color: disabled ? '#6c757d' : '#333'
  };

  const errorStyle = {
    color: '#dc3545',
    fontSize: '12px',
    marginTop: '4px'
  };

  return (
    <div style={containerStyle}>
      {label && (
        <label style={labelStyle}>
          {label} {required && <span style={{color: '#dc3545'}}>*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        style={inputStyle}
        disabled={disabled}
        required={required}
      />
      {error && <div style={errorStyle}>{error}</div>}
    </div>
  );
};

// Modal Component
const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  };

  const modalStyle = {
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '0',
    maxWidth: '500px',
    width: '90%',
    maxHeight: '90%',
    overflow: 'auto',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
  };

  const headerStyle = {
    padding: '16px',
    borderBottom: '1px solid #dee2e6',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  const bodyStyle = {
    padding: '16px'
  };

  return (
    <div style={overlayStyle} onClick={onClose}>
      <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
        <div style={headerStyle}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button 
            onClick={onClose}
            style={{ 
              background: 'none', 
              border: 'none', 
              fontSize: '20px', 
              cursor: 'pointer' 
            }}
          >
            ×
          </button>
        </div>
        <div style={bodyStyle}>{children}</div>
      </div>
    </div>
  );
};

// Alert Component
const Alert = ({ type = 'info', children, onClose }) => {
  const types = {
    info: { backgroundColor: '#d1ecf1', color: '#0c5460', border: '#bee5eb' },
    success: { backgroundColor: '#d4edda', color: '#155724', border: '#c3e6cb' },
    warning: { backgroundColor: '#fff3cd', color: '#856404', border: '#ffeaa7' },
    danger: { backgroundColor: '#f8d7da', color: '#721c24', border: '#f5c6cb' }
  };

  const alertStyle = {
    padding: '12px 16px',
    margin: '10px 0',
    border: `1px solid ${types[type].border}`,
    borderRadius: '4px',
    backgroundColor: types[type].backgroundColor,
    color: types[type].color,
    position: 'relative'
  };

  const closeButtonStyle = {
    position: 'absolute',
    top: '8px',
    right: '12px',
    background: 'none',
    border: 'none',
    fontSize: '18px',
    cursor: 'pointer',
    color: 'inherit'
  };

  return (
    <div style={alertStyle}>
      {children}
      {onClose && (
        <button style={closeButtonStyle} onClick={onClose}>
          ×
        </button>
      )}
    </div>
  );
};

// Badge Component
const Badge = ({ children, variant = 'primary', size = 'medium' }) => {
  const variants = {
    primary: { backgroundColor: '#007bff', color: 'white' },
    secondary: { backgroundColor: '#6c757d', color: 'white' },
    success: { backgroundColor: '#28a745', color: 'white' },
    danger: { backgroundColor: '#dc3545', color: 'white' },
    warning: { backgroundColor: '#ffc107', color: '#212529' },
    info: { backgroundColor: '#17a2b8', color: 'white' }
  };

  const sizes = {
    small: { padding: '2px 6px', fontSize: '10px' },
    medium: { padding: '4px 8px', fontSize: '12px' },
    large: { padding: '6px 10px', fontSize: '14px' }
  };

  const badgeStyle = {
    display: 'inline-block',
    borderRadius: '12px',
    fontWeight: 'bold',
    textAlign: 'center',
    ...variants[variant],
    ...sizes[size]
  };

  return <span style={badgeStyle}>{children}</span>;
};

// Main Components & Styling App
const ComponentsStylingApp = () => {
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [alerts, setAlerts] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      const newAlert = {
        id: Date.now(),
        type: 'success',
        message: `Thank you ${formData.name}! Your message has been sent.`
      };
      setAlerts([...alerts, newAlert]);
      setFormData({ name: '', email: '', message: '' });
      setShowModal(false);
    } else {
      const newAlert = {
        id: Date.now(),
        type: 'danger',
        message: 'Please fill in all required fields.'
      };
      setAlerts([...alerts, newAlert]);
    }
  };

  const removeAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const cardFooter = (
    <div>
      <Button variant="outline" size="small">Learn More</Button>
      <Button variant="primary" size="small" style={{ marginLeft: '8px' }}>
        Get Started
      </Button>
    </div>
  );

  return (
    <div style={{ padding: '20px', backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>
        Components & Styling Example
      </h1>

      {/* Alerts */}
      {alerts.map(alert => (
        <Alert 
          key={alert.id} 
          type={alert.type} 
          onClose={() => removeAlert(alert.id)}
        >
          {alert.message}
        </Alert>
      ))}

      {/* Button Examples */}
      <Card title="Button Variants">
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="success">Success</Button>
          <Button variant="danger">Danger</Button>
          <Button variant="outline">Outline</Button>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '15px' }}>
          <Button size="small">Small</Button>
          <Button size="medium">Medium</Button>
          <Button size="large">Large</Button>
        </div>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <Button disabled>Disabled</Button>
          <Button fullWidth>Full Width Button</Button>
        </div>
      </Card>

      {/* Badge Examples */}
      <Card title="Badges">
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <span>Status: <Badge variant="success">Active</Badge></span>
          <span>Priority: <Badge variant="danger">High</Badge></span>
          <span>Type: <Badge variant="info">Premium</Badge></span>
          <span>Count: <Badge variant="secondary">42</Badge></span>
          <span>Warning: <Badge variant="warning">Limited</Badge></span>
        </div>
        
        <div style={{ marginTop: '15px', display: 'flex', gap: '10px', alignItems: 'center' }}>
          <Badge size="small">Small</Badge>
          <Badge size="medium">Medium</Badge>
          <Badge size="large">Large</Badge>
        </div>
      </Card>

      {/* Card Examples */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        <Card 
          title="Feature Card" 
          footer={cardFooter}
        >
          <p>This is a sample card component with a title, body content, and footer actions.</p>
          <p>Cards are great for organizing content into digestible sections.</p>
        </Card>

        <Card title="Statistics">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#007bff' }}>1,234</div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>Users</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#28a745' }}>567</div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>Orders</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#ffc107' }}>89</div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>Pending</div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc3545' }}>12</div>
              <div style={{ fontSize: '12px', color: '#6c757d' }}>Issues</div>
            </div>
          </div>
        </Card>

        <Card title="Quick Actions">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <Button variant="primary" fullWidth onClick={() => setShowModal(true)}>
              Open Contact Form
            </Button>
            <Button variant="secondary" fullWidth>
              View Reports
            </Button>
            <Button variant="outline" fullWidth>
              Export Data
            </Button>
          </div>
        </Card>
      </div>

      {/* Modal */}
      <Modal 
        isOpen={showModal} 
        onClose={() => setShowModal(false)}
        title="Contact Form"
      >
        <form onSubmit={handleSubmit}>
          <Input
            label="Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            placeholder="Enter your name"
            required
            fullWidth
          />
          
          <Input
            type="email"
            label="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            placeholder="Enter your email"
            required
            fullWidth
          />
          
          <div style={{ marginBottom: '16px' }}>
            <label style={{ display: 'block', marginBottom: '4px', fontWeight: '500' }}>
              Message <span style={{color: '#dc3545'}}>*</span>
            </label>
            <textarea
              value={formData.message}
              onChange={(e) => setFormData({...formData, message: e.target.value})}
              placeholder="Enter your message"
              required
              style={{
                width: '100%',
                padding: '8px 12px',
                border: '1px solid #ced4da',
                borderRadius: '4px',
                fontSize: '14px',
                minHeight: '100px',
                resize: 'vertical'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              Send Message
            </Button>
          </div>
        </form>
      </Modal>

      {/* Information */}
      <Card title="Components Demonstrated">
        <ul style={{ lineHeight: '1.6' }}>
          <li><strong>Button:</strong> Multiple variants, sizes, and states</li>
          <li><strong>Card:</strong> Structured content containers with headers and footers</li>
          <li><strong>Input:</strong> Form inputs with labels, validation, and styling</li>
          <li><strong>Modal:</strong> Overlay dialogs for forms and content</li>
          <li><strong>Alert:</strong> Notification messages with different types</li>
          <li><strong>Badge:</strong> Small status indicators and labels</li>
          <li><strong>Responsive Design:</strong> Grid layouts and flexible components</li>
          <li><strong>Custom Styling:</strong> Inline styles for consistent appearance</li>
        </ul>
      </Card>
    </div>
  );
};

export default ComponentsStylingApp;