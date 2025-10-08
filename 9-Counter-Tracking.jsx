// Counter/Tracking Applications Example
import React, { useState, useEffect, useRef } from 'react';

// Simple Counter Component
const SimpleCounter = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
      <h3>Simple Counter</h3>
      <p>Current Count: <strong>{count}</strong></p>
      <div>
        <label>Step: </label>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(parseInt(e.target.value) || 1)}
          min="1"
        />
      </div>
      <div>
        <button onClick={() => setCount(count + step)}>+ {step}</button>
        <button onClick={() => setCount(count - step)}>- {step}</button>
        <button onClick={() => setCount(0)}>Reset</button>
      </div>
    </div>
  );
};

// Quiz Question Counter
const QuizCounter = () => {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      id: 1,
      question: "What is React?",
      options: ["A library", "A framework", "A language", "A database"],
      correct: "A library"
    },
    {
      id: 2,
      question: "What is JSX?",
      options: ["JavaScript XML", "Java Syntax", "JSON Extended", "JavaScript Express"],
      correct: "JavaScript XML"
    },
    {
      id: 3,
      question: "What is a component?",
      options: ["A function", "A class", "Reusable code", "All of the above"],
      correct: "All of the above"
    },
    {
      id: 4,
      question: "What is state?",
      options: ["Static data", "Mutable data", "External data", "None"],
      correct: "Mutable data"
    },
    {
      id: 5,
      question: "What is props?",
      options: ["Properties", "Functions", "Events", "Styles"],
      correct: "Properties"
    }
  ];

  const totalQuestions = questions.length;
  const currentQ = questions[currentQuestion - 1];

  const handleAnswer = () => {
    if (selectedAnswer === currentQ.correct) {
      setCorrectAnswers(correctAnswers + 1);
    }
    
    if (currentQuestion < totalQuestions) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer('');
    } else {
      setShowResult(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(1);
    setCorrectAnswers(0);
    setSelectedAnswer('');
    setShowResult(false);
  };

  if (showResult) {
    const percentage = Math.round((correctAnswers / totalQuestions) * 100);
    return (
      <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
        <h3>Quiz Results</h3>
        <p>You answered <strong>{correctAnswers}</strong> out of <strong>{totalQuestions}</strong> questions correctly!</p>
        <p>Your score: <strong>{percentage}%</strong></p>
        <button onClick={resetQuiz}>Restart Quiz</button>
      </div>
    );
  }

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
      <h3>Quiz - Question Counter</h3>
      <p>Question <strong>{currentQuestion}</strong> of <strong>{totalQuestions}</strong></p>
      <div style={{ width: '100%', backgroundColor: '#f0f0f0', borderRadius: '10px' }}>
        <div style={{
          width: `${(currentQuestion / totalQuestions) * 100}%`,
          backgroundColor: '#007bff',
          height: '10px',
          borderRadius: '10px'
        }}></div>
      </div>
      
      <h4>{currentQ.question}</h4>
      {currentQ.options.map(option => (
        <div key={option}>
          <label>
            <input
              type="radio"
              value={option}
              checked={selectedAnswer === option}
              onChange={(e) => setSelectedAnswer(e.target.value)}
            />
            {option}
          </label>
        </div>
      ))}
      
      <button 
        onClick={handleAnswer} 
        disabled={!selectedAnswer}
        style={{ marginTop: '10px' }}
      >
        {currentQuestion < totalQuestions ? 'Next Question' : 'Finish Quiz'}
      </button>
      
      <p>Correct answers so far: <strong>{correctAnswers}</strong></p>
    </div>
  );
};

