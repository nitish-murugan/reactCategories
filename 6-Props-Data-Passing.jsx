import React, { useState } from 'react';

const UserCard = ({ user, onEdit, onDelete }) => (
  <div>
    <h3>{user.name}</h3>
    <p>Email: {user.email}</p>
    <p>Role: {user.role}</p>
    <button onClick={() => onEdit(user)}>Edit</button>
    <button onClick={() => onDelete(user.id)}>Delete</button>
  </div>
);

const PropsApp = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'John', email: 'john@example.com', role: 'Admin' },
    { id: 2, name: 'Jane', email: 'jane@example.com', role: 'User' }
  ]);

  const handleEdit = (user) => {
    const newName = prompt('New name:', user.name);
    if (newName) {
      setUsers(users.map(u => 
        u.id === user.id ? { ...u, name: newName } : u
      ));
    }
  };

  const handleDelete = (id) => {
    setUsers(users.filter(user => user.id !== id));
  };

  return (
    <div>
      <h1>Props Example</h1>
      {users.map(user => (
        <UserCard
          key={user.id}
          user={user}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      ))}
    </div>
  );
};

export default PropsApp;