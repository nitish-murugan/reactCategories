// React Router Navigation Example
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';

// Home Component
const Home = () => {
  return (
    <div>
      <h2>Home Page</h2>
      <p>Welcome to the application!</p>
    </div>
  );
};

// About Component
const About = () => {
  return (
    <div>
      <h2>About Page</h2>
      <p>This is the about page with information about our application.</p>
    </div>
  );
};

// Services Component
const Services = () => {
  const navigate = useNavigate();
  const services = [
    { id: 1, name: 'Web Development', description: 'Custom web applications' },
    { id: 2, name: 'Mobile Development', description: 'iOS and Android apps' },
    { id: 3, name: 'Consulting', description: 'Technical consulting services' }
  ];

  return (
    <div>
      <h2>Services</h2>
      <div>
        {services.map(service => (
          <div key={service.id}>
            <h3>{service.name}</h3>
            <p>{service.description}</p>
            <button onClick={() => navigate(`/services/${service.id}`)}>
              View Details
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

// Service Detail Component
const ServiceDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const serviceDetails = {
    1: { name: 'Web Development', description: 'Custom web applications using modern frameworks', price: '$5000' },
    2: { name: 'Mobile Development', description: 'Native and cross-platform mobile applications', price: '$8000' },
    3: { name: 'Consulting', description: 'Expert technical consulting and architecture design', price: '$200/hour' }
  };

  const service = serviceDetails[id];

  if (!service) {
    return (
      <div>
        <h2>Service Not Found</h2>
        <button onClick={() => navigate('/services')}>Back to Services</button>
      </div>
    );
  }

  return (
    <div>
      <h2>{service.name}</h2>
      <p>{service.description}</p>
      <p><strong>Price:</strong> {service.price}</p>
      <button onClick={() => navigate('/services')}>Back to Services</button>
      <button onClick={() => navigate('/contact')}>Contact Us</button>
    </div>
  );
};

// Contact Component
const Contact = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
    navigate('/');
  };

  return (
    <div>
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input type="text" placeholder="Your Name" required />
        </div>
        <div>
          <input type="email" placeholder="Your Email" required />
        </div>
        <div>
          <textarea placeholder="Your Message" required></textarea>
        </div>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
};

// Multi-step Form Component
const MultiStepForm = () => {
  const [currentStep, setCurrentStep] = React.useState(1);
  const [formData, setFormData] = React.useState({
    personal: { name: '', email: '' },
    preferences: { service: '', budget: '' },
    additional: { message: '', newsletter: false }
  });

  const navigate = useNavigate();

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    alert('Form submitted successfully!');
    navigate('/');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div>
            <h3>Step 1: Personal Information</h3>
            <input 
              type="text" 
              placeholder="Name" 
              value={formData.personal.name}
              onChange={(e) => setFormData({
                ...formData, 
                personal: {...formData.personal, name: e.target.value}
              })}
            />
            <input 
              type="email" 
              placeholder="Email"
              value={formData.personal.email}
              onChange={(e) => setFormData({
                ...formData, 
                personal: {...formData.personal, email: e.target.value}
              })}
            />
          </div>
        );
      case 2:
        return (
          <div>
            <h3>Step 2: Preferences</h3>
            <select 
              value={formData.preferences.service}
              onChange={(e) => setFormData({
                ...formData, 
                preferences: {...formData.preferences, service: e.target.value}
              })}
            >
              <option value="">Select Service</option>
              <option value="web">Web Development</option>
              <option value="mobile">Mobile Development</option>
              <option value="consulting">Consulting</option>
            </select>
            <input 
              type="text" 
              placeholder="Budget"
              value={formData.preferences.budget}
              onChange={(e) => setFormData({
                ...formData, 
                preferences: {...formData.preferences, budget: e.target.value}
              })}
            />
          </div>
        );
      case 3:
        return (
          <div>
            <h3>Step 3: Additional Information</h3>
            <textarea 
              placeholder="Additional Message"
              value={formData.additional.message}
              onChange={(e) => setFormData({
                ...formData, 
                additional: {...formData.additional, message: e.target.value}
              })}
            />
            <label>
              <input 
                type="checkbox" 
                checked={formData.additional.newsletter}
                onChange={(e) => setFormData({
                  ...formData, 
                  additional: {...formData.additional, newsletter: e.target.checked}
                })}
              />
              Subscribe to newsletter
            </label>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <h2>Multi-Step Form</h2>
      <p>Step {currentStep} of 3</p>
      
      {renderStep()}
      
      <div>
        {currentStep > 1 && <button onClick={handlePrev}>Previous</button>}
        {currentStep < 3 ? (
          <button onClick={handleNext}>Next</button>
        ) : (
          <button onClick={handleSubmit}>Submit</button>
        )}
      </div>
    </div>
  );
};

// Navigation Component
const Navigation = () => {
  return (
    <nav>
      <Link to="/">Home</Link> | 
      <Link to="/about">About</Link> | 
      <Link to="/services">Services</Link> | 
      <Link to="/contact">Contact</Link> | 
      <Link to="/multistep">Multi-Step Form</Link>
    </nav>
  );
};

// Main Router App
const ReactRouterApp = () => {
  return (
    <Router>
      <div>
        <h1>React Router Navigation</h1>
        <Navigation />
        <hr />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:id" element={<ServiceDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/multistep" element={<MultiStepForm />} />
          <Route path="*" element={
            <div>
              <h2>Page Not Found</h2>
              <Link to="/">Go Home</Link>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
};

export default ReactRouterApp;