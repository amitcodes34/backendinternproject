import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { LogOut, Plus, Edit2, Trash2, ShieldAlert } from 'lucide-react';

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Modal State
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', status: 'pending' });
  const [editId, setEditId] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data.data);
    } catch (err) {
      if (err.response?.status === 401) handleLogout();
      setError(err.response?.data?.error || 'Failed to fetch tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await api.put(`/tasks/${editId}`, formData);
      } else {
        await api.post('/tasks', formData);
      }
      setShowModal(false);
      setFormData({ title: '', description: '', status: 'pending' });
      setEditId(null);
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.error || 'Operation failed');
    }
  };

  const handleEdit = (task) => {
    setFormData({ title: task.title, description: task.description, status: task.status });
    setEditId(task._id);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await api.delete(`/tasks/${id}`);
        fetchTasks();
      } catch (err) {
        setError(err.response?.data?.error || 'Delete failed');
      }
    }
  };

  if (loading) return <div className="container"><p>Loading dashboard...</p></div>;

  return (
    <div className="container">
      <div className="dashboard-header">
        <div>
          <h1>Task Dashboard</h1>
          <p className="text-muted">Welcome, {user?.name}</p>
          {user?.role === 'admin' && (
            <span className="task-status-badge pending mt-2" style={{display: 'inline-flex', alignItems: 'center', gap: '4px'}}>
              <ShieldAlert size={14} /> Administrator Access (Viewing all tasks)
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-primary" onClick={() => { setEditId(null); setFormData({ title: '', description: '', status: 'pending' }); setShowModal(true); }}>
            <Plus size={18} /> New Task
          </button>
          <button className="btn btn-danger" onClick={handleLogout}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {error && <div className="alert alert-error"><ShieldAlert size={18} /> {error}</div>}

      <div className="task-grid">
        {tasks.map((task) => (
          <div key={task._id} className={`task-card ${task.status}`}>
            <h3>{task.title}</h3>
            <p className="text-muted mt-2">{task.description}</p>
            
            <div className="task-meta">
              <span className={`task-status-badge ${task.status}`}>{task.status}</span>
              {user?.role === 'admin' && task.createdBy && (
                  <span style={{fontSize: '12px', color: '#94a3b8'}}>By: {task.createdBy.name || 'User'}</span>
              )}
            </div>

            <div className="task-actions">
              <button className="btn btn-outline-success" onClick={() => handleEdit(task)}>
                <Edit2 size={16} /> Edit
              </button>
              { /* Only show delete if user is admin */
                user?.role === 'admin' && (
                <button className="btn btn-outline-danger" onClick={() => handleDelete(task._id)}>
                  <Trash2 size={16} /> Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {tasks.length === 0 && !error && (
        <div className="glass-panel text-center mt-4">
          <h3 className="text-muted">No tasks found. Create one to get started!</h3>
        </div>
      )}

      {/* Modal for Create/Edit */}
      {showModal && (
        <div className="modal-overlay">
          <div className="task-form-modal">
            <h2>{editId ? 'Edit Task' : 'Create New Task'}</h2>
            <form onSubmit={handleSubmit} className="mt-4">
              <div className="form-group">
                <label>Task Title</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea 
                  className="form-control"
                  rows="3"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  required
                ></textarea>
              </div>
              <div className="form-group">
                <label>Status</label>
                <select 
                  className="form-control"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value})}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                <button type="submit" className="btn btn-primary btn-block">Save Task</button>
                <button type="button" className="btn btn-danger btn-block" onClick={() => setShowModal(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
