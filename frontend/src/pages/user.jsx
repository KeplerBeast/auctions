import React, { useState, useEffect } from 'react';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newUser, setNewUser] = useState({
    name: '',
    role: '',
    email: '',
    password: '',
  });

  useEffect(() => {
    fetch('http://localhost:5000/users')
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Failed to fetch users');
        setLoading(false);
      });
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    const { name, role, email, password } = newUser;
    if (!name || !role || !email || !password) {
      setError('All fields are required');
      return;
    }

    fetch('http://localhost:5000/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((data) => {
        setUsers((prev) => [...prev, data]);
        setShowForm(false);
        setNewUser({ name: '', role: '', email: '', password: '' });
        setError('');
      })
      .catch(() => setError('Failed to add user'));
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-600">{error}</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Users</h1>
      <button
        onClick={() => setShowForm((prev) => !prev)}
        className="mb-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        {showForm ? 'Cancel' : 'Add User'}
      </button>

      {showForm && (
        <form onSubmit={handleAddUser} className="space-y-4 mb-6">
          {['name', 'role', 'email', 'password'].map((field) => (
            <div key={field}>
              <label className="block capitalize">{field}</label>
              <input
                type={field === 'password' ? 'password' : 'text'}
                name={field}
                value={newUser[field]}
                onChange={handleInputChange}
                className="w-full border p-2 rounded"
              />
            </div>
          ))}
          <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">
            Submit
          </button>
        </form>
      )}

      <ul className="space-y-4">
        {users.map((user) => (
          <li key={user._id} className="border-b pb-2">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
