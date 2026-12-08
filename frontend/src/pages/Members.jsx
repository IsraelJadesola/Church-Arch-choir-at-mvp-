import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import {
  Users,
  Search,
  CheckCircle2,
  XCircle,
  Trash2,
  Clock,
  AlertCircle,
  Lock,
  Mail
} from 'lucide-react';

export default function Members() {
  const { user } = useAuth();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterPart, setFilterPart] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [processingId, setProcessingId] = useState(null);

  const voiceParts = ['All', 'Soprano', 'Alto', 'Tenor', 'Bass'];

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const data = await api('/users');
      setMembers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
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

  const handleRoleChange = async (memberId, newRole) => {
    try {
      await api(`/users/${memberId}/role`, {
        method: 'PATCH',
        body: { role: newRole }
      });
      setMembers(members.map((m) => (m.id === memberId ? { ...m, role: newRole } : m)));
    } catch (err) {
      alert(`Error updating role: ${err.message}`);
    }
  };

  const handleVoicePartChange = async (memberId, newPart) => {
    try {
      await api(`/users/${memberId}/voice-part`, {
        method: 'PATCH',
        body: { voicePart: newPart }
      });
      setMembers(members.map((m) => (m.id === memberId ? { ...m, voice_part: newPart } : m)));
    } catch (err) {
      alert(`Error updating voice part: ${err.message}`);
    }
  };

  const handleDeleteMember = async (memberId) => {
    if (!window.confirm('Are you sure you want to delete this member?')) return;
    try {
      await api(`/users/${memberId}`, { method: 'DELETE' });
      setMembers(members.filter((m) => m.id !== memberId));
    } catch (err) {
      alert(`Error deleting member: ${err.message}`);
    }
  };

  const handleApprove = async (id) => {
    setProcessingId(id);
    try {
      await api(`/users/${id}/approve`, { method: 'PATCH' });
      setMembers(members.map((m) => (m.id === id ? { ...m, active: true } : m)));
    } catch (err) {
      alert(err.message || 'Failed to approve user');
    } finally {
      setProcessingId(null);
    }
  };

  const handleDecline = async (id) => {
    if (!window.confirm('Are you sure you want to decline and permanently delete this registration request?')) return;
    setProcessingId(id);
    try {
      await api(`/users/${id}`, { method: 'DELETE' });
      setMembers(members.filter((m) => m.id !== id));
    } catch (err) {
      alert(`Error declining request: ${err.message}`);
    } finally {
      setProcessingId(null);
    }
  };

  const pendingMembers = members.filter((m) => !m.active);
  const activeMembers = members.filter((m) => m.active);

  const filteredActiveMembers = activeMembers.filter((m) => {
    const matchesPart = filterPart === 'All' || m.voice_part === filterPart;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (m.name || '').toLowerCase().includes(q) ||
      (m.email || '').toLowerCase().includes(q);
    return matchesPart && matchesSearch;
  });

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-6 animate-pulse">
        <div className="h-36 bg-slate-200 rounded-2xl" />
        <div className="h-12 bg-slate-200 rounded-xl" />
        <div className="h-72 bg-slate-200 rounded-2xl" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl p-6 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <p className="text-sm font-medium">Error loading directory: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] p-6 sm:p-8 text-white shadow-xl border border-white/10">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>Choir Directory</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Global Roster & Voice Parts
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              Manage active choir members, voice assignments, and leadership roles
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[110px]">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Active</p>
              <p className="text-2xl font-bold text-white mt-0.5">{activeMembers.length}</p>
            </div>
            {user?.role === 'director' && (
              <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm min-w-[110px]">
                <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">Pending</p>
                <p className="text-2xl font-bold text-amber-400 mt-0.5">{pendingMembers.length}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {user?.role === 'director' && pendingMembers.length > 0 && (
        <div className="bg-amber-50/70 border border-amber-200/90 rounded-2xl overflow-hidden shadow-xs">
          <div className="px-6 py-4 border-b border-amber-200/80 bg-amber-100/50 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-amber-700" />
              <h2 className="text-base font-bold text-amber-950">Pending Approvals</h2>
            </div>
            <span className="px-3 py-1 bg-amber-200/80 text-amber-900 rounded-full text-xs font-bold">
              {pendingMembers.length} Awaiting
            </span>
          </div>

          <div className="divide-y divide-amber-200/60">
            {pendingMembers.map((member) => (
              <div
                key={member.id}
                className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/60"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-amber-200 text-amber-900 font-bold text-xs flex items-center justify-center shrink-0">
                    {getInitials(member.name)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 text-sm capitalize truncate">{member.name}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {member.email} •{' '}
                      <span className="font-semibold text-slate-700">{member.voice_part || 'Unassigned'}</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleDecline(member.id)}
                    disabled={processingId === member.id}
                    className="inline-flex items-center gap-1.5 bg-white border border-rose-200 hover:bg-rose-50 text-rose-600 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Decline
                  </button>
                  <button
                    onClick={() => handleApprove(member.id)}
                    disabled={processingId === member.id}
                    className="inline-flex items-center gap-1.5 bg-[#0B132B] hover:bg-[#162447] text-amber-300 px-4 py-2 rounded-xl text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {processingId === member.id ? 'Processing...' : 'Approve'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200/80 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {voiceParts.map((part) => (
            <button
              key={part}
              onClick={() => setFilterPart(part)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                filterPart === part
                  ? 'bg-[#0B132B] text-amber-300 shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {part === 'All' ? 'All Parts' : part}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-xs border border-slate-200/80 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-slate-50/80 border-b border-slate-200/80 text-slate-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-semibold">Member</th>
                <th className="px-6 py-4 font-semibold">Voice Part</th>
                <th className="px-6 py-4 font-semibold">Rank</th>
                <th className="px-6 py-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredActiveMembers.map((member) => (
                <tr key={member.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0B132B] to-[#1C2E59] text-amber-400 font-bold text-xs flex items-center justify-center shrink-0">
                        {getInitials(member.name)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 capitalize">{member.name}</p>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
                          <Mail className="w-3 h-3 text-slate-400" />
                          {member.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-6 py-4">
                    {user?.role === 'director' ? (
                      <select
                        value={member.voice_part || 'Unassigned'}
                        onChange={(e) => handleVoicePartChange(member.id, e.target.value)}
                        className="px-3 py-1.5 bg-amber-50 text-amber-900 border border-amber-200/80 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400/50 cursor-pointer"
                      >
                        <option value="Soprano">Soprano</option>
                        <option value="Alto">Alto</option>
                        <option value="Tenor">Tenor</option>
                        <option value="Bass">Bass</option>
                        <option value="Unassigned">Unassigned</option>
                      </select>
                    ) : (
                      <span className="px-3 py-1 bg-amber-50 text-amber-900 border border-amber-200/70 rounded-full text-xs font-semibold">
                        {member.voice_part || 'Unassigned'}
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold capitalize ${
                        member.role === 'director'
                          ? 'bg-[#0B132B] text-amber-300'
                          : member.role === 'leader'
                          ? 'bg-sky-50 text-sky-700 border border-sky-200/70'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {member.role === 'leader' ? 'Executive' : member.role}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-right">
                    {user?.role === 'director' && member.role !== 'director' ? (
                      <div className="flex items-center justify-end gap-2">
                        <select
                          value={member.role}
                          onChange={(e) => handleRoleChange(member.id, e.target.value)}
                          className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-400/50 cursor-pointer"
                        >
                          <option value="member">Member</option>
                          <option value="leader">Executive</option>
                        </select>

                        {member.role === 'member' && (
                          <button
                            onClick={() => handleDeleteMember(member.id)}
                            title="Delete Member"
                            className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-400 text-xs font-medium">
                        <Lock className="w-3.5 h-3.5" />
                        Locked
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {filteredActiveMembers.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-12 text-center">
                    <Users className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="text-sm font-semibold text-slate-600">No active members found</p>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Try adjusting your search or voice part filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}