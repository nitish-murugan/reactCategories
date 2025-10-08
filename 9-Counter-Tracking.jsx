import React, { useState } from 'react';

const CounterApp = () => {
  const [count, setCount] = useState(0);
  const [items, setItems] = useState([]);
  const [title, setTitle] = useState('');

  const addItem = () => {
    if (title.trim()) {
      setItems([...items, { id: Date.now(), title, count: count + 1 }]);
      setCount(count + 1);
      setTitle('');
    }
  };

  return (
    <div>
      <h1>Counter/Tracking App</h1>
      
      <div>
        <p>Current Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>

      <div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Item title"
        />
        <button onClick={addItem}>Add Item</button>
      </div>

      <div>
        <h3>Items ({items.length})</h3>
        {items.map(item => (
          <div key={item.id}>
            <p>#{item.count} - {item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CounterApp;