import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import {
  ListMusic,
  CalendarDays,
  Music2,
  Mic2,
  Plus,
  Trash2,
  Clock
} from 'lucide-react';

export default function ServicePlanner() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [songs, setSongs] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState('');
  const [setlist, setSetlist] = useState([]);
  const [loadingSetlist, setLoadingSetlist] = useState(false);

  const [formData, setFormData] = useState({ song_id: '', lead_vocalist: '' });
  const canManage =
    user?.role === 'director' || user?.role === 'leader' || user?.role === 'executive';

  useEffect(() => {
    Promise.all([api('/events'), api('/songs')])
      .then(([eventsData, songsData]) => {
        setEvents(Array.isArray(eventsData) ? eventsData : []);
        setSongs(Array.isArray(songsData) ? songsData : []);
      })
      .catch(console.error);
  }, []);

  useEffect(() => {
    if (!selectedEventId) {
      setSetlist([]);
      return;
    }
    setLoadingSetlist(true);
    api(`/planner/${selectedEventId}`)
      .then((data) => setSetlist(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoadingSetlist(false));
  }, [selectedEventId]);

  const handleAddSong = async (e) => {
    e.preventDefault();
    if (!selectedEventId) return alert('Please select an event first');

    try {
      await api('/planner', {
        method: 'POST',
        body: { ...formData, event_id: selectedEventId }
      });
      const updatedSetlist = await api(`/planner/${selectedEventId}`);
      setSetlist(Array.isArray(updatedSetlist) ? updatedSetlist : []);
      setFormData({ song_id: '', lead_vocalist: '' });
    } catch (err) {
      alert(err.message);
    }
  };

  const handleRemove = async (id) => {
    if (!window.confirm('Remove this song from the setlist?')) return;
    try {
      await api(`/planner/${id}`, { method: 'DELETE' });
      setSetlist(setlist.filter((item) => item.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const selectedEvent = events.find((ev) => String(ev.id) === String(selectedEventId));

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] p-6 sm:p-8 text-white shadow-xl border border-white/10">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-3">
              <ListMusic className="w-3.5 h-3.5" />
              <span>Service Planner</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Order of Service & Setlists
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Build song lineups and assign lead vocalists for upcoming rehearsals and services
            </p>
          </div>

          {selectedEvent && (
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[120px]">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Songs in Set
              </p>
              <p className="text-2xl font-bold text-amber-400 mt-0.5">{setlist.length}</p>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200/80">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Select Event to Plan
            </label>
            <div className="relative">
              <CalendarDays className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedEventId}
                onChange={(e) => setSelectedEventId(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm font-medium text-slate-800 border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all cursor-pointer"
              >
                <option value="">-- Select an Event --</option>
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.title} — {new Date(ev.starts_at).toLocaleDateString()}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {selectedEvent && (
            <div className="md:w-72 p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200/70">
                {selectedEvent.type}
              </span>
              <p className="text-sm font-bold text-slate-900 capitalize mt-1 truncate">
                {selectedEvent.title}
              </p>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                <Clock className="w-3 h-3 text-slate-400" />
                {new Date(selectedEvent.starts_at).toLocaleString([], {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          )}
        </div>
      </div>

      {!selectedEventId ? (
        <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
          <ListMusic className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <p className="text-base font-bold text-slate-700">Choose an event to get started</p>
          <p className="text-sm text-slate-400 mt-1">
            Select an upcoming rehearsal or service above to view or build its setlist.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900">Current Setlist</h2>
              <span className="text-xs font-semibold text-slate-500">
                {setlist.length} {setlist.length === 1 ? 'track' : 'tracks'}
              </span>
            </div>

            {loadingSetlist ? (
              <div className="space-y-3 animate-pulse">
                <div className="h-20 bg-slate-200 rounded-2xl" />
                <div className="h-20 bg-slate-200 rounded-2xl" />
              </div>
            ) : setlist.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-10 text-center">
                <Music2 className="w-9 h-9 text-slate-300 mx-auto mb-2.5" />
                <p className="text-sm font-bold text-slate-700">No songs added yet</p>
                <p className="text-xs text-slate-400 mt-1">
                  {canManage
                    ? 'Use the form on the right to add songs from your repertoire.'
                    : 'The setlist for this event has not been published yet.'}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {setlist.map((item, index) => (
                  <div
                    key={item.id}
                    className="group bg-white p-4 sm:p-5 rounded-2xl shadow-xs border border-slate-200/80 hover:shadow-md hover:border-amber-300/60 transition-all duration-200 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0B132B] to-[#1C2E59] text-amber-400 font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm">
                        {index + 1}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-slate-900 text-base capitalize truncate">
                          {item.title}
                        </h3>
                        <div className="flex flex-wrap items-center gap-2 mt-1.5">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-semibold">
                            Key: {item.musical_key || 'N/A'}
                          </span>
                          {item.lead_vocalist && (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200/70 text-xs font-semibold">
                              <Mic2 className="w-3 h-3" />
                              {item.lead_vocalist}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {canManage && (
                      <button
                        onClick={() => handleRemove(item.id)}
                        title="Remove from setlist"
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {canManage && (
            <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200/80 h-fit lg:sticky lg:top-6">
              <div className="flex items-center gap-2.5 mb-5 pb-4 border-b border-slate-100">
                <div className="w-9 h-9 rounded-xl bg-amber-400/15 text-amber-600 flex items-center justify-center">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-base leading-tight">Add Song</h3>
                  <p className="text-xs text-slate-500">Pick from your music library</p>
                </div>
              </div>

              <form onSubmit={handleAddSong} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Select Song *
                  </label>
                  <select
                    required
                    value={formData.song_id}
                    onChange={(e) => setFormData({ ...formData, song_id: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all cursor-pointer"
                  >
                    <option value="">-- Choose from Library --</option>
                    {songs.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                    Lead Vocalist (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Sister Mary"
                    value={formData.lead_vocalist}
                    onChange={(e) => setFormData({ ...formData, lead_vocalist: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0B132B] hover:bg-[#162447] text-amber-300 py-3 rounded-xl text-sm font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add to Setlist
                </button>
              </form>
            </div>
          )}
        </div>
      )}
    </div>
  );
}