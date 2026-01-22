import React, { useEffect, useState } from 'react';
import AdminNavbar from '../components/adminNavbar'; // Assuming you have a Navbar component
import axios from 'axios';
import Header from '../components/header';

const AdminLayout = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    // Fetch users from the backend
    const fetchUsers = async () => {
      try {
        const res = await axios.get('http://localhost:8080/users');
        console.log(res.data); // Log to check the response structure
        setUsers(res.data.users); // Accessing the 'users' array from the response
      } catch (err) {
        console.error('Failed to fetch users:', err);
      }
    };

    fetchUsers();
  }, []);

  // Function to handle delete user action
  const deleteUser = async (email) => {
    try {
      // Send DELETE request to backend
      const res = await axios.delete('http://localhost:8080/delete', {
        data: { email },
      });

      // If successful, remove the deleted user from the state
      setUsers(users.filter(user => user.email !== email));

      alert('User deleted successfully');
    } catch (err) {
      console.error('Failed to delete user:', err);
      alert('Error deleting user');
    }
  };

  return (
    <div className="space-y-6 relative z-0">
      <div className="layout">
        <Header/>
        <AdminNavbar />
        <div className="p-4">
          <h1 className="text-2xl font-bold mb-4">Welcome, Admin!</h1>

          <h2 className="text-xl font-semibold mb-2">User List</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-300 rounded-xl shadow-md">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left px-4 py-2 border-b">Name</th>
                  <th className="text-left px-4 py-2 border-b">Email</th>
                  <th className="text-left px-4 py-2 border-b">Role</th>
                  <th className="text-left px-4 py-2 border-b">Actions</th>
                </tr>
              </thead>
              <tbody>
                {Array.isArray(users) && users.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50">
                    <td className="px-4 py-2 border-b">{user.name}</td>
                    <td className="px-4 py-2 border-b">{user.email}</td>
                    <td className="px-4 py-2 border-b capitalize">{user.role}</td>
                    <td className="px-4 py-2 border-b">
                      <button
                        onClick={() => deleteUser(user.email)}
                        className="text-red-500 hover:text-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
