import React, { useState, useEffect } from 'react';
import { ticketApi } from '../api/ticketApi';
import { useToast } from '../components/ToastProvider';
import { CheckoutModal } from '../components/CheckoutModal';
import { StatusBadge } from '../components/StatusBadge';
import { Ticket, Download, Copy, Calendar, MapPin, AlertCircle, CheckCircle, RefreshCw, XCircle, CreditCard, Loader2 } from 'lucide-react';

export const MyTicketsPage = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('ALL');
  const [checkoutBooking, setCheckoutBooking] = useState(null);
  const { showToast } = useToast();

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const fetchMyBookings = async () => {
    setLoading(true);
    try {
      const res = await ticketApi.getMyBookings();
      if (res && res.data) {
        setBookings(res.data);
      }
    } catch (err) {
      showToast('Failed to load bookings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadQr = async (ticketCode) => {
    try {
      const blob = await ticketApi.getTicketQrBlob(ticketCode);
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${ticketCode}.png`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      showToast('QR Code downloaded successfully', 'success');
    } catch (err) {
      showToast('Failed to download QR code', 'error');
    }
  };

  const handleCopyPayload = (payload) => {
    navigator.clipboard.writeText(payload);
    showToast('QR payload copied to clipboard for check-in test!', 'success');
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking and request a refund?')) return;
    try {
      const res = await ticketApi.cancelBooking(bookingId);
      if (res && res.success) {
        showToast('Booking cancelled successfully', 'success');
        fetchMyBookings();
      }
    } catch (err) {
      showToast(err.message || 'Failed to cancel booking', 'error');
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (tab === 'ALL') return true;
    if (tab === 'CONFIRMED') return b.status === 'CONFIRMED';
    if (tab === 'PENDING') return b.status === 'PENDING_PAYMENT';
    if (tab === 'CANCELLED') return b.status === 'CANCELLED';
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">My Tickets & Bookings</h1>
          <p className="text-sm text-slate-500 mt-1">Manage your event passes, complete payments, or download QR codes</p>
        </div>
        <button
          onClick={fetchMyBookings}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 shadow-sm transition-colors self-start sm:self-auto"
        >
          <RefreshCw className="w-4 h-4 text-indigo-600" /> Refresh Passes
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-2">
        {[
          { key: 'ALL', label: 'All Bookings' },
          { key: 'CONFIRMED', label: 'Confirmed Passes' },
          { key: 'PENDING', label: 'Pending Payment' },
          { key: 'CANCELLED', label: 'Cancelled' },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              tab === t.key
                ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[40vh]">
          <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        </div>
      ) : filteredBookings.length === 0 ? (
        <div className="bg-white rounded-3xl p-16 text-center border border-slate-100 shadow-sm space-y-3">
          <Ticket className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-lg font-bold text-slate-700">No bookings found</h3>
          <p className="text-sm text-slate-500">You haven't made any bookings matching this filter yet.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredBookings.map((booking) => {
            const isConfirmed = booking.status === 'CONFIRMED';
            const isPending = booking.status === 'PENDING_PAYMENT';
            const isCancelled = booking.status === 'CANCELLED';

            return (
              <div
                key={booking.id}
                className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden transition-all duration-300 hover:shadow-md"
              >
                <div className="px-6 py-4 bg-slate-50/80 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-extrabold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-xl border border-indigo-100">
                      {booking.bookingReference}
                    </span>
                    <StatusBadge status={booking.status} />
                  </div>
                  <div className="text-xs font-medium text-slate-500">
                    Booked on: {new Date(booking.createdAt).toLocaleDateString()}
                  </div>
                </div>

                <div className="p-6 grid grid-cols-1 lg:grid-cols-3 gap-6 items-center">
                  <div className="lg:col-span-2 space-y-3">
                    <h3 className="text-lg font-bold text-slate-900">{booking.eventTitle}</h3>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-indigo-600" />
                        {booking.eventStartTime ? new Date(booking.eventStartTime).toLocaleString() : 'TBA'}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-4 h-4 text-rose-600" />
                        {booking.venueName || 'Venue TBA'}
                      </span>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center gap-4 text-xs font-medium text-slate-700">
                      <span>Quantity: <strong>{booking.quantity}</strong></span>
                      <span>Total: <strong className="text-indigo-600">₹{booking.totalAmount}</strong></span>
                      {booking.transactionId && (
                        <span>Txn ID: <strong className="font-mono text-slate-600">{booking.transactionId}</strong></span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-2.5 justify-center lg:border-l lg:border-slate-100 lg:pl-6">
                    {isPending && (
                      <button
                        onClick={() => setCheckoutBooking(booking)}
                        className="w-full py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-xs font-bold text-white shadow-md shadow-amber-200 transition-all flex items-center justify-center gap-2"
                      >
                        <CreditCard className="w-4 h-4" /> Complete Payment
                      </button>
                    )}

                    {isConfirmed && (
                      <div className="text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200 text-center">
                        ✓ {booking.tickets?.length || booking.quantity} Digital Passes Issued
                      </div>
                    )}

                    {!isCancelled && (
                      <button
                        onClick={() => handleCancelBooking(booking.id)}
                        className="w-full py-2.5 px-4 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-bold transition-colors flex items-center justify-center gap-1.5"
                      >
                        <XCircle className="w-4 h-4" /> Cancel & Refund
                      </button>
                    )}
                  </div>
                </div>

                {/* Tickets list if confirmed */}
                {isConfirmed && booking.tickets && booking.tickets.length > 0 && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/40 space-y-4">
                    <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider pt-2">Digital QR Entry Passes</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {booking.tickets.map((ticket) => (
                        <div key={ticket.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm flex items-center gap-4">
                          <div className="w-24 h-24 bg-slate-100 rounded-xl p-1 shrink-0 border border-slate-100 overflow-hidden flex items-center justify-center">
                            {ticket.qrCodeBase64 ? (
                              <img src={ticket.qrCodeBase64} alt={ticket.ticketCode} className="w-full h-full object-contain" />
                            ) : (
                              <Ticket className="w-8 h-8 text-slate-400" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0 space-y-1">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs font-bold text-indigo-600 truncate">{ticket.ticketCode}</span>
                              <StatusBadge status={ticket.status} />
                            </div>
                            <p className="text-xs font-semibold text-slate-800 truncate">{ticket.attendeeName}</p>
                            <p className="text-[11px] text-slate-500 truncate">{ticket.attendeeEmail}</p>

                            <div className="flex items-center gap-2 pt-2">
                              <button
                                onClick={() => handleDownloadQr(ticket.ticketCode)}
                                className="px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-bold flex items-center gap-1 transition-colors"
                              >
                                <Download className="w-3 h-3" /> PNG
                              </button>
                              <button
                                onClick={() => handleCopyPayload(ticket.qrPayload)}
                                className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold flex items-center gap-1 transition-colors"
                                title="Copy QR Payload for Check-in Testing"
                              >
                                <Copy className="w-3 h-3" /> Payload
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <CheckoutModal
        isOpen={!!checkoutBooking}
        onClose={() => setCheckoutBooking(null)}
        booking={checkoutBooking}
        onSuccess={() => {
          setCheckoutBooking(null);
          fetchMyBookings();
        }}
      />
    </div>
  );
};
