import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  CalendarDays,
  Music2,
  Users,
  Megaphone,
  BarChart3,
  Settings,
  LogOut,
  Music
} from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const hasSidebar = user.role === 'director' || user.role === 'leader';

  const memberLinks = [
    { name: 'Home', desktopName: 'My Home', path: '/member-dashboard', icon: LayoutDashboard },
    { name: 'Schedule', desktopName: 'My Schedule', path: '/events', icon: CalendarDays },
    { name: 'Tracks', desktopName: 'My Tracks', path: '/songs', icon: Music2 },
    { name: 'Notices', desktopName: 'Announcements', path: '/announcements', icon: Megaphone },
    { name: 'Settings', desktopName: 'Settings', path: '/settings', icon: Settings },
  ];

  const directorMobileLinks = [
    { name: 'Admin', path: '/director', icon: LayoutDashboard },
    { name: 'Events', path: '/events', icon: CalendarDays },
    { name: 'Songs', path: '/songs', icon: Music2 },
    { name: 'Roster', path: '/members', icon: Users },
    { name: 'Reports', path: '/reports', icon: BarChart3 },
    { name: 'Notices', path: '/announcements', icon: Megaphone },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const leaderMobileLinks = [
    { name: 'Desk', path: '/exco', icon: LayoutDashboard },
    { name: 'Schedule', path: '/events', icon: CalendarDays },
    { name: 'Library', path: '/songs', icon: Music2 },
    { name: 'Roster', path: '/members', icon: Users },
    { name: 'Notices', path: '/announcements', icon: Megaphone },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  const mobileLinks =
    user.role === 'director'
      ? directorMobileLinks
      : user.role === 'leader'
      ? leaderMobileLinks
      : memberLinks;

  return (
    <>
      <nav
        className={`sticky top-0 z-40 bg-[#0B132B]/95 backdrop-blur-md text-white border-b border-white/10 shadow-lg ${
          hasSidebar ? 'md:hidden' : ''
        }`}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center h-16">
            <Link
              to={
                user.role === 'director'
                  ? '/director'
                  : user.role === 'leader'
                  ? '/exco'
                  : '/member-dashboard'
              }
              className="flex items-center gap-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400">
                <Music className="w-4 h-4" />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight text-white">Choir App</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider font-bold bg-amber-400/15 text-amber-300 border border-amber-400/25">
                  {user.role === 'leader' ? 'Executive' : user.role}
                </span>
              </div>
            </Link>

            {user.role === 'member' && (
              <div className="hidden md:flex items-center gap-1">
                {memberLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = location.pathname.startsWith(link.path);
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-150 ${
                        isActive
                          ? 'bg-amber-400/15 text-amber-300 border border-amber-400/25'
                          : 'text-slate-300 hover:text-white hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
                      <span>{link.desktopName}</span>
                    </Link>
                  );
                })}
              </div>
            )}

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2.5 pr-2 border-r border-white/10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-[#0B132B] font-bold text-xs flex items-center justify-center shrink-0">
                  {getInitials(user.name)}
                </div>
                <div className="leading-tight">
                  <p className="text-sm font-semibold text-white">{user.name}</p>
                  {user.voicePart && (
                    <p className="text-[11px] text-amber-300/80 font-medium">{user.voicePart}</p>
                  )}
                </div>
              </div>

              <button
                onClick={handleLogout}
                title="Log Out"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-rose-300 hover:bg-rose-500/10 border border-white/10 hover:border-rose-500/25 transition-all duration-150 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Log Out</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0B132B]/95 backdrop-blur-md border-t border-white/10 px-2 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-around overflow-x-auto gap-1 no-scrollbar">
          {mobileLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex flex-col items-center justify-center min-w-[60px] py-1.5 px-2 rounded-xl transition-all duration-150 ${
                  isActive ? 'text-amber-400 bg-amber-400/10' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium mt-1 whitespace-nowrap">{link.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}