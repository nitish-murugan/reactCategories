import React, { useState } from 'react';

const StateApp = () => {
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('open');
  const [filter, setFilter] = useState('all');

  const addItem = () => {
    if (title.trim()) {
      setItems([...items, { id: Date.now(), title, status }]);
      setTitle('');
    }
  };

  const updateStatus = (id, newStatus) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, status: newStatus } : item
    ));
  };

  const filteredItems = items.filter(item => 
    filter === 'all' || item.status === filter
  );

  return (
    <div>
      <h1>State Management</h1>
      
      <div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="open">Open</option>
          <option value="progress">In Progress</option>
          <option value="done">Done</option>
        </select>
        <button onClick={addItem}>Add</button>
      </div>

      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="all">All</option>
        <option value="open">Open</option>
        <option value="progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <div>
        {filteredItems.map(item => (
          <div key={item.id}>
            <h3>{item.title}</h3>
            <p>Status: {item.status}</p>
            <button onClick={() => updateStatus(item.id, 'open')}>Open</button>
            <button onClick={() => updateStatus(item.id, 'progress')}>Progress</button>
            <button onClick={() => updateStatus(item.id, 'done')}>Done</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StateApp;