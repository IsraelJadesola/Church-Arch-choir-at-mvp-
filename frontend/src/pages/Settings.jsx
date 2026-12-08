import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import {
  Settings as SettingsIcon,
  User,
  ShieldCheck,
  Crown,
  Lock,
  Save,
  KeyRound,
  Archive
} from 'lucide-react';

export default function Settings() {
  const { user } = useAuth();

  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });

  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: '',
  });

  const [isSaving, setIsSaving] = useState(false);

  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await api('/users/profile', {
        method: 'PUT',
        body: JSON.stringify(profileData),
      });
      alert('Profile updated successfully.');
    } catch (error) {
      alert(error.message || 'Failed to update profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (passwords.new !== passwords.confirm) {
      return alert('New passwords do not match.');
    }
    setIsSaving(true);
    try {
      await api('/users/password', {
        method: 'PUT',
        body: JSON.stringify({
          currentPassword: passwords.current,
          newPassword: passwords.new,
        }),
      });
      alert('Password changed successfully.');
      setPasswords({ current: '', new: '', confirm: '' });
    } catch (error) {
      alert(error.message || 'Failed to update password.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 pb-24 space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] p-6 sm:p-8 text-white shadow-xl border border-white/10">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-3">
              <SettingsIcon className="w-3.5 h-3.5" />
              <span>Account & Preferences</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              System Settings
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Manage your personal profile, security credentials, and choir preferences
            </p>
          </div>

          <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm self-start sm:self-center">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 text-[#0B132B] font-extrabold text-sm flex items-center justify-center shrink-0 shadow-sm">
              {getInitials(user?.name)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold text-white capitalize truncate">{user?.name}</p>
              <p className="text-xs text-amber-300/90 font-medium capitalize">
                {user?.role === 'leader' ? 'Executive' : user?.role}
                {user?.voicePart ? ` • ${user.voicePart}` : ''}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#0B132B]/5 text-[#0B132B] flex items-center justify-center shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 leading-tight">Personal Information</h2>
              <p className="text-xs text-slate-500">Update your display name and email</p>
            </div>
          </div>

          <div className="p-6 flex-1">
            <form onSubmit={handleProfileUpdate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={profileData.email}
                  onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Voice Part
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={user?.voicePart || 'Unassigned'}
                    disabled
                    className="w-full px-3.5 py-2.5 pr-10 text-sm border border-slate-200 bg-slate-100/80 rounded-xl text-slate-500 cursor-not-allowed font-medium"
                  />
                  <Lock className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                <p className="text-xs text-slate-400 mt-1.5">
                  Contact your director to change your voice part assignment.
                </p>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#0B132B] hover:bg-[#162447] text-amber-300 px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  {isSaving ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </form>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/70 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-400/15 text-amber-600 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 leading-tight">Security</h2>
              <p className="text-xs text-slate-500">Keep your account password up to date</p>
            </div>
          </div>

          <div className="p-6 flex-1">
            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Current Password
                </label>
                <input
                  type="password"
                  value={passwords.current}
                  onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  New Password
                </label>
                <input
                  type="password"
                  value={passwords.new}
                  onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Confirm New Password
                </label>
                <input
                  type="password"
                  value={passwords.confirm}
                  onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                  placeholder="••••••••"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
                  required
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2.5 rounded-xl text-sm font-bold shadow-sm disabled:opacity-50 transition-colors cursor-pointer"
                >
                  <KeyRound className="w-4 h-4 text-amber-400" />
                  {isSaving ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </form>
          </div>
        </section>
      </div>

      {user?.role === 'director' && (
        <section className="bg-white rounded-2xl shadow-xs border border-amber-200/80 overflow-hidden">
          <div className="px-6 py-4 border-b border-amber-200/70 bg-amber-50/70 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#0B132B] text-amber-400 flex items-center justify-center shrink-0">
                <Crown className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 leading-tight">
                  Choir Administration
                </h2>
                <p className="text-xs text-slate-500">Global settings applied to all choir members</p>
              </div>
            </div>
            <span className="px-3 py-1 bg-[#0B132B] text-amber-300 rounded-full text-[11px] font-bold uppercase tracking-wider">
              Director Access
            </span>
          </div>

          <div className="p-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex-1 max-w-md">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Default RSVP Deadline
              </label>
              <select className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all cursor-pointer">
                <option>24 Hours before event</option>
                <option>48 Hours before event</option>
                <option>1 Week before event</option>
              </select>
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200/80 transition-colors cursor-pointer shrink-0"
            >
              <Archive className="w-4 h-4" />
              Archive All Past Events
            </button>
          </div>
        </section>
      )}
    </div>
  );
}