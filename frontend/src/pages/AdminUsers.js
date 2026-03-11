import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import AdminSidebar from '../components/AdminSidebar';

const AdminUsers = () => {
  const { authHeader, user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('/api/users', authHeader())
      .then(r => { setUsers(r.data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const deleteUser = async (id) => {
    if (id === currentUser._id) { alert("Can't delete yourself!"); return; }
    if (!window.confirm('Delete this user?')) return;
    await axios.delete(`/api/users/${id}`, authHeader());
    setUsers(prev => prev.filter(u => u._id !== id));
  };

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content">
        <h1 style={{marginBottom:'1.5rem'}}>Users ({users.length})</h1>
        {loading ? <div className="loading">Loading...</div> : (
          <div className="admin-card">
            <table className="data-table">
              <thead>
                <tr><th>#</th><th>Username</th><th>Email</th><th>Role</th><th>Joined</th><th>Action</th></tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={u._id}>
                    <td>{i + 1}</td>
                    <td>
                      <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
                        <div style={{width:32,height:32,background:'#3f51b5',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',color:'white',fontSize:'0.9rem',fontWeight:600}}>
                          {u.username?.[0]?.toUpperCase()}
                        </div>
                        {u.username}
                      </div>
                    </td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`badge ${u.usertype === 'admin' ? '' : 'badge-pending'}`}
                        style={u.usertype === 'admin' ? {background:'#e8eaf6',color:'#3f51b5'} : {}}>
                        {u.usertype}
                      </span>
                    </td>
                    <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                    <td>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteUser(u._id)}
                        disabled={u._id === currentUser._id}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
