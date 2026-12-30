import React, { useState, useEffect } from 'react';
import { organizerApi } from '../api/organizerApi';
import { eventApi } from '../api/eventApi';
import { authApi } from '../api/authApi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastProvider';
import {
  Shield,
  Building2,
  FolderTree,
  Users,
  CheckCircle2,
  XCircle,
  Plus,
  Edit,
  Trash2,
  Loader2,
  Lock,
  Unlock,
  Check,
  X
} from 'lucide-react';

export const AdminConsolePage = () => {
  const { user: currentUser } = useAuth();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('organizers'); // 'organizers', 'categories', 'users'

  // Organizers state
  const [organizers, setOrganizers] = useState([]);
  const [orgStatusFilter, setOrgStatusFilter] = useState('ALL');

  // Categories state
  const [categories, setCategories] = useState([]);
  const [categoryModal, setCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryForm, setCategoryForm] = useState({ name: '', description: '', active: true });

  // Users state
  const [users, setUsers] = useState([]);
  const [userRoleFilter, setUserRoleFilter] = useState('ALL');

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllData();
  }, [orgStatusFilter, userRoleFilter]);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [orgRes, catRes, userRes] = await Promise.all([
        organizerApi.listOrganizers(orgStatusFilter === 'ALL' ? undefined : orgStatusFilter),
        eventApi.getCategories(true),
        authApi.getAdminUsers(userRoleFilter === 'ALL' ? undefined : userRoleFilter)
      ]);

      setOrganizers(orgRes.data.data || []);
      setCategories(catRes.data.data || []);
      setUsers(userRes.data.data || []);
    } catch (err) {
      showToast('Failed to load admin console data', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Organizer verification action
  const handleVerifyOrg = async (id, verified) => {
    try {
      await organizerApi.verifyOrganizer(id, verified);
      showToast(`Organizer profile ${verified ? 'verified' : 'rejected'} successfully`, 'success');
      fetchAllData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update organizer verification', 'error');
    }
  };

  // Category CRUD
  const handleCategorySubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await eventApi.updateCategory(editingCategory.id, categoryForm);
        showToast('Category updated successfully', 'success');
      } else {
        await eventApi.createCategory(categoryForm);
        showToast('Category created successfully', 'success');
      }
      setCategoryModal(false);
      setEditingCategory(null);
      setCategoryForm({ name: '', description: '', active: true });
      fetchAllData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save category', 'error');
    }
  };

  const handleDeleteCategory = async (id) => {
    if (!window.confirm('Are you sure you want to delete or deactivate this category?')) return;
    try {
      await eventApi.deleteCategory(id);
      showToast('Category deleted successfully', 'success');
      fetchAllData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to delete category', 'error');
    }
  };

  // User Status Toggle
  const handleToggleUserStatus = async (id) => {
    try {
      await authApi.updateUserStatus(id);
      showToast('User status updated successfully', 'success');
      fetchAllData();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update user status', 'error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header Banner */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-inner">
            <Shield className="w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold text-slate-800">Admin Control Console</h1>
            <p className="text-sm text-slate-500">Manage organizer verifications, event categories, and platform users</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-8">
        <button
          onClick={() => setActiveTab('organizers')}
          className={`pb-4 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'organizers' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Building2 className="w-4 h-4" /> Organizer Verifications ({organizers.length})
        </button>
        <button
          onClick={() => setActiveTab('categories')}
          className={`pb-4 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'categories' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <FolderTree className="w-4 h-4" /> Category Management ({categories.length})
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`pb-4 text-sm font-bold border-b-2 transition-all flex items-center gap-2 ${
            activeTab === 'users' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-400 hover:text-slate-600'
          }`}
        >
          <Users className="w-4 h-4" /> User Management ({users.length})
        </button>
      </div>

      {loading ? (
        <div className="py-20 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
        </div>
      ) : (
        <>
          {/* TAB 1: Organizers */}
          {activeTab === 'organizers' && (
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 space-y-6">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <h3 className="text-lg font-extrabold text-slate-800">Organizer Profiles & Verification</h3>
                <select
                  value={orgStatusFilter}
                  onChange={(e) => setOrgStatusFilter(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-slate-50/50"
                >
                  <option value="ALL">All Status</option>
                  <option value="PENDING">PENDING</option>
                  <option value="VERIFIED">VERIFIED</option>
                  <option value="REJECTED">REJECTED</option>
                </select>
              </div>

              {organizers.length === 0 ? (
                <p className="text-sm text-slate-400 text-center py-8">No organizer profiles found.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                        <th className="p-4">Organization</th>
                        <th className="p-4">Contact</th>
                        <th className="p-4">City</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-sm">
                      {organizers.map((org) => (
                        <tr key={org.id} className="hover:bg-slate-50/50">
                          <td className="p-4">
                            <div className="font-bold text-slate-800">{org.organizationName}</div>
                            <div className="text-xs text-slate-500">{org.description || 'No description'}</div>
                          </td>
                          <td className="p-4 text-xs text-slate-600">
                            <div>{org.contactEmail}</div>
                            <div>{org.contactPhone || 'N/A'}</div>
                          </td>
                          <td className="p-4 text-slate-600 text-xs">{org.city || 'N/A'}</td>
                          <td className="p-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                org.verificationStatus === 'VERIFIED'
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : org.verificationStatus === 'REJECTED'
                                  ? 'bg-rose-100 text-rose-800'
                                  : 'bg-amber-100 text-amber-800'
                              }`}
                            >
                              {org.verificationStatus}
                            </span>
                          </td>
                          <td className="p-4 text-right space-x-2 whitespace-nowrap">
                            <button
                              onClick={() => handleVerifyOrg(org.id, true)}
                              disabled={org.verificationStatus === 'VERIFIED'}
                              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold disabled:opacity-50 shadow-sm"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleVerifyOrg(org.id, false)}
                              disabled={org.verificationStatus === 'REJECTED'}
                              className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold disabled:opacity-50 shadow-sm"
                            >
                              Reject
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Categories */}
          {activeTab === 'categories' && (
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 space-y-6">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <h3 className="text-lg font-extrabold text-slate-800">Event Categories Administration</h3>
                <button
                  onClick={() => {
                    setEditingCategory(null);
                    setCategoryForm({ name: '', description: '', active: true });
                    setCategoryModal(true);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-lg shadow-indigo-200 flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" /> Add Category
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((cat) => (
                  <div key={cat.id} className="bg-slate-50/50 rounded-2xl border border-slate-200 p-6 space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h4 className="font-extrabold text-slate-800 text-base">{cat.name}</h4>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                            cat.active ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {cat.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 mt-1">{cat.description || 'No description provided.'}</p>
                    </div>
                    <div className="flex justify-end gap-2 pt-4 border-t border-slate-200">
                      <button
                        onClick={() => {
                          setEditingCategory(cat);
                          setCategoryForm({ name: cat.name, description: cat.description || '', active: cat.active });
                          setCategoryModal(true);
                        }}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-white flex items-center gap-1"
                      >
                        <Edit className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(cat.id)}
                        className="px-3 py-1.5 rounded-xl border border-rose-200 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center gap-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: Users */}
          {activeTab === 'users' && (
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 space-y-6">
              <div className="flex justify-between items-center flex-wrap gap-4">
                <h3 className="text-lg font-extrabold text-slate-800">Platform User Management</h3>
                <select
                  value={userRoleFilter}
                  onChange={(e) => setUserRoleFilter(e.target.value)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold bg-slate-50/50"
                >
                  <option value="ALL">All Roles</option>
                  <option value="ROLE_STUDENT">ROLE_STUDENT</option>
                  <option value="ROLE_ORGANIZER">ROLE_ORGANIZER</option>
                  <option value="ROLE_ADMIN">ROLE_ADMIN</option>
                </select>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                      <th className="p-4">User Name</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Role</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {users.map((u) => {
                      const isSelf = u.id === currentUser?.id;
                      return (
                        <tr key={u.id} className="hover:bg-slate-50/50">
                          <td className="p-4 font-bold text-slate-800">{u.fullName || u.name}</td>
                          <td className="p-4 text-xs text-slate-600">{u.email}</td>
                          <td className="p-4">
                            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
                              {u.role}
                            </span>
                          </td>
                          <td className="p-4">
                            <span
                              className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                                u.active ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {u.active ? 'Active' : 'Deactivated'}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => handleToggleUserStatus(u.id)}
                              disabled={isSelf}
                              title={isSelf ? 'Cannot deactivate your own account' : 'Toggle status'}
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold shadow-sm ${
                                isSelf
                                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                  : u.active
                                  ? 'bg-rose-600 hover:bg-rose-700 text-white'
                                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                              }`}
                            >
                              {u.active ? 'Deactivate' : 'Activate'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}

      {/* Category Create/Edit Modal */}
      {categoryModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-xl font-extrabold text-slate-800">
              {editingCategory ? 'Edit Category' : 'Create New Category'}
            </h3>
            <form onSubmit={handleCategorySubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Category Name *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.name}
                  onChange={(e) => setCategoryForm({ ...categoryForm, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g. Artificial Intelligence"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  rows={3}
                  value={categoryForm.description}
                  onChange={(e) => setCategoryForm({ ...categoryForm, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Category description..."
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="catActive"
                  checked={categoryForm.active}
                  onChange={(e) => setCategoryForm({ ...categoryForm, active: e.target.checked })}
                  className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                />
                <label htmlFor="catActive" className="text-sm font-semibold text-slate-700">Active</label>
              </div>
              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setCategoryModal(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700"
                >
                  {editingCategory ? 'Update Category' : 'Create Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
