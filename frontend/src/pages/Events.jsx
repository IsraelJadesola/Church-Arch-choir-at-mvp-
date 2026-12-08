import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import {
  CalendarDays,
  Clock,
  Plus,
  X,
  CheckCircle2,
  XCircle,
  Trash2,
  AlertCircle
} from 'lucide-react';

export default function Events() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [myRsvps, setMyRsvps] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [savingId, setSavingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    starts_at: '',
    type: 'Rehearsal',
    description: ''
  });

  useEffect(() => {
    Promise.all([api('/events'), api('/events/my-rsvps')])
      .then(([eventsData, rsvpsData]) => {
        setEvents(Array.isArray(eventsData) ? eventsData : []);

        const rsvpMap = {};
        if (Array.isArray(rsvpsData)) {
          rsvpsData.forEach((rsvp) => {
            rsvpMap[rsvp.event_id] = String(rsvp.status || '').toLowerCase();
          });
        }
        setMyRsvps(rsvpMap);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleAddEvent = async (e) => {
    e.preventDefault();
    try {
      const newEvent = await api('/events', { method: 'POST', body: formData });
      const updatedEvents = [...events, newEvent].sort(
        (a, b) => new Date(a.starts_at) - new Date(b.starts_at)
      );
      setEvents(updatedEvents);
      setShowForm(false);
      setFormData({ title: '', starts_at: '', type: 'Rehearsal', description: '' });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this event?')) return;
    try {
      await api(`/events/${id}`, { method: 'DELETE' });
      setEvents(events.filter((e) => e.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRsvp = async (eventId, status) => {
    setSavingId(eventId);
    try {
      await api(`/events/${eventId}/rsvp`, { method: 'POST', body: { status } });
      setMyRsvps((prev) => ({ ...prev, [eventId]: status }));
    } catch (err) {
      alert(err.message);
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 pb-24 space-y-6 animate-pulse">
        <div className="h-32 bg-slate-200 rounded-2xl" />
        <div className="space-y-4">
          <div className="h-28 bg-slate-200 rounded-2xl" />
          <div className="h-28 bg-slate-200 rounded-2xl" />
          <div className="h-28 bg-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl p-6 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm font-medium">Error loading schedule: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 pb-24 space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] p-6 sm:p-8 text-white shadow-xl border border-white/10">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-3">
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Master Schedule</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Rehearsals & Services
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              {events.length} {events.length === 1 ? 'event' : 'events'} on the choir calendar
            </p>
          </div>

          {user?.role === 'director' && (
            <button
              onClick={() => setShowForm(!showForm)}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer shrink-0 ${
                showForm
                  ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                  : 'bg-amber-400 hover:bg-amber-300 text-[#0B132B] shadow-sm'
              }`}
            >
              {showForm ? (
                <>
                  <X className="w-4 h-4" />
                  Cancel
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Schedule Event
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-200/80">
          <div className="mb-5 pb-4 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">Schedule New Event</h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Add a rehearsal, service, or concert to the choir calendar
            </p>
          </div>

          <form onSubmit={handleAddEvent} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Event Title *
              </label>
              <input
                required
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Sunday Service"
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Event Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
              >
                <option>Rehearsal</option>
                <option>Sunday Service</option>
                <option>Midweek Service</option>
                <option>Special Concert</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Date & Time *
              </label>
              <input
                required
                type="datetime-local"
                value={formData.starts_at}
                onChange={(e) => setFormData({ ...formData, starts_at: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Details / Notes
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="What are we preparing for? Dress code, call time, or special notes..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
                rows="2"
              />
            </div>

            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                className="w-full bg-[#0B132B] hover:bg-[#162447] text-amber-300 py-3 rounded-xl text-sm font-bold shadow-sm transition-colors cursor-pointer"
              >
                Add to Schedule
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {events.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <CalendarDays className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-base font-bold text-slate-700">No upcoming events scheduled</p>
            <p className="text-sm text-slate-400 mt-1">
              Rehearsals and services will appear here once added.
            </p>
          </div>
        ) : (
          events.map((event) => {
            const eventDate = new Date(event.starts_at);
            const monthShort = eventDate.toLocaleString([], { month: 'short' });
            const dayNum = eventDate.getDate();

            const status = myRsvps[event.id];
            const isGoing = status === 'going' || status === 'attending';
            const isNotGoing =
              status === 'not_going' || status === 'not_attending' || status === 'not attending';

            return (
              <div
                key={event.id}
                className="group bg-white p-5 rounded-2xl shadow-xs border border-slate-200/80 hover:shadow-md hover:border-amber-300/60 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0B132B] to-[#1C2E59] text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 leading-none">
                      {monthShort}
                    </span>
                    <span className="text-xl font-extrabold leading-tight mt-0.5">{dayNum}</span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${
                          event.type === 'Rehearsal'
                            ? 'bg-amber-100 text-amber-800 border-amber-200/70'
                            : 'bg-sky-50 text-sky-700 border-sky-200/70'
                        }`}
                      >
                        {event.type}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 capitalize truncate">
                        {event.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 font-medium flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {eventDate.toLocaleString([], {
                        weekday: 'long',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>

                    {event.description && (
                      <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                        {event.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                  {user?.role !== 'director' && (
                    <div className="flex items-center gap-2">
                      <button
                        disabled={savingId === event.id}
                        onClick={() => handleRsvp(event.id, 'attending')}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer ${
                          isGoing
                            ? 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-600/20'
                            : 'bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Going
                      </button>
                      <button
                        disabled={savingId === event.id}
                        onClick={() => handleRsvp(event.id, 'not_attending')}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer ${
                          isNotGoing
                            ? 'bg-rose-600 text-white shadow-sm ring-2 ring-rose-600/20'
                            : 'bg-slate-100 text-slate-600 hover:bg-rose-50 hover:text-rose-700'
                        }`}
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Not Going
                      </button>
                    </div>
                  )}

                  {user?.role === 'director' && (
                    <button
                      onClick={() => handleDelete(event.id)}
                      title="Delete Event"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}