// CRUD Operations Example - Generic CRUD Component
import React, { useState } from 'react';

const CRUDApp = () => {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '' });
  const [editingId, setEditingId] = useState(null);

  // Create
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingId) {
      // Update
      setItems(items.map(item => 
        item.id === editingId ? { ...formData, id: editingId } : item
      ));
      setEditingId(null);
    } else {
      // Create
      const newItem = { ...formData, id: Date.now() };
      setItems([...items, newItem]);
    }
    setFormData({ name: '', description: '' });
  };

  // Read - handled by rendering items

  // Update
  const handleEdit = (item) => {
    setFormData({ name: item.name, description: item.description });
    setEditingId(item.id);
  };

  // Delete
  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div>
      <h1>CRUD Application</h1>
      
      {/* Create/Update Form */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={formData.name}
          onChange={(e) => setFormData({...formData, name: e.target.value})}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={formData.description}
          onChange={(e) => setFormData({...formData, description: e.target.value})}
          required
        />
        <button type="submit">
          {editingId ? 'Update' : 'Add'} Item
        </button>
        {editingId && (
          <button type="button" onClick={() => {
            setEditingId(null);
            setFormData({ name: '', description: '' });
          }}>
            Cancel
          </button>
        )}
      </form>

      {/* Read - Display Items */}
      <div>
        <h2>Items List</h2>
        {items.map(item => (
          <div key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <button onClick={() => handleEdit(item)}>Edit</button>
            <button onClick={() => handleDelete(item.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CRUDApp;