import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { connectSocket, disconnectSocket, getSocket } from '../utils/socket';
import './Tasks.css';

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState('');
  const { isOnline, user } = useAuth();

  useEffect(() => {
    loadTasks();
    
    // Connect to Socket.io for real-time updates
    const token = localStorage.getItem('token');
    if (token && user) {
      const socket = connectSocket(token, user.id);
      
      // Listen for real-time task updates
      socket.on('task-created', (task) => {
        console.log('Real-time: Task created', task);
        setTasks(prevTasks => {
          // Check if task already exists (avoid duplicates)
          if (prevTasks.find(t => t._id === task._id)) {
            return prevTasks;
          }
          const updated = [task, ...prevTasks];
          localStorage.setItem('cachedTasks', JSON.stringify(updated));
          return updated;
        });
      });
      
      // Listen for task updates (both direct and global events)
      const handleTaskUpdate = (data) => {
        console.log('Real-time: Task updated', data);
        // Handle both direct task object and wrapped data
        const task = data.task || data;
        if (task && task._id) {
          setTasks(prevTasks => {
            const updated = prevTasks.map(t => t._id === task._id ? task : t);
            localStorage.setItem('cachedTasks', JSON.stringify(updated));
            return updated;
          });
        }
      };
      
      socket.on('task-updated', handleTaskUpdate);
      
      // Also listen for global task-updated event (for cross-device sync)
      socket.on('task-updated', (data) => {
        if (data.userId && data.userId === user.id && data.task) {
          setTasks(prevTasks => {
            const updated = prevTasks.map(t => t._id === data.task._id ? data.task : t);
            localStorage.setItem('cachedTasks', JSON.stringify(updated));
            return updated;
          });
        }
      });
      
      socket.on('task-deleted', (data) => {
        console.log('Real-time: Task deleted', data);
        const taskId = data._id || (data.task && data.task._id);
        if (taskId) {
          setTasks(prevTasks => {
            const updated = prevTasks.filter(t => t._id !== taskId);
            localStorage.setItem('cachedTasks', JSON.stringify(updated));
            return updated;
          });
        }
      });
      
      // Cleanup on unmount
      return () => {
        socket.off('task-created');
        socket.off('task-updated');
        socket.off('task-deleted');
      };
    }
  }, [user]);

  const loadTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/tasks');
      setTasks(response.data);
      setError('');
    } catch (error) {
      console.error('Error loading tasks:', error);
      if (error.response) {
        setError('Failed to load tasks');
      } else if (!isOnline) {
        // Try to load from cache when offline
        const cachedTasks = localStorage.getItem('cachedTasks');
        if (cachedTasks) {
          setTasks(JSON.parse(cachedTasks));
          setError('You are offline. Showing cached tasks.');
        } else {
          setError('No internet connection and no cached data available');
        }
      } else {
        setError('Failed to load tasks');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (taskData) => {
    try {
      const response = await axios.post('/api/tasks', taskData);
      setTasks([response.data, ...tasks]);
      // Update cache
      localStorage.setItem('cachedTasks', JSON.stringify([response.data, ...tasks]));
      setShowForm(false);
      setError('');
    } catch (error) {
      console.error('Error creating task:', error);
      setError('Failed to create task');
    }
  };

  const handleUpdate = async (id, taskData) => {
    try {
      const response = await axios.put(`/api/tasks/${id}`, taskData);
      setTasks(tasks.map(task => task._id === id ? response.data : task));
      // Update cache
      localStorage.setItem('cachedTasks', JSON.stringify(tasks.map(task => task._id === id ? response.data : task)));
      setEditingTask(null);
      setShowForm(false);
      setError('');
    } catch (error) {
      console.error('Error updating task:', error);
      setError('Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return;
    }

    try {
      await axios.delete(`/api/tasks/${id}`);
      setTasks(tasks.filter(task => task._id !== id));
      // Update cache
      localStorage.setItem('cachedTasks', JSON.stringify(tasks.filter(task => task._id !== id)));
      setError('');
    } catch (error) {
      console.error('Error deleting task:', error);
      setError('Failed to delete task');
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  return (
    <div className="tasks-page">
      <div className="tasks-header">
        <h1>My Sports Tasks</h1>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn-primary"
        >
          {showForm ? 'Cancel' : '+ New Task'}
        </button>
      </div>

      {!isOnline && (
        <div className="offline-banner">
          ⚠️ You are offline. Some features may be limited.
        </div>
      )}

      {error && <div className="error-message">{error}</div>}

      {showForm && (
        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? (data) => handleUpdate(editingTask._id, data) : handleCreate}
          onCancel={handleCancel}
        />
      )}

      {loading ? (
        <div className="loading">Loading tasks...</div>
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onUpdate={handleUpdate}
        />
      )}
    </div>
  );
};

export default Tasks;

