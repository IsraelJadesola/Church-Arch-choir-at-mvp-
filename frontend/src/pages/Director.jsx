import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import { Link } from 'react-router-dom';
import {
  Users,
  Music2,
  CalendarDays,
  ArrowRight,
  Clock,
  Crown,
  BarChart3,
  Megaphone,
  ListMusic,
  Plus
} from 'lucide-react';

export default function Director() {
  const { user } = useAuth();
  const [dashboardData, setDashboardData] = useState({ events: [], members: [], songs: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const [eventsData, membersData, songsData] = await Promise.all([
          api('/events').catch(() => []),
          api('/users').catch(() => []),
          api('/songs').catch(() => [])
        ]);

        setDashboardData({
          events: Array.isArray(eventsData) ? eventsData : [],
          members: Array.isArray(membersData) ? membersData : [],
          songs: Array.isArray(songsData) ? songsData : []
        });
      } catch (error) {
        console.error('Dashboard Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-6 animate-pulse">
        <div className="h-44 bg-slate-200 rounded-2xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-36 bg-slate-200 rounded-2xl" />
          <div className="h-36 bg-slate-200 rounded-2xl" />
          <div className="h-36 bg-slate-200 rounded-2xl" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="h-60 bg-slate-200 rounded-2xl" />
          <div className="h-60 bg-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  const nextEvent = dashboardData.events.length > 0 ? dashboardData.events[0] : null;

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-8">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] p-7 sm:p-9 text-white shadow-xl border border-white/10">
        <div className="absolute -right-12 -top-12 w-56 h-56 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="absolute right-24 -bottom-16 w-44 h-44 rounded-full bg-sky-400/10 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-4">
              <Crown className="w-3.5 h-3.5" />
              <span>Director Desk</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Welcome back, <span className="capitalize text-amber-300">{user?.name}</span>
            </h1>
            <p className="text-slate-300 mt-2 text-sm sm:text-base max-w-xl">
              Here is your choir overview. Manage your roster, repertoire, and upcoming schedule from one place.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/songs"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B132B] font-bold text-sm shadow-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Music
            </Link>
            <Link
              to="/reports"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/15 font-semibold text-sm transition-colors"
            >
              <BarChart3 className="w-4 h-4 text-amber-300" />
              View Reports
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Total Members</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-2">{dashboardData.members.length}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-[#0B132B]/5 text-[#0B132B] flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <Link
            to="/members"
            className="mt-5 pt-4 border-t border-slate-100 text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center justify-between transition-colors"
          >
            <span>Manage Roster</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Repertoire Library</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-2">{dashboardData.songs.length}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-amber-400/15 text-amber-600 flex items-center justify-center">
              <Music2 className="w-5 h-5" />
            </div>
          </div>
          <Link
            to="/songs"
            className="mt-5 pt-4 border-t border-slate-100 text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center justify-between transition-colors"
          >
            <span>Open Music Library</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Upcoming Events</p>
              <p className="text-3xl font-extrabold text-slate-900 mt-2">{dashboardData.events.length}</p>
            </div>
            <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center">
              <CalendarDays className="w-5 h-5" />
            </div>
          </div>
          <Link
            to="/events"
            className="mt-5 pt-4 border-t border-slate-100 text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center justify-between transition-colors"
          >
            <span>View Schedule</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0B132B]/5 text-[#0B132B] flex items-center justify-center">
                  <CalendarDays className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900 leading-tight">Next Up</h2>
                  <p className="text-xs text-slate-500">Closest scheduled choir event</p>
                </div>
              </div>
              <Link
                to="/events"
                className="text-xs font-semibold text-amber-600 hover:text-amber-700 flex items-center gap-1"
              >
                Schedule <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {nextEvent ? (
              <div className="p-5 rounded-xl bg-slate-50/70 border border-slate-200/80">
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200/70 mb-3">
                  {nextEvent.type}
                </span>
                <h3 className="text-xl font-bold text-slate-900 capitalize">{nextEvent.title}</h3>
                <p className="text-sm text-slate-600 mt-2 flex items-center gap-2 font-medium">
                  <Clock className="w-4 h-4 text-slate-400" />
                  {new Date(nextEvent.starts_at).toLocaleString([], {
                    weekday: 'long',
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
                {nextEvent.description && (
                  <p className="text-sm text-slate-500 mt-3 pt-3 border-t border-slate-200/70">
                    {nextEvent.description}
                  </p>
                )}
              </div>
            ) : (
              <div className="h-40 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 flex flex-col items-center justify-center text-center p-6">
                <CalendarDays className="w-8 h-8 text-slate-300 mb-2" />
                <p className="text-sm font-medium text-slate-600">No events scheduled</p>
                <p className="text-xs text-slate-400 mt-0.5">Use the Master Schedule to add your next rehearsal.</p>
              </div>
            )}
          </div>
        </section>

        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-slate-900 leading-tight">Quick Actions</h2>
            <p className="text-xs text-slate-500 mt-0.5">Jump straight into daily choir management</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              to="/reports"
              className="group p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-amber-300/70 hover:shadow-sm transition-all flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0">
                <BarChart3 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors">RSVP Reports</p>
                <p className="text-xs text-slate-500">Check attendance</p>
              </div>
            </Link>

            <Link
              to="/announcements"
              className="group p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-amber-300/70 hover:shadow-sm transition-all flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-400/15 text-amber-600 flex items-center justify-center shrink-0">
                <Megaphone className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors">Announcements</p>
                <p className="text-xs text-slate-500">Post choir updates</p>
              </div>
            </Link>

            <Link
              to="/planner"
              className="group p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-amber-300/70 hover:shadow-sm transition-all flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#0B132B]/5 text-[#0B132B] flex items-center justify-center shrink-0">
                <ListMusic className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors">Service Planner</p>
                <p className="text-xs text-slate-500">Organize setlists</p>
              </div>
            </Link>

            <Link
              to="/members"
              className="group p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-amber-300/70 hover:shadow-sm transition-all flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-amber-700 transition-colors">Directory</p>
                <p className="text-xs text-slate-500">Manage voice parts</p>
              </div>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}