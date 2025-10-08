// React Hooks Implementation Example
import React, { useState, useEffect, useReducer, useCallback, useMemo, useRef } from 'react';

// Custom Hook for localStorage
const useLocalStorage = (key, initialValue) => {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  };

  return [storedValue, setValue];
};

// Custom Hook for Timer
const useTimer = (initialTime = 0) => {
  const [time, setTime] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const start = () => setIsRunning(true);
  const stop = () => setIsRunning(false);
  const reset = () => {
    setTime(0);
    setIsRunning(false);
  };

  return { time, isRunning, start, stop, reset };
};

// Reducer for task management
const taskReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TASK':
      return [...state, { id: Date.now(), text: action.payload, completed: false }];
    case 'TOGGLE_TASK':
      return state.map(task =>
        task.id === action.payload ? { ...task, completed: !task.completed } : task
      );
    case 'DELETE_TASK':
      return state.filter(task => task.id !== action.payload);
    case 'EDIT_TASK':
      return state.map(task =>
        task.id === action.payload.id ? { ...task, text: action.payload.text } : task
      );
    default:
      return state;
  }
};

// Main Hooks Component
const HooksImplementation = () => {
  // useState Hook
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');
  
  // useReducer Hook
  const [tasks, dispatch] = useReducer(taskReducer, []);
  const [newTask, setNewTask] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  // useRef Hook
  const inputRef = useRef(null);
  const renderCount = useRef(0);

  // Custom Hooks
  const [preferences, setPreferences] = useLocalStorage('userPreferences', {
    theme: 'light',
    notifications: true
  });
  const timer = useTimer();

  // useEffect Hook
  useEffect(() => {
    renderCount.current += 1;
  });

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === 'Enter' && newTask.trim()) {
        handleAddTask();
      }
    };

    document.addEventListener('keypress', handleKeyPress);
    return () => document.removeEventListener('keypress', handleKeyPress);
  }, [newTask]);

  // useCallback Hook
  const handleAddTask = useCallback(() => {
    if (newTask.trim()) {
      dispatch({ type: 'ADD_TASK', payload: newTask });
      setNewTask('');
      inputRef.current?.focus();
    }
  }, [newTask]);

  const handleEditTask = useCallback((id, text) => {
    dispatch({ type: 'EDIT_TASK', payload: { id, text } });
    setEditingId(null);
    setEditText('');
  }, []);

  // useMemo Hook
  const taskStats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { total, completed, pending, completionRate };
  }, [tasks]);

  const expensiveCalculation = useMemo(() => {
    // Simulate expensive calculation
    let result = 0;
    for (let i = 0; i < count * 1000; i++) {
      result += i;
    }
    return result;
  }, [count]);

  // Event Handlers
  const focusInput = () => {
    inputRef.current?.focus();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div>
      <h1>React Hooks Implementation</h1>
      <p>Component rendered: {renderCount.current} times</p>

      {/* useState Example */}
      <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
        <h2>useState Hook</h2>
        <p>Count: {count}</p>
        <button onClick={() => setCount(count + 1)}>Increment</button>
        <button onClick={() => setCount(count - 1)}>Decrement</button>
        <button onClick={() => setCount(0)}>Reset</button>
        
        <div>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
          <p>Hello, {name}!</p>
        </div>
        
        <p>Expensive calculation result: {expensiveCalculation}</p>
      </div>

      {/* useRef Hook */}
      <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
        <h2>useRef Hook</h2>
        <button onClick={focusInput}>Focus Input Below</button>
      </div>

      {/* useReducer Hook */}
      <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
        <h2>useReducer Hook - Task Manager</h2>
        
        {/* Task Stats */}
        <div>
          <p><strong>Total:</strong> {taskStats.total} | 
             <strong> Completed:</strong> {taskStats.completed} | 
             <strong> Pending:</strong> {taskStats.pending} | 
             <strong> Progress:</strong> {taskStats.completionRate}%</p>
        </div>

        {/* Add Task */}
        <div>
          <input
            ref={inputRef}
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="Enter new task"
          />
          <button onClick={handleAddTask}>Add Task</button>
        </div>

        {/* Task List */}
        <div>
          {tasks.map(task => (
            <div key={task.id} style={{ 
              padding: '5px', 
              textDecoration: task.completed ? 'line-through' : 'none' 
            }}>
              {editingId === task.id ? (
                <div>
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <button onClick={() => handleEditTask(task.id, editText)}>Save</button>
                  <button onClick={() => setEditingId(null)}>Cancel</button>
                </div>
              ) : (
                <div>
                  <span>{task.text}</span>
                  <button onClick={() => dispatch({ type: 'TOGGLE_TASK', payload: task.id })}>
                    {task.completed ? 'Undo' : 'Complete'}
                  </button>
                  <button onClick={() => {
                    setEditingId(task.id);
                    setEditText(task.text);
                  }}>
                    Edit
                  </button>
                  <button onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}>
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Custom Hook - Timer */}
      <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
        <h2>Custom Hook - Timer</h2>
        <p>Time: {formatTime(timer.time)}</p>
        <button onClick={timer.start} disabled={timer.isRunning}>Start</button>
        <button onClick={timer.stop} disabled={!timer.isRunning}>Stop</button>
        <button onClick={timer.reset}>Reset</button>
      </div>

      {/* Custom Hook - localStorage */}
      <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
        <h2>Custom Hook - Local Storage</h2>
        <div>
          <label>
            Theme: 
            <select 
              value={preferences.theme} 
              onChange={(e) => setPreferences({...preferences, theme: e.target.value})}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </label>
        </div>
        <div>
          <label>
            <input
              type="checkbox"
              checked={preferences.notifications}
              onChange={(e) => setPreferences({...preferences, notifications: e.target.checked})}
            />
            Enable Notifications
          </label>
        </div>
        <p>Current preferences: {JSON.stringify(preferences)}</p>
      </div>
    </div>
  );
};

export default HooksImplementation;