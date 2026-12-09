import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Users,
  Music2,
  ListMusic,
  CalendarDays,
  Megaphone,
  BarChart3,
  Settings,
  LogOut,
  Music
} from 'lucide-react';

export default function DirectorSidebar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (user?.role === 'member' || !user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const directorLinks = [
    { name: 'Director Admin', path: '/director', icon: LayoutDashboard },
    { name: 'Member Directory', path: '/members', icon: Users },
    { name: 'Music Library', path: '/songs', icon: Music2 },
    { name: 'Service Planner', path: '/planner', icon: ListMusic },
    { name: 'Rehearsals & RSVP', path: '/events', icon: CalendarDays },
    { name: 'Announcements', path: '/announcements', icon: Megaphone },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
    { name: 'System Settings', path: '/settings', icon: Settings },
  ];

  const excoLinks = [
    { name: 'Executive Desk', path: '/exco', icon: LayoutDashboard },
    { name: 'Global Roster', path: '/members', icon: Users },
    { name: 'Repertoire Library', path: '/songs', icon: Music2 },
    { name: 'Master Schedule', path: '/events', icon: CalendarDays },
    { name: 'Announcements', path: '/announcements', icon: Megaphone },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
    { name: 'System Settings', path: '/settings', icon: Settings },
  ];

  const isDirector = user.role === 'director';
  const links = isDirector ? directorLinks : excoLinks;
  const sidebarBg = isDirector ? 'bg-[#0B132B]' : 'bg-[#101D42]';

  return (
    <aside className={`w-64 ${sidebarBg} text-white min-h-screen hidden md:flex flex-col fixed left-0 top-0 bottom-0 z-50 border-r border-white/10 shadow-2xl`}>
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shadow-inner">
            <Music className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold tracking-tight text-white leading-none">
              Choir App
            </h2>
            <p className="text-[11px] text-amber-400/80 font-medium tracking-wider uppercase mt-1">
              Music Portal
            </p>
          </div>
        </div>

        <div className="mt-5 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-[#0B132B] font-bold text-xs flex items-center justify-center shrink-0 shadow-sm">
            {getInitials(user.name)}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white truncate">{user.name}</p>
            <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold mt-0.5 ${
              isDirector
                ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                : 'bg-sky-400/20 text-sky-200 border border-sky-400/30'
            }`}>
              {isDirector ? 'Director' : 'Executive'}
            </span>
          </div>
        </div>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname.startsWith(link.path);

          return (
            <Link
              key={link.name}
              to={link.path}
              className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                isActive
                  ? 'bg-amber-400/15 text-amber-300 border border-amber-400/25 shadow-sm'
                  : 'text-slate-300 hover:bg-white/5 hover:text-white border border-transparent'
              }`}
            >
              <Icon
                className={`w-4 h-4 shrink-0 transition-colors ${
                  isActive ? 'text-amber-400' : 'text-slate-400 group-hover:text-amber-300'
                }`}
              />
              <span className="truncate">{link.name}</span>
              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-400" />
              )}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 text-sm font-medium text-slate-300 hover:text-rose-300 hover:bg-rose-500/10 rounded-xl transition-all duration-150 cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Log Out</span>
        </button>
      </div>
    </aside>
  );
}