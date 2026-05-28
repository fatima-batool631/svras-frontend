import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import Layout from '../components/Layout';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../utils/getErrorMessage';
import { SearchIcon, ChevronDownIcon, UsersIcon, EditIcon, TrashIcon } from '../components/Icons';

const ROLES = ['admin', 'analyst', 'developer'];

const roleClass = {
  admin: 'role-badge role-badge--admin',
  analyst: 'role-badge role-badge--analyst',
  developer: 'role-badge role-badge--developer',
};

const UserManagement = () => {
  const { user: currentUser } = useAuth();
  const toast = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');

  const fetchUsers = async () => {
    try {
      const { data } = await api.get('/api/users');
      setUsers(data);
      setError('');
    } catch (err) {
      const msg = getErrorMessage(err, 'Failed to load users');
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredUsers = useMemo(() => {
    const term = search.toLowerCase();
    return users.filter((user) => {
      const haystack = `${user.name} ${user.email} ${user.role}`.toLowerCase();
      return haystack.includes(term);
    });
  }, [users, search]);

  const updateRole = async (userId, role) => {
    try {
      const { data } = await api.put(`/api/users/${userId}/role`, { role });
      setUsers((prev) => prev.map((item) => (item._id === userId ? data : item)));
      toast.success('User role updated');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to update role'));
    }
  };

  const deleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;

    try {
      await api.delete(`/api/users/${userId}`);
      setUsers((prev) => prev.filter((item) => item._id !== userId));
      toast.success('User deleted');
    } catch (err) {
      toast.error(getErrorMessage(err, 'Failed to delete user'));
    }
  };

  const isCurrentUser = (userId) => userId === currentUser?.id || userId === currentUser?._id;

  if (loading) {
    return (
      <Layout title="User Management" breadcrumb="Administration / Users">
        <LoadingSpinner message="Loading users..." />
      </Layout>
    );
  }

  return (
    <Layout title="User Management" breadcrumb="Administration / Users">
      <div className="page-header">
        <div>
          <h1 className="page-title">User Management</h1>
          <p className="page-subtitle">Provision access and manage analyst accounts</p>
        </div>
        <button type="button" className="btn btn--primary">
          <UsersIcon className="btn__icon" /> Add User
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <section className="card table-card">
        <div className="table-toolbar table-toolbar--filters">
          <div className="table-search">
            <SearchIcon className="table-search__icon" />
            <input
              className="input input--search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search users"
            />
          </div>
          <button type="button" className="fake-select fake-select--compact">
            <span>All roles</span>
            <ChevronDownIcon className="fake-select__icon" />
          </button>
          <button type="button" className="fake-select fake-select--compact">
            <span>Active</span>
            <ChevronDownIcon className="fake-select__icon" />
          </button>
        </div>

        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Role</th>
                <th>Email</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="table-empty">
                    No users found
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user._id}>
                    <td>
                      <div className="user-cell">
                        <div className="user-cell__avatar">
                          {(user.name || 'SV').split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <div className="user-cell__name">{user.name}</div>
                          <div className="user-cell__email">{user.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <select
                        value={user.role}
                        onChange={(e) => updateRole(user._id, e.target.value)}
                        disabled={isCurrentUser(user._id)}
                        className="form-select form-select--compact"
                      >
                        {ROLES.map((role) => (
                          <option key={role} value={role}>
                            {role}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <span className={roleClass[user.role] || roleClass.developer}>{user.role}</span>
                    </td>
                    <td className="table__muted">{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      <div className="action-buttons">
                        <button type="button" className="icon-button" title="Edit user" disabled>
                          <EditIcon />
                        </button>
                        <button
                          type="button"
                          className="icon-button icon-button--danger"
                          title="Delete user"
                          onClick={() => deleteUser(user._id)}
                          disabled={isCurrentUser(user._id)}
                        >
                          <TrashIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </Layout>
  );
};

export default UserManagement;
