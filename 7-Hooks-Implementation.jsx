import React, { useState, useEffect, useRef } from 'react';

const HooksApp = () => {
  // useState
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // useRef
  const inputRef = useRef(null);
  
  // useEffect
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  const focusInput = () => inputRef.current.focus();

  return (
    <div>
      <h1>React Hooks</h1>
      
      <div>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(count - 1)}>-</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>

      <div>
        <input
          ref={inputRef}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
        <button onClick={focusInput}>Focus Input</button>
        <p>Hello, {name}!</p>
      </div>
    </div>
  );
};

export default HooksApp;