import React, { useState } from 'react';

const CRUDApp = () => {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [editId, setEditId] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      setItems(items.map(item => 
        item.id === editId ? { ...item, name, description } : item
      ));
      setEditId(null);
    } else {
      setItems([...items, { id: Date.now(), name, description }]);
    }
    setName('');
    setDescription('');
  };

  const handleEdit = (item) => {
    setName(item.name);
    setDescription(item.description);
    setEditId(item.id);
  };

  const handleDelete = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div>
      <h1>CRUD App</h1>
      <form onSubmit={handleSubmit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          required
        />
        <input
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          required
        />
        <button type="submit">
          {editId ? 'Update' : 'Add'}
        </button>
        {editId && <button type="button" onClick={() => setEditId(null)}>Cancel</button>}
      </form>

      <div>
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