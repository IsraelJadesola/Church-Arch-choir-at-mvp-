import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import { Music } from 'lucide-react';

import AppBackground from './components/AppBackground';
import Navbar from './components/Navbar';
import DirectorSidebar from './components/DirectorSidebar';
import Login from './pages/Login';
import ResetPassword from './pages/ResetPassword';
import VerifyEmail from './pages/VerifyEmail';
import Events from './pages/Events';
import Songs from './pages/Songs';
import Members from './pages/Members';
import Announcements from './pages/Announcements';
import Director from './pages/Director';
import Exco from './pages/Exco';
import MemberDashboard from './pages/MemberDashboard';
import Reports from './pages/Reports';
import ServicePlanner from './pages/ServicePlanner';
import Settings from './pages/Settings';

export default function App() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex h-screen flex-col items-center justify-center bg-[#060B19] text-white gap-4">
        <div className="w-12 h-12 rounded-2xl bg-amber-400/15 border border-amber-400/35 text-amber-400 flex items-center justify-center animate-pulse">
          <Music className="w-6 h-6" />
        </div>
        <p className="text-sm font-semibold tracking-wide text-slate-300">Loading Choir App...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <Routes>
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/verify-email/:token" element={<VerifyEmail />} />
        <Route path="*" element={<Login />} />
      </Routes>
    );
  }

  const hasSidebar = user.role === 'director' || user.role === 'leader';

  return (
    <div className="min-h-screen relative flex">
      <AppBackground />

      <DirectorSidebar />

      <div className={`relative z-10 flex-1 flex flex-col min-h-screen ${hasSidebar ? 'md:ml-64' : ''}`}>
        <Navbar />

        <main className="flex-1 p-4 md:p-6">
          <Routes>
            <Route path="/events" element={<Events />} />
            <Route path="/songs" element={<Songs />} />
            <Route path="/announcements" element={<Announcements />} />
            <Route path="/settings" element={<Settings />} />

            {user.role === 'director' && (
              <>
                <Route path="/" element={<Navigate to="/director" replace />} />
                <Route path="/director" element={<Director />} />
                <Route path="/members" element={<Members />} />
                <Route path="/planner" element={<ServicePlanner />} />
                <Route path="/reports" element={<Reports />} />
                <Route path="/member-dashboard" element={<MemberDashboard />} />
              </>
            )}

            {user.role === 'leader' && (
              <>
                <Route path="/" element={<Navigate to="/exco" replace />} />
                <Route path="/exco" element={<Exco />} />
                <Route path="/members" element={<Members />} />
                <Route path="/reports" element={<Reports />} />
              </>
            )}

            {user.role === 'member' && (
              <>
                <Route path="/" element={<Navigate to="/member-dashboard" replace />} />
                <Route path="/member-dashboard" element={<MemberDashboard />} />
              </>
            )}

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}