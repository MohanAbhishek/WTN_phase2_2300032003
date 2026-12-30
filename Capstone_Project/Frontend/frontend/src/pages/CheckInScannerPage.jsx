import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { eventApi } from '../api/eventApi';
import { checkinApi } from '../api/checkinApi';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/ToastProvider';
import { Html5Qrcode } from 'html5-qrcode';
import {
  QrCode,
  Camera,
  Keyboard,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Users,
  ShieldAlert,
  Loader2,
  RefreshCw,
  Search,
  Check
} from 'lucide-react';

export const CheckInScannerPage = () => {
  const { user } = useAuth();
  const { showToast } = useToast();
  const [searchParams, setSearchParams] = useSearchParams();

  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(searchParams.get('eventId') || '');
  const [gate, setGate] = useState('Main Entrance');
  const [activeTab, setActiveTab] = useState('camera'); // 'camera' or 'manual'

  // Manual input / payload
  const [manualInput, setManualInput] = useState('');
  const [scanResult, setScanResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Attendance & Check-in history
  const [attendance, setAttendance] = useState(null);
  const [recentCheckIns, setRecentCheckIns] = useState([]);

  // Camera state
  const [isCameraRunning, setIsCameraRunning] = useState(false);
  const scannerRef = useRef(null);
  const lastScanTimeRef = useRef(0);

  const isAdmin = user?.role === 'ROLE_ADMIN';

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (selectedEventId) {
      fetchAttendanceAndHistory(selectedEventId);
    }
  }, [selectedEventId]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const fetchEvents = async () => {
    try {
      const res = isAdmin ? await eventApi.getEvents({ size: 100 }) : await eventApi.getMyEvents();
      const list = isAdmin ? res.data.data.content || [] : res.data.data || [];
      setEvents(list);
      if (!selectedEventId && list.length > 0) {
        setSelectedEventId(list[0].id);
      }
    } catch (err) {
      showToast('Failed to fetch events for check-in', 'error');
    }
  };

  const fetchAttendanceAndHistory = async (eventId) => {
    try {
      const attRes = await checkinApi.getEventAttendance(eventId);
      const attData = attRes.data.data;
      setAttendance(attData);
      setRecentCheckIns(attData?.recentCheckIns || []);
    } catch (err) {
      console.error('Failed to fetch attendance data:', err);
    }
  };

  const startCamera = async () => {
    if (!selectedEventId) {
      showToast('Please select an event first', 'error');
      return;
    }
    try {
      const html5QrCode = new Html5Qrcode('qr-reader');
      scannerRef.current = html5QrCode;

      await html5QrCode.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
          const now = Date.now();
          if (now - lastScanTimeRef.current > 2500) {
            lastScanTimeRef.current = now;
            handleScanPayload(decodedText);
          }
        },
        (errorMessage) => {}
      );
      setIsCameraRunning(true);
      showToast('Camera started successfully', 'success');
    } catch (err) {
      console.error('Failed to start camera:', err);
      showToast('Could not start camera. Please check permissions or use manual entry.', 'error');
      setIsCameraRunning(false);
    }
  };

  const stopCamera = async () => {
    if (scannerRef.current && isCameraRunning) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch (err) {
        console.error('Error stopping camera:', err);
      }
      scannerRef.current = null;
      setIsCameraRunning(false);
    }
  };

  const handleScanPayload = async (rawPayload) => {
    if (!selectedEventId) {
      showToast('Please select an event first', 'error');
      return;
    }

    let ticketCode = rawPayload.trim();
    try {
      const parsed = JSON.parse(rawPayload);
      if (parsed.ticketCode) {
        ticketCode = parsed.ticketCode;
      }
    } catch (e) {}

    setLoading(true);
    try {
      const res = await checkinApi.scanCheckIn({
        ticketCode,
        eventId: Number(selectedEventId),
        gateName: gate
      });
      setScanResult(res.data.data);
      showToast('Check-in successful!', 'success');
      fetchAttendanceAndHistory(selectedEventId);
    } catch (err) {
      const errData = err.response?.data;
      setScanResult({
        status: errData?.error || 'CHECK_IN_FAILED',
        message: errData?.message || 'Check-in failed',
        ticketCode,
        ...errData?.data
      });
      showToast(errData?.message || 'Check-in scan rejected', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOnly = async () => {
    let code = manualInput.trim();
    if (!code) {
      showToast('Please enter a ticket code', 'error');
      return;
    }
    try {
      const parsed = JSON.parse(code);
      if (parsed.ticketCode) code = parsed.ticketCode;
    } catch (e) {}

    setLoading(true);
    try {
      const res = await checkinApi.verifyTicket(code);
      setScanResult({
        status: 'VERIFIED_ONLY',
        ticketCode: code,
        ...res.data.data,
        message: 'Ticket is valid and verified successfully'
      });
      showToast('Ticket verified successfully', 'success');
    } catch (err) {
      const errData = err.response?.data;
      setScanResult({
        status: 'INVALID',
        ticketCode: code,
        message: errData?.message || 'Ticket verification failed'
      });
      showToast(errData?.message || 'Invalid ticket', 'error');
    } finally {
      setLoading(false);
    }
  };

  // Calculate attendance rate percentage
  const totalCheckedIn = attendance?.totalSuccessfulCheckIns || 0;
  const totalTickets = attendance?.recentCheckIns?.length ? attendance.recentCheckIns.length : totalCheckedIn;
  const attendanceRate = attendance && (attendance.totalSuccessfulCheckIns + attendance.duplicateAttemptsBlocked + attendance.invalidAttemptsBlocked) > 0
    ? `${Math.round((attendance.totalSuccessfulCheckIns / Math.max(1, (attendance.totalSuccessfulCheckIns + attendance.duplicateAttemptsBlocked))) * 100)}%`
    : '100%';

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header & Event/Gate Toolbar */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-800">Live QR Check-In Scanner</h1>
            <p className="text-sm text-slate-500">Scan attendee QR tickets or enter ticket codes manually at gate</p>
          </div>
          <button
            onClick={() => selectedEventId && fetchAttendanceAndHistory(selectedEventId)}
            className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 flex items-center gap-2 self-start"
          >
            <RefreshCw className="w-4 h-4" /> Refresh Status
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Select Event *</label>
            <select
              value={selectedEventId}
              onChange={(e) => {
                setSelectedEventId(e.target.value);
                setSearchParams({ eventId: e.target.value });
                stopCamera();
              }}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
            >
              <option value="">-- Choose Event --</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title} ({ev.city})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Gate / Entrance Name *</label>
            <input
              type="text"
              value={gate}
              onChange={(e) => setGate(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
              placeholder="e.g. Main Entrance, Gate A"
            />
          </div>
        </div>
      </div>

      {/* Attendance KPI Strip */}
      {attendance && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Checked In</p>
              <p className="text-3xl font-extrabold text-emerald-600 mt-1">{attendance.totalSuccessfulCheckIns || 0}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
              <CheckCircle2 className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Duplicates Blocked</p>
              <p className="text-3xl font-extrabold text-amber-600 mt-1">{attendance.duplicateAttemptsBlocked || 0}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
              <AlertTriangle className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Invalid Blocked</p>
              <p className="text-3xl font-extrabold text-rose-600 mt-1">{attendance.invalidAttemptsBlocked || 0}</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-600">
              <XCircle className="w-6 h-6" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl shadow-xl border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Gate Status</p>
              <p className="text-2xl font-extrabold text-indigo-600 mt-1">Active</p>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <Users className="w-6 h-6" />
            </div>
          </div>
        </div>
      )}

      {/* Scan Mode Tabs & Scanner Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 space-y-6">
          <div className="flex border-b border-slate-100">
            <button
              onClick={() => setActiveTab('camera')}
              className={`flex-1 pb-4 text-sm font-bold border-b-2 transition-all flex items-center justify-center gap-2 ${
                activeTab === 'camera'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <Camera className="w-4 h-4" /> Live Camera Scanner
            </button>
            <button
              onClick={() => {
                setActiveTab('manual');
                stopCamera();
              }}
              className={`flex-1 pb-4 text-sm font-bold border-b-2 transition-all flex items-center justify-center gap-2 ${
                activeTab === 'manual'
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-400 hover:text-slate-600'
              }`}
            >
              <Keyboard className="w-4 h-4" /> Manual / Paste Payload
            </button>
          </div>

          {activeTab === 'camera' ? (
            <div className="space-y-4 text-center">
              <div id="qr-reader" className="w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 min-h-[280px]" />
              <div className="flex justify-center gap-3">
                {!isCameraRunning ? (
                  <button
                    onClick={startCamera}
                    className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold shadow-lg shadow-indigo-200 flex items-center gap-2"
                  >
                    <Camera className="w-4 h-4" /> Start Camera Scan
                  </button>
                ) : (
                  <button
                    onClick={stopCamera}
                    className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-bold shadow-lg shadow-rose-200 flex items-center gap-2"
                  >
                    Stop Camera
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Ticket Code or Raw QR Payload JSON
                </label>
                <textarea
                  rows={3}
                  value={manualInput}
                  onChange={(e) => setManualInput(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-slate-50/50"
                  placeholder="Paste JSON or enter TKT-..."
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={handleVerifyOnly}
                  disabled={loading}
                  className="flex-1 py-3 px-4 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-bold text-slate-700 flex items-center justify-center gap-2"
                >
                  Verify Only
                </button>
                <button
                  type="button"
                  onClick={() => handleScanPayload(manualInput)}
                  disabled={loading}
                  className="flex-1 py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-sm font-bold text-white shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />} Check In Attendee
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Scan Result High-Visibility Banner */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-slate-800 mb-4">Scan Result</h3>
            {!scanResult ? (
              <div className="text-center py-12 text-slate-400 space-y-2">
                <QrCode className="w-12 h-12 mx-auto opacity-40" />
                <p className="text-sm">Scan a QR code or verify a ticket to view details here.</p>
              </div>
            ) : (
              <div
                className={`p-5 rounded-2xl border space-y-3 ${
                  scanResult.status === 'SUCCESS' || scanResult.status === 'VERIFIED_ONLY'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                    : 'bg-rose-50 border-rose-200 text-rose-900'
                }`}
              >
                <div className="flex items-center gap-2 font-extrabold text-base">
                  {scanResult.status === 'SUCCESS' || scanResult.status === 'VERIFIED_ONLY' ? (
                    <>
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      <span>{scanResult.status === 'SUCCESS' ? 'Check-In Successful!' : 'Ticket Valid & Verified'}</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-6 h-6 text-rose-600" />
                      <span>{scanResult.status}</span>
                    </>
                  )}
                </div>

                <p className="text-sm font-medium">{scanResult.message}</p>

                <div className="space-y-1 text-xs pt-2 border-t border-current/10">
                  {scanResult.attendeeName && (
                    <div>
                      <strong>Attendee:</strong> {scanResult.attendeeName} ({scanResult.attendeeEmail})
                    </div>
                  )}
                  <div>
                    <strong>Ticket Code:</strong> <span className="font-mono">{scanResult.ticketCode}</span>
                  </div>
                  {scanResult.bookingReference && (
                    <div>
                      <strong>Booking Ref:</strong> <span className="font-mono">{scanResult.bookingReference}</span>
                    </div>
                  )}
                  {scanResult.gateName && (
                    <div>
                      <strong>Gate:</strong> {scanResult.gateName}
                    </div>
                  )}
                  {scanResult.checkedInAt && (
                    <div>
                      <strong>Checked In At:</strong> {new Date(scanResult.checkedInAt).toLocaleString()}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Recent Check-In Feed */}
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 p-6 md:p-8 space-y-4">
        <h3 className="text-lg font-extrabold text-slate-800">Recent Check-In Audit Log</h3>
        {recentCheckIns.length === 0 ? (
          <p className="text-sm text-slate-400 py-6 text-center">No check-ins recorded for this event yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <th className="p-3">Attendee</th>
                  <th className="p-3">Ticket Code</th>
                  <th className="p-3">Gate</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Timestamp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {recentCheckIns.map((ci) => (
                  <tr key={ci.id} className="hover:bg-slate-50/50">
                    <td className="p-3">
                      <div className="font-bold text-slate-800">{ci.attendeeName || 'Attendee'}</div>
                      <div className="text-xs text-slate-500">{ci.attendeeEmail}</div>
                    </td>
                    <td className="p-3 font-mono text-xs text-slate-600">{ci.ticketCode}</td>
                    <td className="p-3 text-slate-600 text-xs">{ci.gateName || 'Main'}</td>
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                          ci.status === 'SUCCESS'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {ci.status}
                      </span>
                    </td>
                    <td className="p-3 text-right text-xs text-slate-500">
                      {ci.checkedInAt ? new Date(ci.checkedInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
