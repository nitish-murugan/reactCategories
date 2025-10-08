// Form-Based Item Addition Example
import React, { useState } from 'react';

const FormItemAddition = () => {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: '',
    category: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      ...formData,
      dateAdded: new Date().toLocaleDateString()
    };
    setItems(prev => [...prev, newItem]);
    setFormData({ name: '', description: '', quantity: '', category: '' });
  };

  return (
    <div>
      <h1>Form-Based Item Addition</h1>
      
      {/* Form for adding items */}
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            name="name"
            placeholder="Item Name"
            value={formData.name}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <textarea
            name="description"
            placeholder="Description"
            value={formData.description}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            value={formData.quantity}
            onChange={handleInputChange}
            required
          />
        </div>
        <div>
          <select
            name="category"
            value={formData.category}
            onChange={handleInputChange}
            required
          >
            <option value="">Select Category</option>
            <option value="food">Food</option>
            <option value="electronics">Electronics</option>
            <option value="clothing">Clothing</option>
            <option value="books">Books</option>
            <option value="other">Other</option>
          </select>
        </div>
        <button type="submit">Add Item</button>
      </form>

      {/* Display added items */}
      <div>
        <h2>Added Items ({items.length})</h2>
        {items.map(item => (
          <div key={item.id}>
            <h3>{item.name}</h3>
            <p><strong>Description:</strong> {item.description}</p>
            <p><strong>Quantity:</strong> {item.quantity}</p>
            <p><strong>Category:</strong> {item.category}</p>
            <p><strong>Date Added:</strong> {item.dateAdded}</p>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FormItemAddition;