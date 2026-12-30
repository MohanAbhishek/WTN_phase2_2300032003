import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { organizerApi } from '../api/organizerApi';
import { eventApi } from '../api/eventApi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastProvider';
import { StatusBadge } from '../components/StatusBadge';
import {
  LayoutDashboard,
  Plus,
  Building2,
  Calendar,
  Users,
  DollarSign,
  QrCode,
  BarChart3,
  Edit,
  Trash2,
  AlertCircle,
  CheckCircle2,
  Clock,
  MapPin,
  X,
  Loader2,
  ShieldCheck,
  Check
} from 'lucide-react';

export const OrganizerDashboardPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [profileForm, setProfileForm] = useState({
    organizationName: '',
    description: '',
    contactEmail: user?.email || '',
    contactPhone: '',
    website: '',
    city: ''
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [events, setEvents] = useState([]);
  const [eventsLoading, setEventsLoading] = useState(true);
  const [deleteConfirmEvent, setDeleteConfirmEvent] = useState(null);

  const isAdmin = user?.role === 'ROLE_ADMIN';

  useEffect(() => {
    fetchProfileAndEvents();
  }, []);

  const fetchProfileAndEvents = async () => {
    setProfileLoading(true);
    try {
      const res = await organizerApi.getMyProfile();
      setProfile(res.data.data);
      setProfileForm({
        organizationName: res.data.data.organizationName || '',
        description: res.data.data.description || '',
        contactEmail: res.data.data.contactEmail || '',
        contactPhone: res.data.data.contactPhone || '',
        website: res.data.data.website || '',
        city: res.data.data.city || ''
      });
    } catch (err) {
      if (err.response?.status === 404 || err.response?.status === 500) {
        setProfile(null);
      } else {
        showToast(err.response?.data?.message || 'Failed to fetch organizer profile', 'error');
      }
    } finally {
      setProfileLoading(false);
    }

    setEventsLoading(true);
    try {
      const res = await eventApi.getMyEvents();
      setEvents(res.data.data || []);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to fetch your events', 'error');
    } finally {
      setEventsLoading(false);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    try {
      if (profile) {
        const res = await organizerApi.updateMyProfile(profileForm);
        setProfile(res.data.data);
        showToast('Organizer profile updated successfully!', 'success');
        setIsEditingProfile(false);
      } else {
        const res = await organizerApi.createProfile(profileForm);
        setProfile(res.data.data);
        showToast('Organizer profile created successfully!', 'success');
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save organizer profile', 'error');
    }
  };

  const handleStatusChange = async (eventId, newStatus) => {
    try {
      await eventApi.updateEventStatus(eventId, newStatus);
      showToast(`Event status updated to ${newStatus}`, 'success');
      fetchProfileAndEvents();
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to update event status', 'error');
    }
  };

  const handleDeleteEvent = async () => {
    if (!deleteConfirmEvent) return;
    try {
      await eventApi.deleteEvent(deleteConfirmEvent.id);
      showToast('Event deleted successfully', 'success');
      setDeleteConfirmEvent(null);
      fetchProfileAndEvents();
    } catch (err) {
      if (err.response?.status === 409) {
        showToast('Cannot delete event: tickets have already been booked!', 'error');
      } else {
        showToast(err.response?.data?.message || 'Failed to delete event', 'error');
      }
      setDeleteConfirmEvent(null);
    }
  };

  // KPIs
  const totalEvents = events.length;
  const publishedEvents = events.filter((ev) => ev.status === 'PUBLISHED').length;
  const totalCapacity = events.reduce((acc, ev) => acc + (ev.totalCapacity || 0), 0);
  const totalAvailable = events.reduce((acc, ev) => acc + (ev.availableSeats || 0), 0);
  const totalSold = totalCapacity - totalAvailable;

  if (profileLoading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Top Banner / Organizer Profile Card */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 shadow-inner shrink-0">
              <Building2 className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-2xl font-extrabold text-slate-800">
                  {profile ? profile.organizationName : 'Complete Your Organizer Profile'}
                </h1>
                {profile && (
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                      profile.verificationStatus === 'VERIFIED'
                        ? 'bg-emerald-100 text-emerald-800'
                        : profile.verificationStatus === 'REJECTED'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {profile.verificationStatus}
                  </span>
                )}
              </div>
              <p className="text-sm text-slate-500 mt-1">
                {profile ? profile.description || 'No description provided.' : 'Create your organizer profile to start publishing and managing events.'}
              </p>
              {profile && (
                <div className="flex items-center gap-4 mt-3 text-xs text-slate-500 flex-wrap">
                  <span>📧 {profile.contactEmail}</span>
                  <span>📞 {profile.contactPhone || 'N/A'}</span>
                  <span>📍 {profile.city || 'N/A'}</span>
                  {profile.website && (
                    <a href={profile.website} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
                      🌐 {profile.website}
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>

          {profile && (
            <button
              onClick={() => setIsEditingProfile(!isEditingProfile)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors self-start md:self-auto flex items-center gap-2"
            >
              <Edit className="w-4 h-4" /> {isEditingProfile ? 'Cancel Edit' : 'Edit Profile'}
            </button>
          )}
        </div>

        {/* Profile Form (if no profile or editing) */}
        {(!profile || isEditingProfile) && (
          <form onSubmit={handleProfileSubmit} className="mt-8 pt-6 border-t border-slate-100 space-y-4">
            <h3 className="text-lg font-bold text-slate-800">
              {profile ? 'Edit Organization Profile' : 'Organizer Profile Setup'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Organization Name *</label>
                <input
                  type="text"
                  required
                  value={profileForm.organizationName}
                  onChange={(e) => setProfileForm({ ...profileForm, organizationName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="e.g. Apex Tech Events"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Contact Email *</label>
                <input
                  type="email"
                  required
                  value={profileForm.contactEmail}
                  onChange={(e) => setProfileForm({ ...profileForm, contactEmail: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="contact@apexevents.com"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Contact Phone</label>
                <input
                  type="text"
                  value={profileForm.contactPhone}
                  onChange={(e) => setProfileForm({ ...profileForm, contactPhone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="+91 9876543210"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">City</label>
                <input
                  type="text"
                  value={profileForm.city}
                  onChange={(e) => setProfileForm({ ...profileForm, city: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Bengaluru"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Website</label>
                <input
                  type="url"
                  value={profileForm.website}
                  onChange={(e) => setProfileForm({ ...profileForm, website: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="https://apexevents.com"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">Description</label>
                <textarea
                  rows={3}
                  value={profileForm.description}
                  onChange={(e) => setProfileForm({ ...profileForm, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  placeholder="Tell attendees about your organization..."
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              {isEditingProfile && (
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="px-5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
              )}
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700"
              >
                {profile ? 'Save Changes' : 'Create Organizer Profile'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Events</p>
            <p className="text-3xl font-extrabold text-slate-800 mt-1">{totalEvents}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Calendar className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Published</p>
            <p className="text-3xl font-extrabold text-emerald-600 mt-1">{publishedEvents}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tickets Sold</p>
            <p className="text-3xl font-extrabold text-indigo-600 mt-1">{totalSold}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <Users className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Capacity</p>
            <p className="text-3xl font-extrabold text-slate-800 mt-1">{totalCapacity}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-600">
            <BarChart3 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Events Header & Create Button */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800">My Events Management</h2>
          <p className="text-sm text-slate-500">Create, publish, and monitor your organized events</p>
        </div>
        <div className="relative group">
          <button
            disabled={!profile && !isAdmin}
            onClick={() => navigate('/organizer/events/new')}
            className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" /> Create New Event
          </button>
          {!profile && !isAdmin && (
            <div className="absolute bottom-full mb-2 right-0 hidden group-hover:block w-64 p-2 bg-slate-800 text-white text-xs rounded-xl shadow-lg text-center z-10">
              Please complete your organizer profile first before creating events.
            </div>
          )}
        </div>
      </div>

      {/* Events Table / Cards */}
      {eventsLoading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
        </div>
      ) : events.length === 0 ? (
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-12 text-center space-y-3">
          <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800">No Events Yet</h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto">
            Get started by creating your first event and selling tickets to attendees.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-4 sm:px-6">Event Details</th>
                  <th className="p-4 sm:px-6">Category & City</th>
                  <th className="p-4 sm:px-6">Date & Time</th>
                  <th className="p-4 sm:px-6">Price & Capacity</th>
                  <th className="p-4 sm:px-6">Status</th>
                  <th className="p-4 sm:px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {events.map((ev) => {
                  const sold = ev.totalCapacity - ev.availableSeats;
                  const percentSold = Math.round((sold / ev.totalCapacity) * 100) || 0;
                  return (
                    <tr key={ev.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 sm:px-6">
                        <div className="font-bold text-slate-800">{ev.title}</div>
                        <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3 h-3 text-slate-400" /> {ev.venueName}, {ev.city}
                        </div>
                      </td>
                      <td className="p-4 sm:px-6">
                        <span className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 text-xs font-semibold">
                          {ev.categoryName || 'General'}
                        </span>
                        <div className="text-xs text-slate-500 mt-1">{ev.city}</div>
                      </td>
                      <td className="p-4 sm:px-6 text-slate-600 text-xs">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {new Date(ev.startTime).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}
                        </div>
                      </td>
                      <td className="p-4 sm:px-6">
                        <div className="font-bold text-slate-800">₹{ev.ticketPrice}</div>
                        <div className="w-28 bg-slate-100 rounded-full h-2 mt-1.5 overflow-hidden">
                          <div
                            className="bg-indigo-600 h-2 rounded-full transition-all"
                            style={{ width: `${Math.min(percentSold, 100)}%` }}
                          />
                        </div>
                        <div className="text-[10px] text-slate-400 mt-1">
                          {sold} / {ev.totalCapacity} sold ({percentSold}%)
                        </div>
                      </td>
                      <td className="p-4 sm:px-6">
                        <select
                          value={ev.status}
                          onChange={(e) => handleStatusChange(ev.id, e.target.value)}
                          className="text-xs font-bold px-2.5 py-1.5 rounded-xl border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          <option value="DRAFT">DRAFT</option>
                          <option value="PUBLISHED">PUBLISHED</option>
                          <option value="CANCELLED">CANCELLED</option>
                          <option value="COMPLETED">COMPLETED</option>
                        </select>
                      </td>
                      <td className="p-4 sm:px-6 text-right space-x-1 whitespace-nowrap">
                        <button
                          onClick={() => navigate(`/organizer/events/${ev.id}/edit`)}
                          title="Edit Event"
                          className="p-2 rounded-xl text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors inline-flex items-center"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => navigate(`/checkin?eventId=${ev.id}`)}
                          title="Open Check-In Scanner"
                          className="p-2 rounded-xl text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 transition-colors inline-flex items-center"
                        >
                          <QrCode className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => navigate(`/reports?eventId=${ev.id}`)}
                          title="View Reports"
                          className="p-2 rounded-xl text-slate-600 hover:bg-purple-50 hover:text-purple-600 transition-colors inline-flex items-center"
                        >
                          <BarChart3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setDeleteConfirmEvent(ev)}
                          title="Delete Event"
                          className="p-2 rounded-xl text-slate-600 hover:bg-rose-50 hover:text-rose-600 transition-colors inline-flex items-center"
                        >
                          <Trash2 className="w-4 h-4" />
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

      {/* Delete Confirmation Modal */}
      {deleteConfirmEvent && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-extrabold text-slate-800 text-center">Delete Event?</h3>
            <p className="text-sm text-slate-500 text-center">
              Are you sure you want to delete <strong className="text-slate-800">"{deleteConfirmEvent.title}"</strong>? This action cannot be undone. Note that events with booked tickets cannot be deleted.
            </p>
            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDeleteConfirmEvent(null)}
                className="flex-1 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteEvent}
                className="flex-1 py-3 rounded-xl bg-rose-600 text-white text-sm font-bold shadow-lg shadow-rose-200 hover:bg-rose-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
