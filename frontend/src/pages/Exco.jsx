import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  CalendarDays,
  Clock,
  Users,
  Megaphone,
  Music2,
  ArrowRight,
  ClipboardCheck,
  Eye
} from 'lucide-react';

export default function Exco() {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api('/events')
      .then((data) => setEvents(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 pb-24 space-y-6 animate-pulse">
        <div className="h-36 bg-slate-200 rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-64 bg-slate-200 rounded-2xl" />
          <div className="h-64 bg-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  const nextEvent = events.length > 0 ? events[0] : null;
  const eventDate = nextEvent ? new Date(nextEvent.starts_at) : null;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 pb-24 space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] p-6 sm:p-8 text-white shadow-xl border border-white/10">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-3">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Executive Committee Desk</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Welcome back, <span className="text-amber-400 capitalize">{user?.name}</span>
            </h1>
            <p className="text-slate-300 text-sm mt-1 max-w-xl">
              Oversee choir-wide communications, roster management, and general attendance from one place.
            </p>
          </div>

          <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[130px] self-start md:self-auto">
            <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Scheduled Events
            </p>
            <p className="text-2xl font-bold text-amber-400 mt-0.5">{events.length}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl shadow-xs border border-slate-200/80 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0B132B]/5 text-[#0B132B] flex items-center justify-center">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 leading-tight">
                    Upcoming Rehearsal / Service
                  </h2>
                  <p className="text-xs text-slate-500">Closest scheduled choir event</p>
                </div>
              </div>
              <Link
                to="/events"
                className="text-xs font-semibold text-amber-600 hover:text-amber-700 inline-flex items-center gap-1"
              >
                Schedule
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {nextEvent ? (
              <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200/70 mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B132B] to-[#1C2E59] text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 leading-none">
                      {eventDate.toLocaleString([], { month: 'short' })}
                    </span>
                    <span className="text-lg font-extrabold leading-tight mt-0.5">
                      {eventDate.getDate()}
                    </span>
                  </div>

                  <div className="min-w-0">
                    {nextEvent.type && (
                      <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200/70 mb-1">
                        {nextEvent.type}
                      </span>
                    )}
                    <p className="font-bold text-slate-900 text-base capitalize truncate">
                      {nextEvent.title}
                    </p>
                    <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      {eventDate.toLocaleString([], {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 rounded-xl bg-slate-50/70 border border-dashed border-slate-200 text-center mb-5">
                <CalendarDays className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-sm font-semibold text-slate-600">No upcoming events</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Scheduled rehearsals and services will appear here.
                </p>
              </div>
            )}
          </div>

          {nextEvent && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Link
                to={`/events/${nextEvent.id}/attendance`}
                className="inline-flex items-center justify-center gap-2 bg-[#0B132B] hover:bg-[#162447] text-amber-300 py-2.5 px-4 rounded-xl text-xs font-bold shadow-sm transition-colors"
              >
                <ClipboardCheck className="w-4 h-4 shrink-0" />
                Mark Attendance
              </Link>
              <button
                type="button"
                className="inline-flex items-center justify-center gap-2 bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200/80 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4 shrink-0" />
                View Full RSVPs
              </button>
            </div>
          )}
        </section>

        <section className="bg-white rounded-2xl shadow-xs border border-slate-200/80 p-6">
          <div className="mb-5">
            <h2 className="text-base font-bold text-slate-900 leading-tight">
              Administrative Tools
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Quick shortcuts for daily executive tasks
            </p>
          </div>

          <div className="space-y-3">
            <Link
              to="/members"
              className="group flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-200/70 hover:border-amber-300/80 hover:shadow-xs transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 border border-sky-200/70 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">View Complete Choir Roster</p>
                  <p className="text-xs text-slate-500">Check voice parts and active members</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>

            <Link
              to="/announcements"
              className="group flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-200/70 hover:border-amber-300/80 hover:shadow-xs transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 border border-amber-200/70 flex items-center justify-center shrink-0">
                  <Megaphone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Post Global Announcement</p>
                  <p className="text-xs text-slate-500">Broadcast rehearsal updates and notices</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>

            <Link
              to="/songs"
              className="group flex items-center justify-between p-3.5 rounded-xl bg-slate-50/70 hover:bg-white border border-slate-200/70 hover:border-amber-300/80 hover:shadow-xs transition-all"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#0B132B]/5 text-[#0B132B] border border-slate-200/80 flex items-center justify-center shrink-0">
                  <Music2 className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">Review Full Repertoire Library</p>
                  <p className="text-xs text-slate-500">Browse practice tracks and sheet music</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 group-hover:translate-x-0.5 transition-all shrink-0" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}