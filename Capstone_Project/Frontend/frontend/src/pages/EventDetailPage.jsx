import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { eventApi } from '../api/eventApi';
import { ticketApi } from '../api/ticketApi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastProvider';
import { CheckoutModal } from '../components/CheckoutModal';
import { StatusBadge } from '../components/StatusBadge';
import { Calendar, MapPin, Users, Building, ShieldCheck, ArrowLeft, Ticket, Loader2 } from 'lucide-react';

export const EventDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const [event, setEvent] = useState(null);
  const [organizerInfo, setOrganizerInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [checkoutBooking, setCheckoutBooking] = useState(null);

  useEffect(() => {
    fetchEventDetail();
  }, [id]);

  const fetchEventDetail = async () => {
    setLoading(true);
    try {
      const res = await eventApi.getEventById(id);
      if (res && res.data) {
        const ev = res.data;
        setEvent(ev);
        if (ev.organizerProfileId) {
          try {
            const orgRes = await eventApi.getPublicOrganizer(ev.organizerProfileId);
            if (orgRes && orgRes.data) {
              setOrganizerInfo(orgRes.data);
            }
          } catch (orgErr) {
            console.error('Failed to load organizer profile', orgErr);
          }
        }
      }
    } catch (err) {
      showToast('Failed to load event details', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: { pathname: `/events/${id}` } } });
      return;
    }

    setBookingLoading(true);
    try {
      const payload = {
        eventId: Number(id),
        quantity: Number(quantity),
      };

      const res = await ticketApi.bookEvent(payload);
      if (res && res.data) {
        const booking = res.data;
        if (booking.status === 'CONFIRMED') {
          showToast('Free booking confirmed successfully!', 'success');
          navigate('/my-tickets');
        } else {
          setCheckoutBooking(booking);
        }
      }
    } catch (err) {
      showToast(err.message || 'Failed to book event', 'error');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleCheckoutSuccess = (confirmedBooking) => {
    setCheckoutBooking(null);
    navigate('/my-tickets');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[70vh]">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Event Not Found</h2>
        <p className="text-slate-500 mb-6">The event you are looking for does not exist or has been removed.</p>
        <button
          onClick={() => navigate('/')}
          className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-indigo-700 transition-colors"
        >
          Explore Events
        </button>
      </div>
    );
  }

  const isFree = !event.ticketPrice || Number(event.ticketPrice) === 0;
  const isSoldOut = event.availableSeats === 0;
  const unitPrice = isFree ? 0 : Number(event.ticketPrice);
  const totalPrice = unitPrice * quantity;
  const maxQty = Math.min(10, event.availableSeats || 1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-indigo-600 transition-colors bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Events
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Event Main Details */}
        <div className="lg:col-span-2 space-y-6">
          <div className="relative h-80 sm:h-96 rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-slate-200">
            {event.bannerUrl ? (
              <img src={event.bannerUrl} alt={event.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white text-4xl font-extrabold">
                {event.title.charAt(0)}
              </div>
            )}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              {event.category && (
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/90 backdrop-blur-md text-indigo-700 shadow-md">
                  {event.category.name}
                </span>
              )}
            </div>
            <div className="absolute top-4 right-4">
              <StatusBadge status={event.status} />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 space-y-6">
            <div className="space-y-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{event.title}</h1>
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-600">
                <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                  <Calendar className="w-4 h-4 text-indigo-600" />
                  {event.startTime ? new Date(event.startTime).toLocaleString() : 'TBA'}
                </span>
                <span className="flex items-center gap-1.5 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                  <MapPin className="w-4 h-4 text-rose-600" />
                  {event.venueName}, {event.city}
                </span>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6 space-y-3">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">About This Event</h3>
              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{event.description}</p>
            </div>

            <div className="border-t border-slate-100 pt-6 space-y-3">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Venue & Address</h3>
              <p className="text-sm text-slate-600 font-medium">{event.venueName}</p>
              <p className="text-xs text-slate-500">{event.venueAddress}, {event.city}</p>
            </div>
          </div>
        </div>

        {/* Right: Booking Card */}
        <div className="space-y-6">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 sticky top-24 space-y-6">
            <div className="flex items-baseline justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Ticket Price</span>
                <div className="text-3xl font-extrabold text-slate-900 mt-1">
                  {isFree ? 'Free' : `₹${event.ticketPrice}`}
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Availability</span>
                <span className={`block text-xs font-bold mt-1 ${isSoldOut ? 'text-rose-600' : 'text-emerald-600'}`}>
                  {isSoldOut ? 'Sold Out' : `${event.availableSeats} / ${event.totalCapacity} seats`}
                </span>
              </div>
            </div>

            {!isSoldOut && (
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Select Quantity (Max 10)</label>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(Number(e.target.value))}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-bold bg-slate-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    {[...Array(maxQty)].map((_, i) => (
                      <option key={i + 1} value={i + 1}>
                        {i + 1} {i === 0 ? 'Ticket' : 'Tickets'}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Unit Price:</span>
                    <span>{isFree ? '₹0' : `₹${unitPrice}`}</span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>Quantity:</span>
                    <span>{quantity}</span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-slate-800 pt-2 border-t border-slate-200/60">
                    <span>Total Amount:</span>
                    <span className="text-indigo-600">₹{totalPrice}</span>
                  </div>
                </div>

                <button
                  onClick={handleBook}
                  disabled={bookingLoading}
                  className="w-full py-4 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-sm font-extrabold text-white shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {bookingLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" /> Reserving Seats...
                    </>
                  ) : (
                    <>
                      <Ticket className="w-5 h-5" /> {isFree ? 'Confirm Free Booking' : 'Proceed to Checkout'}
                    </>
                  )}
                </button>
              </div>
            )}

            {isSoldOut && (
              <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl text-center text-rose-700 text-xs font-bold">
                This event is currently sold out. Check back later for seat releases.
              </div>
            )}

            <div className="border-t border-slate-100 pt-4 space-y-2 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Instant QR code pass generation</span>
              </div>
              <div className="flex items-center gap-2">
                <Building className="w-4 h-4 text-indigo-600" />
                <span>Organized by {event.organizerName || 'Verified Organizer'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CheckoutModal
        isOpen={!!checkoutBooking}
        onClose={() => setCheckoutBooking(null)}
        booking={checkoutBooking}
        onSuccess={handleCheckoutSuccess}
      />
    </div>
  );
};
