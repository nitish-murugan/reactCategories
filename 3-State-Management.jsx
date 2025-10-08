// State Management Example
import React, { useState, useEffect } from 'react';

const StateManagementApp = () => {
  // Multiple state variables for different data
  const [tickets, setTickets] = useState([]);
  const [filter, setFilter] = useState('all');
  const [counter, setCounter] = useState(0);
  const [formVisible, setFormVisible] = useState(false);
  const [newTicket, setNewTicket] = useState({
    title: '',
    priority: 'medium',
    status: 'open'
  });

  // State for statistics
  const [stats, setStats] = useState({
    total: 0,
    open: 0,
    closed: 0,
    inProgress: 0
  });

  // Update stats when tickets change
  useEffect(() => {
    const total = tickets.length;
    const open = tickets.filter(t => t.status === 'open').length;
    const closed = tickets.filter(t => t.status === 'closed').length;
    const inProgress = tickets.filter(t => t.status === 'in-progress').length;
    
    setStats({ total, open, closed, inProgress });
  }, [tickets]);

  const addTicket = () => {
    if (newTicket.title.trim()) {
      const ticket = {
        id: Date.now(),
        ...newTicket,
        number: counter + 1,
        createdAt: new Date().toLocaleString()
      };
      setTickets(prev => [...prev, ticket]);
      setCounter(prev => prev + 1);
      setNewTicket({ title: '', priority: 'medium', status: 'open' });
      setFormVisible(false);
    }
  };

  const updateTicketStatus = (id, newStatus) => {
    setTickets(prev => prev.map(ticket =>
      ticket.id === id ? { ...ticket, status: newStatus } : ticket
    ));
  };

  const filteredTickets = tickets.filter(ticket => {
    if (filter === 'all') return true;
    return ticket.status === filter;
  });

  return (
    <div>
      <h1>State Management Application</h1>
      
      {/* Statistics Dashboard */}
      <div>
        <h2>Statistics</h2>
        <div>
          <span>Total: {stats.total} | </span>
          <span>Open: {stats.open} | </span>
          <span>In Progress: {stats.inProgress} | </span>
          <span>Closed: {stats.closed}</span>
        </div>
        <p>Next Ticket Number: #{counter + 1}</p>
      </div>

      {/* Controls */}
      <div>
        <button onClick={() => setFormVisible(!formVisible)}>
          {formVisible ? 'Hide Form' : 'Add New Ticket'}
        </button>
        
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="all">All Tickets</option>
          <option value="open">Open</option>
          <option value="in-progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {/* Add Ticket Form */}
      {formVisible && (
        <div>
          <h3>Create New Ticket</h3>
          <input
            type="text"
            placeholder="Ticket Title"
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
          <button onClick={addTicket}>Create Ticket</button>
        </div>
      )}

      {/* Tickets List */}
      <div>
        <h2>Tickets ({filteredTickets.length})</h2>
        {filteredTickets.map(ticket => (
          <div key={ticket.id}>
            <h3>#{ticket.number} - {ticket.title}</h3>
            <p>Priority: {ticket.priority}</p>
            <p>Status: {ticket.status}</p>
            <p>Created: {ticket.createdAt}</p>
            <div>
              <button onClick={() => updateTicketStatus(ticket.id, 'open')}>
                Open
              </button>
              <button onClick={() => updateTicketStatus(ticket.id, 'in-progress')}>
                In Progress
              </button>
              <button onClick={() => updateTicketStatus(ticket.id, 'closed')}>
                Close
              </button>
            </div>
            <hr />
          </div>
        ))}
      </div>
    </div>
  );
};

export default StateManagementApp;