import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import {
  CalendarDays,
  Clock,
  Music2,
  CheckCircle2,
  XCircle,
  ExternalLink,
  ArrowRight,
  Sparkles,
  FileAudio
} from 'lucide-react';

export default function MemberDashboard() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [songs, setSongs] = useState([]);
  const [rsvps, setRsvps] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventsData, songsData, rsvpData] = await Promise.all([
          api('/events').catch(() => []),
          api('/songs').catch(() => []),
          api('/events/my-rsvps').catch(() => [])
        ]);

        setEvents(Array.isArray(eventsData) ? eventsData : []);
        setSongs(Array.isArray(songsData) ? songsData : []);

        const rsvpMap = {};
        if (Array.isArray(rsvpData)) {
          rsvpData.forEach((r) => {
            rsvpMap[r.event_id] = String(r.status || '').toLowerCase();
          });
        }
        setRsvps(rsvpMap);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleRSVP = async (eventId, status) => {
    setSavingId(eventId);
    try {
      await api(`/events/${eventId}/rsvp`, { method: 'POST', body: { status } });
      setRsvps((prev) => ({ ...prev, [eventId]: status }));
    } catch (err) {
      alert('Failed to save RSVP: ' + err.message);
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-6 animate-pulse">
        <div className="h-44 bg-slate-200 rounded-2xl" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-72 bg-slate-200 rounded-2xl" />
          <div className="h-72 bg-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  const confirmedCount = Object.values(rsvps).filter(
    (s) => s === 'attending' || s === 'going'
  ).length;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-8">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] p-7 sm:p-9 text-white shadow-xl border border-white/10">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="absolute right-24 -bottom-16 w-44 h-44 rounded-full bg-sky-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Member Portal</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Welcome back, <span className="capitalize text-amber-300">{user?.name}</span>
            </h1>
            <p className="text-slate-300 mt-2 text-sm sm:text-base max-w-xl">
              Stay synced with upcoming rehearsals, confirm your attendance, and practice your parts.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[110px]">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Upcoming</p>
              <p className="text-2xl font-bold text-white mt-0.5">{events.length}</p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[110px]">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Confirmed</p>
              <p className="text-2xl font-bold text-amber-400 mt-0.5">{confirmedCount}</p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[110px]">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Tracks</p>
              <p className="text-2xl font-bold text-white mt-0.5">{songs.length}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#0B132B]/5 text-[#0B132B] flex items-center justify-center">
                <CalendarDays className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 leading-tight">Upcoming Schedule</h2>
                <p className="text-xs text-slate-500">Confirm your attendance below</p>
              </div>
            </div>
            <Link
              to="/events"
              className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1 transition-colors"
            >
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-4 flex-1">
            {events.length === 0 ? (
              <div className="h-44 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 flex flex-col items-center justify-center text-center p-6">
                <CalendarDays className="w-8 h-8 text-slate-300 mb-2" />
                <p className="text-sm font-medium text-slate-600">No upcoming events yet</p>
                <p className="text-xs text-slate-400 mt-0.5">New rehearsals and services will appear here.</p>
              </div>
            ) : (
              events.map((event) => {
                const currentStatus = rsvps[event.id];
                const isAttending = currentStatus === 'attending' || currentStatus === 'going';
                const isNotAttending =
                  currentStatus === 'not_attending' ||
                  currentStatus === 'not_going' ||
                  currentStatus === 'not attending';

                return (
                  <div
                    key={event.id}
                    className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:shadow-md hover:border-slate-300/80 transition-all duration-200"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200/70 mb-2">
                          {event.type}
                        </span>
                        <h3 className="font-bold text-slate-900 text-base capitalize">{event.title}</h3>
                        <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {new Date(event.starts_at).toLocaleString([], {
                            weekday: 'long',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3.5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        Your RSVP
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          disabled={savingId === event.id}
                          onClick={() => handleRSVP(event.id, 'attending')}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
                            isAttending
                              ? 'bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-600/20'
                              : 'bg-white text-slate-600 border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700'
                          }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Attending
                        </button>
                        <button
                          disabled={savingId === event.id}
                          onClick={() => handleRSVP(event.id, 'not_attending')}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer ${
                            isNotAttending
                              ? 'bg-rose-600 text-white shadow-sm ring-2 ring-rose-600/20'
                              : 'bg-white text-slate-600 border border-slate-200 hover:border-rose-300 hover:bg-rose-50 hover:text-rose-700'
                          }`}
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Not Attending
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-400/15 text-amber-600 flex items-center justify-center">
                <Music2 className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-slate-900 leading-tight">Latest Practice Materials</h2>
                <p className="text-xs text-slate-500">Recently added repertoire & tracks</p>
              </div>
            </div>
            <Link
              to="/songs"
              className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1 transition-colors"
            >
              Library <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3 flex-1">
            {songs.length === 0 ? (
              <div className="h-44 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 flex flex-col items-center justify-center text-center p-6">
                <FileAudio className="w-8 h-8 text-slate-300 mb-2" />
                <p className="text-sm font-medium text-slate-600">The library is empty</p>
                <p className="text-xs text-slate-400 mt-0.5">Practice tracks uploaded by your director will show up here.</p>
              </div>
            ) : (
              songs.slice(0, 5).map((song) => (
                <div
                  key={song.id}
                  className="group p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:shadow-md hover:border-amber-300/60 transition-all duration-200 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#0B132B] text-amber-400 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                      <Music2 className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-bold text-slate-900 text-sm truncate capitalize">{song.title}</h4>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-200/70 text-slate-700">
                          {song.category || 'General'}
                        </span>
                        <span className="text-xs text-slate-500">
                          Key: <strong className="text-slate-700">{song.key || 'N/A'}</strong>
                        </span>
                      </div>
                    </div>
                  </div>

                  {song.file_url ? (
                    <a
                      href={song.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#0B132B] text-amber-300 hover:bg-[#162447] transition-colors shrink-0"
                    >
                      Open
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-400 text-xs font-medium shrink-0">
                      No file
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}