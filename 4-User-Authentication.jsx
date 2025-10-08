// User Authentication System Example
import React, { useState, createContext, useContext } from 'react';

// Authentication Context
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (username, password) => {
    // Simple authentication logic
    if (username && password) {
      setUser({ username, role: 'user', loginTime: new Date().toLocaleString() });
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  const register = (username, email, password) => {
    // Simple registration logic
    if (username && email && password) {
      setUser({ username, email, role: 'user', registeredAt: new Date().toLocaleString() });
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

// Login Component
const LoginForm = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(credentials.username, credentials.password)) {
      setError('');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Username"
            value={credentials.username}
            onChange={(e) => setCredentials({...credentials, username: e.target.value})}
            required
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            value={credentials.password}
            onChange={(e) => setCredentials({...credentials, password: e.target.value})}
            required
          />
        </div>
        <button type="submit">Login</button>
        {error && <p style={{color: 'red'}}>{error}</p>}
      </form>
    </div>
  );
};

// Registration Component
const RegisterForm = () => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    if (register(formData.username, formData.email, formData.password)) {
      setError('');
    } else {
      setError('Registration failed');
    }
  };

  return (
    <div>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            required
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
        </div>
        <div>
          <input
            type="password"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
            required
          />
        </div>
        <button type="submit">Register</button>
        {error && <p style={{color: 'red'}}>{error}</p>}
      </form>
    </div>
  );
};

// Dashboard Component (Protected)
const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Welcome, {user.username}!</p>
      <p>Role: {user.role}</p>
      <p>Login Time: {user.loginTime}</p>
      <button onClick={logout}>Logout</button>
      
      <div>
        <h3>Protected Content</h3>
        <p>This content is only visible to authenticated users.</p>
      </div>
    </div>
  );
};

// Main Authentication App
const AuthenticationApp = () => {
  const [currentView, setCurrentView] = useState('login');
  const { isAuthenticated } = useContext(AuthContext);

  if (isAuthenticated) {
    return <Dashboard />;
  }

  return (
    <div>
      <h1>User Authentication System</h1>
      <div>
        <button onClick={() => setCurrentView('login')}>Login</button>
        <button onClick={() => setCurrentView('register')}>Register</button>
      </div>
      
      {currentView === 'login' ? <LoginForm /> : <RegisterForm />}
    </div>
  );
};

// Wrapper Component
const UserAuthenticationSystem = () => {
  return (
    <AuthProvider>
      <AuthenticationApp />
    </AuthProvider>
  );
};

export default UserAuthenticationSystem;