// API Integration Example
import React, { useState, useEffect } from 'react';

// Custom Hook for API calls
const useApi = (url, options = {}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const result = await response.json();
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (url) {
      fetchData();
    }
  }, [url]);

  return { data, loading, error, refetch: fetchData };
};

// Component for displaying users from JSONPlaceholder API
const UsersComponent = () => {
  const { data: users, loading, error, refetch } = useApi('https://jsonplaceholder.typicode.com/users');

  if (loading) return <div>Loading users...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      <h3>Users from API</h3>
      <button onClick={refetch}>Refresh Users</button>
      {users && users.map(user => (
        <div key={user.id} style={{ border: '1px solid #ddd', padding: '10px', margin: '5px' }}>
          <h4>{user.name}</h4>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>
        </div>
      ))}
    </div>
  );
};

// Component for displaying posts
const PostsComponent = () => {
  const [selectedUserId, setSelectedUserId] = useState('1');
  const { data: posts, loading, error } = useApi(
    `https://jsonplaceholder.typicode.com/posts?userId=${selectedUserId}`
  );

  return (
    <div>
      <h3>Posts by User</h3>
      <select value={selectedUserId} onChange={(e) => setSelectedUserId(e.target.value)}>
        {[1,2,3,4,5].map(id => (
          <option key={id} value={id}>User {id}</option>
        ))}
      </select>
      
      {loading && <div>Loading posts...</div>}
      {error && <div>Error: {error}</div>}
      {posts && posts.map(post => (
        <div key={post.id} style={{ border: '1px solid #ddd', padding: '10px', margin: '5px' }}>
          <h4>{post.title}</h4>
          <p>{post.body}</p>
        </div>
      ))}
    </div>
  );
};

// Component for creating posts
const CreatePostComponent = () => {
  const [formData, setFormData] = useState({ title: '', body: '', userId: 1 });
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();
      setResponse(result);
      setFormData({ title: '', body: '', userId: 1 });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3>Create New Post</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Post Title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            required
          />
        </div>
        <div>
          <textarea
            placeholder="Post Body"
            value={formData.body}
            onChange={(e) => setFormData({...formData, body: e.target.value})}
            required
          />
        </div>
        <div>
          <select
            value={formData.userId}
            onChange={(e) => setFormData({...formData, userId: parseInt(e.target.value)})}
          >
            {[1,2,3,4,5].map(id => (
              <option key={id} value={id}>User {id}</option>
            ))}
          </select>
        </div>
        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Post'}
        </button>
      </form>

      {error && <div style={{color: 'red'}}>Error: {error}</div>}
      {response && (
        <div style={{border: '1px solid green', padding: '10px', margin: '10px'}}>
          <h4>Post Created Successfully!</h4>
          <p><strong>ID:</strong> {response.id}</p>
          <p><strong>Title:</strong> {response.title}</p>
          <p><strong>Body:</strong> {response.body}</p>
        </div>
      )}
    </div>
  );
};

// Weather API Component (using OpenWeatherMap-like structure)
const WeatherComponent = () => {
  const [city, setCity] = useState('London');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Mock weather data since we need API key for real weather service
  const fetchWeather = async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock weather data
      const mockWeather = {
        name: city,
        main: {
          temp: Math.floor(Math.random() * 30) + 10, // Random temp between 10-40
          humidity: Math.floor(Math.random() * 50) + 30,
          pressure: Math.floor(Math.random() * 100) + 1000
        },
        weather: [
          {
            main: ['Sunny', 'Cloudy', 'Rainy', 'Snowy'][Math.floor(Math.random() * 4)],
            description: 'Weather description'
          }
        ],
        wind: {
          speed: Math.floor(Math.random() * 20) + 5
        }
      };
      
      setWeather(mockWeather);
    } catch (err) {
      setError('Failed to fetch weather data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div>
      <h3>Weather Information (Mock API)</h3>
      <div>
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button onClick={fetchWeather}>Get Weather</button>
      </div>

      {loading && <div>Loading weather...</div>}
      {error && <div>Error: {error}</div>}
      {weather && (
        <div style={{border: '1px solid #ddd', padding: '15px', margin: '10px'}}>
          <h4>Weather in {weather.name}</h4>
          <p><strong>Temperature:</strong> {weather.main.temp}°C</p>
          <p><strong>Condition:</strong> {weather.weather[0].main}</p>
          <p><strong>Humidity:</strong> {weather.main.humidity}%</p>
          <p><strong>Pressure:</strong> {weather.main.pressure} hPa</p>
          <p><strong>Wind Speed:</strong> {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
};

// Main API Integration App
const APIIntegrationApp = () => {
  const [activeTab, setActiveTab] = useState('users');

  const tabs = [
    { id: 'users', label: 'Users', component: <UsersComponent /> },
    { id: 'posts', label: 'Posts', component: <PostsComponent /> },
    { id: 'create', label: 'Create Post', component: <CreatePostComponent /> },
    { id: 'weather', label: 'Weather', component: <WeatherComponent /> }
  ];

  return (
    <div>
      <h1>API Integration Example</h1>
      
      {/* Tab Navigation */}
      <div style={{ borderBottom: '1px solid #ccc', marginBottom: '20px' }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '10px 15px',
              border: 'none',
              backgroundColor: activeTab === tab.id ? '#007bff' : '#f8f9fa',
              color: activeTab === tab.id ? 'white' : 'black',
              cursor: 'pointer'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {tabs.find(tab => tab.id === activeTab)?.component}
      </div>

      {/* API Information */}
      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f8f9fa' }}>
        <h3>API Integration Features Demonstrated:</h3>
        <ul>
          <li><strong>GET Requests:</strong> Fetching users and posts from JSONPlaceholder API</li>
          <li><strong>POST Requests:</strong> Creating new posts</li>
          <li><strong>Loading States:</strong> Showing loading indicators during API calls</li>
          <li><strong>Error Handling:</strong> Displaying error messages when API calls fail</li>
          <li><strong>Custom Hooks:</strong> useApi hook for reusable API logic</li>
          <li><strong>Dynamic Endpoints:</strong> Changing API endpoints based on user input</li>
          <li><strong>Mock APIs:</strong> Simulating API responses for demonstration</li>
        </ul>
      </div>
    </div>
  );
};

export default APIIntegrationApp;