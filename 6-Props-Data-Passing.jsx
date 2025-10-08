// Props for Data Passing Example
import React, { useState } from 'react';

// Child Component that receives props
const UserCard = ({ user, onEdit, onDelete, isSelected }) => {
  return (
    <div style={{ 
      border: '1px solid #ccc', 
      padding: '10px', 
      margin: '10px',
      backgroundColor: isSelected ? '#f0f0f0' : 'white'
    }}>
      <h3>{user.name}</h3>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Role:</strong> {user.role}</p>
      <p><strong>Department:</strong> {user.department}</p>
      <p><strong>Join Date:</strong> {user.joinDate}</p>
      <div>
        <button onClick={() => onEdit(user)}>Edit</button>
        <button onClick={() => onDelete(user.id)}>Delete</button>
      </div>
    </div>
  );
};

// Child Component for displaying statistics
const UserStats = ({ users, selectedDepartment }) => {
  const totalUsers = users.length;
  const departmentUsers = selectedDepartment 
    ? users.filter(user => user.department === selectedDepartment).length 
    : totalUsers;
  
  const departments = [...new Set(users.map(user => user.department))];

  return (
    <div style={{ border: '1px solid #ddd', padding: '15px', margin: '10px' }}>
      <h3>Statistics</h3>
      <p><strong>Total Users:</strong> {totalUsers}</p>
      <p><strong>Departments:</strong> {departments.length}</p>
      {selectedDepartment && (
        <p><strong>Users in {selectedDepartment}:</strong> {departmentUsers}</p>
      )}
      <div>
        <strong>Department Breakdown:</strong>
        {departments.map(dept => (
          <div key={dept}>
            {dept}: {users.filter(user => user.department === dept).length} users
          </div>
        ))}
      </div>
    </div>
  );
};

// Child Component for filters
const UserFilters = ({ 
  departments, 
  selectedDepartment, 
  onDepartmentChange, 
  searchTerm, 
  onSearchChange,
  sortBy,
  onSortChange 
}) => {
  return (
    <div style={{ border: '1px solid #ddd', padding: '15px', margin: '10px' }}>
      <h3>Filters</h3>
      <div>
        <label>Search: </label>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search users..."
        />
      </div>
      <div>
        <label>Department: </label>
        <select value={selectedDepartment} onChange={(e) => onDepartmentChange(e.target.value)}>
          <option value="">All Departments</option>
          {departments.map(dept => (
            <option key={dept} value={dept}>{dept}</option>
          ))}
        </select>
      </div>
      <div>
        <label>Sort by: </label>
        <select value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
          <option value="name">Name</option>
          <option value="department">Department</option>
          <option value="joinDate">Join Date</option>
          <option value="role">Role</option>
        </select>
      </div>
    </div>
  );
};

// Child Component for user form
const UserForm = ({ user, onSave, onCancel }) => {
  const [formData, setFormData] = useState(user || {
    name: '',
    email: '',
    role: 'Employee',
    department: 'IT',
    joinDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: '15px', margin: '10px' }}>
      <h3>{user ? 'Edit User' : 'Add New User'}</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <input
            type="text"
            placeholder="Name"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
        </div>
        <div>
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>
        <div>
          <select
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
          >
            <option value="Employee">Employee</option>
            <option value="Manager">Manager</option>
            <option value="Admin">Admin</option>
          </select>
        </div>
        <div>
          <select
            value={formData.department}
            onChange={(e) => setFormData({...formData, department: e.target.value})}
          >
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>
        <div>
          <input
            type="date"
            value={formData.joinDate}
            onChange={(e) => setFormData({...formData, joinDate: e.target.value})}
            required
          />
        </div>
        <div>
          <button type="submit">Save</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

// Main Parent Component
const PropsDataPassing = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Manager', department: 'IT', joinDate: '2023-01-15' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'Employee', department: 'HR', joinDate: '2023-03-20' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'Admin', department: 'IT', joinDate: '2022-11-10' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', role: 'Employee', department: 'Finance', joinDate: '2023-05-05' }
  ]);

  const [selectedDepartment, setSelectedDepartment] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState(null);

  // Get unique departments
  const departments = [...new Set(users.map(user => user.department))];

  // Filter and sort users
  const filteredUsers = users
    .filter(user => {
      const matchesDepartment = !selectedDepartment || user.department === selectedDepartment;
      const matchesSearch = !searchTerm || 
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesDepartment && matchesSearch;
    })
    .sort((a, b) => {
      if (a[sortBy] < b[sortBy]) return -1;
      if (a[sortBy] > b[sortBy]) return 1;
      return 0;
    });

  // Handler functions to pass as props
  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDelete = (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(user => user.id !== userId));
    }
  };

  const handleSave = (userData) => {
    if (editingUser) {
      // Update existing user
      setUsers(users.map(user => 
        user.id === editingUser.id ? { ...userData, id: editingUser.id } : user
      ));
    } else {
      // Add new user
      const newUser = { ...userData, id: Date.now() };
      setUsers([...users, newUser]);
    }
    setShowForm(false);
    setEditingUser(null);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  return (
    <div>
      <h1>Props for Data Passing Example</h1>
      
      {/* Button to show form */}
      <button onClick={() => setShowForm(true)}>Add New User</button>

      {/* User Statistics Component */}
      <UserStats 
        users={users} 
        selectedDepartment={selectedDepartment} 
      />

      {/* User Filters Component */}
      <UserFilters
        departments={departments}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={setSelectedDepartment}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* User Form Component */}
      {showForm && (
        <UserForm
          user={editingUser}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}

      {/* Users List */}
      <div>
        <h2>Users ({filteredUsers.length})</h2>
        {filteredUsers.map(user => (
          <UserCard
            key={user.id}
            user={user}
            onEdit={handleEdit}
            onDelete={handleDelete}
            isSelected={user.id === selectedUserId}
          />
        ))}
      </div>
    </div>
  );
};

export default PropsDataPassing;