// Ticket Tracking System
const TicketTracker = () => {
  const [tickets, setTickets] = useState([]);
  const [nextTicketNumber, setNextTicketNumber] = useState(1001);
  const [newTicket, setNewTicket] = useState({ title: '', priority: 'medium' });

  const addTicket = () => {
    if (newTicket.title.trim()) {
      const ticket = {
        id: Date.now(),
        number: nextTicketNumber,
        title: newTicket.title,
        priority: newTicket.priority,
        status: 'open',
        createdAt: new Date().toLocaleString()
      };
      setTickets([...tickets, ticket]);
      setNextTicketNumber(nextTicketNumber + 1);
      setNewTicket({ title: '', priority: 'medium' });
    }
  };

  const updateStatus = (id, newStatus) => {
    setTickets(tickets.map(ticket =>
      ticket.id === id ? { ...ticket, status: newStatus } : ticket
    ));
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return '#dc3545';
      case 'in-progress': return '#ffc107';
      case 'resolved': return '#28a745';
      default: return '#6c757d';
    }
  };

  const statusCounts = {
    open: tickets.filter(t => t.status === 'open').length,
    'in-progress': tickets.filter(t => t.status === 'in-progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
      <h3>Ticket Tracking System</h3>
      
      {/* Statistics */}
      <div style={{ marginBottom: '15px' }}>
        <p><strong>Next Ticket Number:</strong> #{nextTicketNumber}</p>
        <p><strong>Total Tickets:</strong> {tickets.length}</p>
        <div>
          <span style={{ color: getStatusColor('open') }}>Open: {statusCounts.open}</span> | 
          <span style={{ color: getStatusColor('in-progress') }}> In Progress: {statusCounts['in-progress']}</span> | 
          <span style={{ color: getStatusColor('resolved') }}> Resolved: {statusCounts.resolved}</span>
        </div>
      </div>

      {/* Add New Ticket */}
      <div style={{ marginBottom: '15px' }}>
        <input
          type="text"
          placeholder="Ticket title"
          value={newTicket.title}
          onChange={(e) => setNewTicket({...newTicket, title: e.target.value})}
        />
        <select
          value={newTicket.priority}
          onChange={(e) => setNewTicket({...newTicket, priority: e.target.value})}
        >
          <option value="low">Low Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="high">High Priority</option>
        </select>
        <button onClick={addTicket}>Add Ticket</button>
      </div>

      {/* Tickets List */}
      <div>
        {tickets.map(ticket => (
          <div key={ticket.id} style={{ 
            border: '1px solid #ddd', 
            padding: '10px', 
            margin: '5px',
            borderLeft: `4px solid ${getStatusColor(ticket.status)}`
          }}>
            <h4>#{ticket.number} - {ticket.title}</h4>
            <p>Priority: {ticket.priority} | Status: {ticket.status}</p>
            <p>Created: {ticket.createdAt}</p>
            <div>
              <button onClick={() => updateStatus(ticket.id, 'open')}>Open</button>
              <button onClick={() => updateStatus(ticket.id, 'in-progress')}>In Progress</button>
              <button onClick={() => updateStatus(ticket.id, 'resolved')}>Resolve</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Time Tracking Component
const TimeTracker = () => {
  const [sessions, setSessions] = useState([]);
  const [currentSession, setCurrentSession] = useState(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (currentSession) {
      intervalRef.current = setInterval(() => {
        setElapsedTime(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [currentSession]);

  const startSession = (taskName) => {
    if (!taskName.trim()) return;
    
    const session = {
      id: Date.now(),
      task: taskName,
      startTime: new Date(),
      endTime: null,
      duration: 0
    };
    setCurrentSession(session);
    setElapsedTime(0);
  };

  const stopSession = () => {
    if (currentSession) {
      const endTime = new Date();
      const duration = Math.floor((endTime - currentSession.startTime) / 1000);
      const completedSession = {
        ...currentSession,
        endTime,
        duration
      };
      setSessions([...sessions, completedSession]);
      setCurrentSession(null);
      setElapsedTime(0);
    }
  };

  const formatTime = (seconds) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalTime = sessions.reduce((total, session) => total + session.duration, 0);

  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', margin: '10px' }}>
      <h3>Time Tracker</h3>
      
      {/* Current Session */}
      {currentSession ? (
        <div style={{ backgroundColor: '#e7f3ff', padding: '10px', margin: '10px 0' }}>
          <h4>Current Session: {currentSession.task}</h4>
          <p>Elapsed Time: <strong>{formatTime(elapsedTime)}</strong></p>
          <button onClick={stopSession}>Stop Session</button>
        </div>
      ) : (
        <div>
          <input
            type="text"
            placeholder="Enter task name"
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                startSession(e.target.value);
                e.target.value = '';
              }
            }}
          />
          <button onClick={() => {
            const input = document.querySelector('input[placeholder="Enter task name"]');
            startSession(input.value);
            input.value = '';
          }}>
            Start Session
          </button>
        </div>
      )}

      {/* Statistics */}
      <div style={{ marginTop: '15px' }}>
        <p><strong>Total Sessions:</strong> {sessions.length}</p>
        <p><strong>Total Time Tracked:</strong> {formatTime(totalTime)}</p>
      </div>

      {/* Sessions History */}
      <div>
        <h4>Session History</h4>
        {sessions.length === 0 ? (
          <p>No sessions recorded yet.</p>
        ) : (
          sessions.map(session => (
            <div key={session.id} style={{ border: '1px solid #ddd', padding: '8px', margin: '5px' }}>
              <strong>{session.task}</strong>
              <p>Duration: {formatTime(session.duration)}</p>
              <p>Start: {session.startTime.toLocaleString()}</p>
              <p>End: {session.endTime.toLocaleString()}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

// Main Counter/Tracking App
const CounterTrackingApp = () => {
  return (
    <div>
      <h1>Counter/Tracking Applications</h1>
      <SimpleCounter />
      <QuizCounter />
      <TicketTracker />
      <TimeTracker />
    </div>
  );
};

export default CounterTrackingApp;