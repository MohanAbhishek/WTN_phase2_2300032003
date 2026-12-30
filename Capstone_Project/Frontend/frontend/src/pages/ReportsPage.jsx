import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { eventApi } from '../api/eventApi';
import { reportApi } from '../api/reportApi';
import { checkinApi } from '../api/checkinApi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastProvider';
import {
  BarChart3,
  TrendingUp,
  DollarSign,
  Users,
  Calendar,
  Download,
  Search,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Loader2,
  Filter
} from 'lucide-react';

export const ReportsPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [organizerReport, setOrganizerReport] = useState(null);
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(searchParams.get('eventId') || '');

  const [eventBookingReport, setEventBookingReport] = useState(null);
  const [eventAttendance, setEventAttendance] = useState(null);
  const [loading, setLoading] = useState(true);

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const isAdmin = user?.role === 'ROLE_ADMIN';

  useEffect(() => {
    fetchInitialData();
  }, []);

  useEffect(() => {
    if (selectedEventId) {
      fetchEventDeepDive(selectedEventId);
    }
  }, [selectedEventId]);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      const orgRepRes = await reportApi.getOrganizerReport();
      setOrganizerReport(orgRepRes.data.data);

      const evRes = isAdmin ? await eventApi.getEvents({ size: 100 }) : await eventApi.getMyEvents();
      const list = isAdmin ? evRes.data.data.content || [] : evRes.data.data || [];
      setEvents(list);

      if (!selectedEventId && list.length > 0) {
        setSelectedEventId(list[0].id);
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to load report data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const fetchEventDeepDive = async (eventId) => {
    try {
      const [bookingRes, attendanceRes] = await Promise.all([
        reportApi.getEventReport(eventId),
        checkinApi.getEventAttendance(eventId)
      ]);
      setEventBookingReport(bookingRes.data.data);
      setEventAttendance(attendanceRes.data.data);
    } catch (err) {
      showToast('Failed to load event deep-dive report', 'error');
    }
  };

  const handleExportCSV = () => {
    if (!eventBookingReport || !eventBookingReport.attendees) {
      showToast('No attendee data to export', 'error');
      return;
    }

    const headers = ['Booking Reference', 'Attendee Name', 'Email', 'Quantity', 'Total Amount', 'Booking Status'];
    const rows = eventBookingReport.attendees.map((a) => [
      a.bookingReference || '',
      `"${a.attendeeName || ''}"`,
      a.attendeeEmail || '',
      a.quantity || 1,
      a.totalAmount || 0,
      a.bookingStatus || ''
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `event-${selectedEventId}-attendance-report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('CSV report downloaded successfully', 'success');
  };

  const filteredAttendees = eventBookingReport?.attendees?.filter((att) => {
    const matchesSearch =
      att.attendeeName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      att.attendeeEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      att.bookingReference?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === 'ALL' ||
      (statusFilter === 'CONFIRMED' && att.bookingStatus === 'CONFIRMED');

    return matchesSearch && matchesStatus;
  }) || [];

  const overallAttendanceRate = organizerReport && organizerReport.totalTicketsSold > 0
    ? `${((organizerReport.totalCheckedIn / organizerReport.totalTicketsSold) * 100).toFixed(1)}%`
    : '0%';

  if (loading && !organizerReport) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Booking & Attendance Analytics</h1>
          <p className="text-sm text-slate-500">Comprehensive revenue reports and live check-in rosters</p>
        </div>
        {selectedEventId && (
          <button
            onClick={handleExportCSV}
            className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-lg shadow-indigo-200 transition-all flex items-center gap-2 self-start"
          >
            <Download className="w-4 h-4" /> Export CSV Report
          </button>
        )}
      </div>

      {/* Overview KPI Strip (Organizer Report) */}
      {organizerReport && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Revenue</p>
              <p className="text-3xl font-extrabold text-emerald-600 mt-1">₹{organizerReport.totalRevenue || 0}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Tickets Sold</p>
              <p className="text-3xl font-extrabold text-slate-800 mt-1">{organizerReport.totalTicketsSold || 0}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Users className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Checked In</p>
              <p className="text-3xl font-extrabold text-indigo-600 mt-1">{organizerReport.totalCheckedIn || 0}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Attendance Rate</p>
              <p className="text-3xl font-extrabold text-slate-800 mt-1">{overallAttendanceRate}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600">
              <TrendingUp className="w-6 h-6" />
            </div>
          </div>
        </div>
      )}

      {/* Event Selector */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6">
        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Select Event for Deep-Dive Report</label>
        <select
          value={selectedEventId}
          onChange={(e) => {
            setSelectedEventId(e.target.value);
            setSearchParams({ eventId: e.target.value });
          }}
          className="w-full md:w-96 px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
        >
          <option value="">-- Choose Event --</option>
          {events.map((ev) => (
            <option key={ev.id} value={ev.id}>
              {ev.title} ({ev.city})
            </option>
          ))}
        </select>
      </div>

      {/* Event Deep-Dive Stats */}
      {eventBookingReport && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-extrabold text-slate-800">Tickets Issued</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Issued Tickets</span>
                <span className="font-bold text-slate-800">
                  {eventBookingReport.totalTicketsIssued}
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-indigo-600 h-3 rounded-full"
                  style={{ width: `${Math.min(eventBookingReport.totalTicketsIssued, 100)}%` }}
                />
              </div>
            </div>
            <div className="pt-2 text-xs text-slate-500 flex justify-between">
              <span>Gross Revenue: <strong className="text-slate-800">₹{eventBookingReport.totalRevenue}</strong></span>
              <span>Confirmed: <strong className="text-slate-800">{eventBookingReport.confirmedBookings}</strong></span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-extrabold text-slate-800">Attendance Rate</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Checked In / Issued</span>
                <span className="font-bold text-slate-800">
                  {eventBookingReport.checkedInTickets} / {eventBookingReport.totalTicketsIssued}
                </span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
                <div
                  className="bg-emerald-600 h-3 rounded-full"
                  style={{ width: `${eventBookingReport.attendanceRatePercent || 0}%` }}
                />
              </div>
            </div>
            <div className="pt-2 text-xs text-slate-500">
              Attendance Rate: <strong className="text-emerald-700">{eventBookingReport.attendanceRatePercent || 0}%</strong>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 space-y-4">
            <h3 className="text-lg font-extrabold text-slate-800">Gate Security & Scans</h3>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100">
                <div className="text-xs font-bold text-amber-700 uppercase">Duplicates Blocked</div>
                <div className="text-2xl font-extrabold text-amber-800 mt-1">{eventAttendance?.duplicateAttemptsBlocked || 0}</div>
              </div>
              <div className="p-3 bg-rose-50 rounded-2xl border border-rose-100">
                <div className="text-xs font-bold text-rose-700 uppercase">Invalid Blocked</div>
                <div className="text-2xl font-extrabold text-rose-800 mt-1">{eventAttendance?.invalidAttemptsBlocked || 0}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Attendee Roster Table */}
      {eventBookingReport && (
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h3 className="text-lg font-extrabold text-slate-800">Confirmed Attendee Bookings</h3>
            <div className="flex items-center gap-3 flex-wrap">
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search attendee, email, ref..."
                  className="pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50 w-64"
                />
              </div>
            </div>
          </div>

          {filteredAttendees.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-8">No attendees found matching criteria.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                    <th className="p-4">Attendee Name</th>
                    <th className="p-4">Booking Reference</th>
                    <th className="p-4">Quantity</th>
                    <th className="p-4">Total Amount</th>
                    <th className="p-4">Booking Status</th>
                    <th className="p-4 text-right">Booked At</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {filteredAttendees.map((att, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50">
                      <td className="p-4">
                        <div className="font-bold text-slate-800">{att.attendeeName || 'Attendee'}</div>
                        <div className="text-xs text-slate-500">{att.attendeeEmail}</div>
                      </td>
                      <td className="p-4 font-mono text-xs text-slate-600">{att.bookingReference}</td>
                      <td className="p-4 font-bold text-indigo-600">{att.quantity}</td>
                      <td className="p-4 font-bold text-emerald-600">₹{att.totalAmount}</td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-indigo-100 text-indigo-800">
                          {att.bookingStatus}
                        </span>
                      </td>
                      <td className="p-4 text-right text-xs text-slate-500">
                        {att.bookedAt ? new Date(att.bookedAt).toLocaleString() : '—'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
