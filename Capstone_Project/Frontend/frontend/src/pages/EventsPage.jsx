import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { eventApi } from '../api/eventApi';
import { Search, MapPin, Calendar, Users, Filter, ArrowUpDown, Tag, Sparkles } from 'lucide-react';
import { StatusBadge } from '../components/StatusBadge';

export const EventsPage = () => {
  const [events, setEvents] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Pagination
  const [search, setSearch] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [city, setCity] = useState('');
  const [status, setStatus] = useState('PUBLISHED');
  const [sortBy, setSortBy] = useState('startTime');
  const [direction, setDirection] = useState('asc');
  const [page, setPage] = useState(0);
  const [size] = useState(9);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchEvents();
  }, [search, categoryId, city, status, sortBy, direction, page]);

  const fetchCategories = async () => {
    try {
      const res = await eventApi.getCategories();
      if (res && res.data) {
        setCategories(res.data);
      }
    } catch (err) {
      console.error('Failed to load categories', err);
    }
  };

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const params = {
        page,
        size,
        sortBy,
        direction,
      };
      if (search) params.search = search;
      if (categoryId) params.categoryId = categoryId;
      if (city) params.city = city;
      if (status) params.status = status;

      const res = await eventApi.getEvents(params);
      if (res && res.data) {
        setEvents(res.data.content || []);
        setTotalPages(res.data.totalPages || 0);
        setTotalElements(res.data.totalElements || 0);
      }
    } catch (err) {
      console.error('Failed to load events', err);
    } finally {
      setLoading(false);
    }
  };

  const handleClearFilters = () => {
    setSearch('');
    setCategoryId('');
    setCity('');
    setStatus('PUBLISHED');
    setSortBy('startTime');
    setDirection('asc');
    setPage(0);
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-indigo-900 via-indigo-800 to-violet-900 text-white py-16 px-4 sm:px-6 lg:px-8 overflow-hidden rounded-3xl shadow-xl mx-4 sm:mx-6 lg:mx-8 mt-6">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto text-center space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md text-xs font-semibold text-indigo-200">
            <Sparkles className="w-3.5 h-3.5 text-indigo-300" /> Discover Extraordinary Experiences
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Find & Book Live Events, Concerts & Workshops
          </h1>
          <p className="text-sm sm:text-base text-indigo-200 max-w-2xl mx-auto">
            Secure your seats instantly, get digital QR entry passes, and experience seamless check-ins.
          </p>

          {/* Search Bar in Hero */}
          <div className="pt-4 max-w-2xl mx-auto">
            <div className="flex items-center bg-white rounded-2xl p-2 shadow-2xl border border-white/20">
              <div className="flex items-center flex-1 px-3 gap-2">
                <Search className="w-5 h-5 text-slate-400 shrink-0" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setPage(0); }}
                  placeholder="Search events, artists, venues..."
                  className="w-full bg-transparent text-slate-800 text-sm focus:outline-none placeholder-slate-400"
                />
              </div>
              <button
                onClick={fetchEvents}
                className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-sm font-bold shadow-md transition-colors"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Content Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Filter Controls Bar */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3 flex-1">
            {/* Category Dropdown/Chips */}
            <select
              value={categoryId}
              onChange={(e) => { setCategoryId(e.target.value); setPage(0); }}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>

            {/* City input */}
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <MapPin className="w-4 h-4" />
              </span>
              <input
                type="text"
                value={city}
                onChange={(e) => { setCity(e.target.value); setPage(0); }}
                placeholder="City (e.g. Mumbai)"
                className="pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-slate-400" />
              <select
                value={`${sortBy}-${direction}`}
                onChange={(e) => {
                  const [s, d] = e.target.value.split('-');
                  setSortBy(s);
                  setDirection(d);
                  setPage(0);
                }}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50 text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="startTime-asc">Soonest First</option>
                <option value="ticketPrice-asc">Price: Low to High</option>
                <option value="ticketPrice-desc">Price: High to Low</option>
                <option value="title-asc">Title: A to Z</option>
              </select>
            </div>

            <button
              onClick={handleClearFilters}
              className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-indigo-600 bg-slate-100 hover:bg-indigo-50 rounded-xl transition-colors"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">
            Available Events <span className="text-xs font-normal text-slate-500 ml-1">({totalElements} found)</span>
          </h2>
        </div>

        {/* Event Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div key={n} className="bg-white rounded-3xl h-96 animate-pulse border border-slate-100 shadow-sm" />
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center border border-slate-100 shadow-sm space-y-3">
            <Calendar className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-lg font-bold text-slate-700">No events found</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Try adjusting your search query, category, or city filter to discover upcoming events.
            </p>
            <button
              onClick={handleClearFilters}
              className="mt-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-sm font-bold shadow-md hover:bg-indigo-700 transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => {
              const isFree = !event.ticketPrice || Number(event.ticketPrice) === 0;
              const isSoldOut = event.availableSeats === 0;

              return (
                <div
                  key={event.id}
                  className="bg-white rounded-3xl shadow-sm hover:shadow-xl border border-slate-100 overflow-hidden transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-48 bg-slate-200 overflow-hidden">
                    {event.bannerUrl ? (
                      <img
                        src={event.bannerUrl}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-tr from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-xl">
                        {event.title.charAt(0)}
                      </div>
                    )}
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      {event.category && (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/90 backdrop-blur-md text-indigo-700 shadow-sm">
                          {event.category.name}
                        </span>
                      )}
                    </div>
                    <div className="absolute top-3 right-3">
                      <StatusBadge status={event.status} />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs font-medium text-indigo-600">
                        <Calendar className="w-4 h-4" />
                        <span>{event.startTime ? new Date(event.startTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'TBA'}</span>
                      </div>
                      <h3 className="text-base font-bold text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                        {event.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="line-clamp-1">{event.venueName}, {event.city}</span>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                      <div>
                        <span className="block text-[10px] uppercase font-bold text-slate-400">Price</span>
                        <span className="text-base font-extrabold text-slate-800">
                          {isFree ? 'Free' : `₹${event.ticketPrice}`}
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[10px] uppercase font-bold text-slate-400">Seats</span>
                        <span className={`text-xs font-bold ${isSoldOut ? 'text-rose-600' : 'text-emerald-600'}`}>
                          {isSoldOut ? 'Sold Out' : `${event.availableSeats} left`}
                        </span>
                      </div>
                    </div>

                    <Link
                      to={`/events/${event.id}`}
                      className={`w-full py-3 rounded-xl text-xs font-bold text-center transition-all ${
                        isSoldOut
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-md shadow-indigo-200'
                      }`}
                    >
                      {isSoldOut ? 'Sold Out' : 'View & Book'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 pt-6">
            <button
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            <span className="text-xs font-bold text-slate-600 px-3">
              Page {page + 1} of {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
              disabled={page >= totalPages - 1}
              className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
