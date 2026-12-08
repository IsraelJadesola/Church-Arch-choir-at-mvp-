import { useState, useEffect } from 'react';
import { api } from '../lib/api';
import {
  BarChart3,
  Clock,
  CheckCircle2,
  XCircle,
  Users
} from 'lucide-react';

export default function Reports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api('/reports/rsvps')
      .then((data) => setReports(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-6 animate-pulse">
        <div className="h-36 bg-slate-200 rounded-2xl" />
        <div className="space-y-6">
          <div className="h-64 bg-slate-200 rounded-2xl" />
          <div className="h-64 bg-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  const totalGoing = reports.reduce((sum, r) => sum + (r.going?.length || 0), 0);
  const totalNotGoing = reports.reduce((sum, r) => sum + (r.not_going?.length || 0), 0);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] p-6 sm:p-8 text-white shadow-xl border border-white/10">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-3">
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Director Analytics</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Attendance Reports
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Real-time RSVP breakdown for upcoming and past choir events
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[105px]">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Events</p>
              <p className="text-2xl font-bold text-white mt-0.5">{reports.length}</p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[105px]">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Going</p>
              <p className="text-2xl font-bold text-emerald-400 mt-0.5">{totalGoing}</p>
            </div>
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[105px]">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Declined</p>
              <p className="text-2xl font-bold text-rose-400 mt-0.5">{totalNotGoing}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {reports.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <BarChart3 className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-base font-bold text-slate-700">No events found</p>
            <p className="text-sm text-slate-400 mt-1">
              RSVP analytics will appear here once events are scheduled.
            </p>
          </div>
        ) : (
          reports.map((report) => {
            const goingList = report.going || [];
            const notGoingList = report.not_going || [];
            const totalResponses = goingList.length + notGoingList.length;
            const goingPct =
              totalResponses > 0 ? Math.round((goingList.length / totalResponses) * 100) : 0;

            const eventDate = new Date(report.starts_at);
            const monthShort = eventDate.toLocaleString([], { month: 'short' });
            const dayNum = eventDate.getDate();

            return (
              <div
                key={report.id}
                className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                <div className="p-5 sm:p-6 bg-slate-50/70 border-b border-slate-200/80">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B132B] to-[#1C2E59] text-white flex flex-col items-center justify-center shrink-0 shadow-sm">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 leading-none">
                          {monthShort}
                        </span>
                        <span className="text-lg font-extrabold leading-tight mt-0.5">{dayNum}</span>
                      </div>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-lg text-slate-900 capitalize truncate">
                            {report.title}
                          </h3>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200/70">
                            {report.type}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-500 mt-1 flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          {eventDate.toLocaleString([], {
                            weekday: 'long',
                            month: 'short',
                            day: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 bg-white px-3.5 py-2 rounded-xl border border-slate-200/80 shrink-0 self-start sm:self-center">
                      <Users className="w-4 h-4 text-[#0B132B]" />
                      <span>
                        {totalResponses} {totalResponses === 1 ? 'Response' : 'Responses'}
                      </span>
                    </div>
                  </div>

                  {totalResponses > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-200/60">
                      <div className="flex justify-between text-xs font-semibold mb-1.5">
                        <span className="text-emerald-700">{goingPct}% Attending</span>
                        <span className="text-rose-600">{100 - goingPct}% Not Going</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-rose-100 overflow-hidden flex">
                        <div
                          className="h-full bg-emerald-500 transition-all duration-300"
                          style={{ width: `${goingPct}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200/80">
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <h4 className="font-bold text-slate-900 text-sm">Going</h4>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                        {goingList.length}
                      </span>
                    </div>

                    {goingList.length === 0 ? (
                      <p className="text-sm text-slate-400 italic py-2">No confirmations yet.</p>
                    ) : (
                      <ul className="space-y-2.5">
                        {goingList.map((member, idx) => (
                          <li
                            key={idx}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50/70 border border-slate-100"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-7 h-7 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[11px] flex items-center justify-center shrink-0">
                                {getInitials(member.name)}
                              </div>
                              <span className="text-sm font-medium text-slate-800 truncate capitalize">
                                {member.name}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-500 shrink-0">
                              {member.role}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-rose-600" />
                        <h4 className="font-bold text-slate-900 text-sm">Not Going</h4>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200/70">
                        {notGoingList.length}
                      </span>
                    </div>

                    {notGoingList.length === 0 ? (
                      <p className="text-sm text-slate-400 italic py-2">No declines yet.</p>
                    ) : (
                      <ul className="space-y-2.5">
                        {notGoingList.map((member, idx) => (
                          <li
                            key={idx}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-50/70 border border-slate-100"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-7 h-7 rounded-full bg-rose-100 text-rose-800 font-bold text-[11px] flex items-center justify-center shrink-0">
                                {getInitials(member.name)}
                              </div>
                              <span className="text-sm font-medium text-slate-800 truncate capitalize">
                                {member.name}
                              </span>
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-500 shrink-0">
                              {member.role}
                            </span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}