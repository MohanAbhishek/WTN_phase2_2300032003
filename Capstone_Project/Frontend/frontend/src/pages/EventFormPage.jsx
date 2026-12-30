import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { eventApi } from '../api/eventApi';
import { useToast } from '../components/ToastProvider';
import { Calendar, ArrowLeft, Loader2, Image as ImageIcon, MapPin, DollarSign, Users, Clock } from 'lucide-react';

export const EventFormPage = () => {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEditMode);
  const [categories, setCategories] = useState([]);
  const [soldCount, setSoldCount] = useState(0);

  const [formData, setFormData] = useState({
    title: '',
    categoryId: '',
    description: '',
    venueName: '',
    venueAddress: '',
    city: '',
    startTime: '',
    endTime: '',
    ticketPrice: '',
    totalCapacity: '',
    bannerUrl: '',
    status: 'PUBLISHED'
  });

  useEffect(() => {
    fetchCategoriesAndEvent();
  }, [id]);

  const fetchCategoriesAndEvent = async () => {
    try {
      const catRes = await eventApi.getCategories();
      setCategories(catRes.data.data || []);

      if (isEditMode) {
        const evRes = await eventApi.getEventById(id);
        const ev = evRes.data.data;
        const sold = ev.totalCapacity - ev.availableSeats;
        setSoldCount(sold);

        // Format LocalDateTime for datetime-local input (YYYY-MM-DDTHH:mm)
        const formatDateTime = (dtStr) => {
          if (!dtStr) return '';
          return dtStr.substring(0, 16);
        };

        setFormData({
          title: ev.title || '',
          categoryId: ev.categoryId || (ev.category?.id || ''),
          description: ev.description || '',
          venueName: ev.venueName || '',
          venueAddress: ev.venueAddress || '',
          city: ev.city || '',
          startTime: formatDateTime(ev.startTime),
          endTime: formatDateTime(ev.endTime),
          ticketPrice: ev.ticketPrice ?? '',
          totalCapacity: ev.totalCapacity ?? '',
          bannerUrl: ev.bannerUrl || '',
          status: ev.status || 'PUBLISHED'
        });
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to load event or categories', 'error');
    } finally {
      setFetching(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side guard: end time > start time
    if (new Date(formData.endTime) <= new Date(formData.startTime)) {
      showToast('End time must be after start time', 'error');
      return;
    }

    if (isEditMode && Number(formData.totalCapacity) < soldCount) {
      showToast(`Total capacity cannot be less than already sold tickets (${soldCount})`, 'error');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        ...formData,
        categoryId: Number(formData.categoryId),
        ticketPrice: Number(formData.ticketPrice),
        totalCapacity: Number(formData.totalCapacity),
        startTime: formData.startTime.length === 16 ? formData.startTime + ':00' : formData.startTime,
        endTime: formData.endTime.length === 16 ? formData.endTime + ':00' : formData.endTime
      };

      if (isEditMode) {
        await eventApi.updateEvent(id, payload);
        showToast('Event updated successfully!', 'success');
      } else {
        await eventApi.createEvent(payload);
        showToast('Event created successfully!', 'success');
      }
      navigate('/organizer');
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to save event', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/organizer')}
          className="p-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">
            {isEditMode ? 'Edit Event' : 'Create New Event'}
          </h1>
          <p className="text-sm text-slate-500">Fill in the event details and ticketing configuration</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl border border-slate-100 p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Event Title *</label>
            <input
              type="text"
              required
              maxLength={200}
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
              placeholder="e.g. Annual Tech Summit 2026"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Category *</label>
            <select
              required
              value={formData.categoryId}
              onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Status *</label>
            <select
              required
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
            >
              <option value="PUBLISHED">Published</option>
              <option value="DRAFT">Draft</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Description *</label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
              placeholder="Provide a detailed description of the event..."
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Venue Name *</label>
            <input
              type="text"
              required
              value={formData.venueName}
              onChange={(e) => setFormData({ ...formData, venueName: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
              placeholder="e.g. Karnataka Trade Promotion Organisation"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">City *</label>
            <input
              type="text"
              required
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
              placeholder="Bengaluru"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Venue Address *</label>
            <input
              type="text"
              required
              value={formData.venueAddress}
              onChange={(e) => setFormData({ ...formData, venueAddress: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
              placeholder="e.g. Whitefield Main Road, Bengaluru"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Start Time *</label>
            <input
              type="datetime-local"
              required
              value={formData.startTime}
              onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">End Time *</label>
            <input
              type="datetime-local"
              required
              value={formData.endTime}
              onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Ticket Price (₹) *</label>
            <input
              type="number"
              min="0"
              step="0.01"
              required
              value={formData.ticketPrice}
              onChange={(e) => setFormData({ ...formData, ticketPrice: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
              placeholder="0.00"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              Total Capacity * {isEditMode && `(Min allowed: ${soldCount} sold)`}
            </label>
            <input
              type="number"
              min={isEditMode ? soldCount : 1}
              required
              value={formData.totalCapacity}
              onChange={(e) => setFormData({ ...formData, totalCapacity: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
              placeholder="500"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Banner Image URL</label>
            <div className="flex gap-4 items-start">
              <input
                type="url"
                value={formData.bannerUrl}
                onChange={(e) => setFormData({ ...formData, bannerUrl: e.target.value })}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
                placeholder="https://images.unsplash.com/photo-..."
              />
              {formData.bannerUrl && (
                <img
                  src={formData.bannerUrl}
                  alt="Preview"
                  className="w-20 h-14 object-cover rounded-xl border border-slate-200 shrink-0"
                  onError={(e) => (e.target.src = 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=300')}
                />
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
          <button
            type="button"
            onClick={() => navigate('/organizer')}
            className="px-6 py-3 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 disabled:opacity-70"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            {isEditMode ? 'Save Event Updates' : 'Publish Event'}
          </button>
        </div>
      </form>
    </div>
  );
};
