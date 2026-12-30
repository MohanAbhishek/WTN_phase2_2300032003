import React, { useState } from 'react';
import { X, CreditCard, ShieldCheck, AlertTriangle, CheckCircle, Loader2 } from 'lucide-react';
import { ticketApi } from '../api/ticketApi';
import { useToast } from './ToastProvider';

export const CheckoutModal = ({ isOpen, onClose, booking, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('UPI');
  const [paymentDetails, setPaymentDetails] = useState('student@upi');
  const [simulateFailure, setSimulateFailure] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const { showToast } = useToast();

  if (!isOpen || !booking) return null;

  const handlePaymentMethodChange = (method) => {
    setPaymentMethod(method);
    if (method === 'UPI') setPaymentDetails('student@upi');
    else if (method === 'CARD') setPaymentDetails('**** 4242');
    else if (method === 'NET_BANKING') setPaymentDetails('HDFC NetBanking');
    else setPaymentDetails('Free Pass');
  };

  const handlePay = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const payload = {
        paymentMethod,
        paymentDetails,
        simulateFailure,
      };

      const res = await ticketApi.payBooking(booking.id, payload);
      if (res && res.success) {
        showToast('Payment successful! Tickets generated.', 'success');
        onSuccess(res.data);
      }
    } catch (err) {
      const msg = err.message || 'Payment failed';
      setErrorMsg(msg);
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-100 transform transition-all">
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
          <div className="flex items-center gap-2">
            <CreditCard className="w-5 h-5" />
            <h3 className="text-base font-bold">Secure Checkout</h3>
          </div>
          <button
            onClick={onClose}
            disabled={loading}
            className="text-white/80 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handlePay} className="p-6 space-y-5">
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Booking Ref: <strong className="font-mono text-slate-700">{booking.bookingReference}</strong></span>
              <span>Qty: <strong className="text-slate-700">{booking.quantity}</strong></span>
            </div>
            <h4 className="text-sm font-bold text-slate-800 line-clamp-1">{booking.eventTitle}</h4>
            <div className="flex items-baseline justify-between pt-2 border-t border-slate-200/60">
              <span className="text-xs text-slate-600 font-medium">Total Amount:</span>
              <span className="text-xl font-extrabold text-indigo-600">₹{booking.totalAmount}</span>
            </div>
          </div>

          {errorMsg && (
            <div className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-700 flex items-start gap-2.5">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block mb-0.5">Payment Declined / Failed</span>
                {errorMsg}
                <p className="mt-1 text-[11px] text-rose-500">Seats have been automatically released via Saga compensation.</p>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Select Payment Method</label>
            <div className="grid grid-cols-3 gap-2.5">
              {['UPI', 'CARD', 'NET_BANKING'].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => handlePaymentMethodChange(method)}
                  className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                    paymentMethod === method
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-700 shadow-sm'
                      : 'border-slate-200 text-slate-600 hover:border-slate-300 bg-white'
                  }`}
                >
                  {method.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
              {paymentMethod === 'UPI' ? 'UPI ID' : paymentMethod === 'CARD' ? 'Card Details' : 'Bank Name'}
            </label>
            <input
              type="text"
              value={paymentDetails}
              onChange={(e) => setPaymentDetails(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
              placeholder="Enter details..."
              required
            />
          </div>

          <div className="p-3 bg-amber-50/60 border border-amber-200/60 rounded-xl flex items-start gap-3">
            <input
              type="checkbox"
              id="simulateFailure"
              checked={simulateFailure}
              onChange={(e) => setSimulateFailure(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
            />
            <label htmlFor="simulateFailure" className="text-xs text-amber-800 font-medium cursor-pointer">
              <strong>Simulate Gateway Failure (Test Seat Rollback)</strong>
              <span className="block text-[11px] text-amber-700/80 font-normal">Check this to test payment decline & automatic seat inventory release (Saga pattern).</span>
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="flex-1 py-3 px-4 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" /> Pay ₹{booking.totalAmount}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
