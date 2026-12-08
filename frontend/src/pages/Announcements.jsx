import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import {
  Megaphone,
  Plus,
  X,
  Pencil,
  Trash2,
  Clock,
  AlertTriangle,
  Shirt,
  Info
} from 'lucide-react';

export default function Announcements() {
  const { user } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [activeFilter, setActiveFilter] = useState('All');
  const [formData, setFormData] = useState({ title: '', content: '', type: 'General' });

  const filterTypes = ['All', 'Urgent', 'Uniform', 'General'];

  useEffect(() => {
    api('/announcements')
      .then((data) => setAnnouncements(Array.isArray(data) ? data : []))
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

  const handlePost = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const updatedNotice = await api(`/announcements/${editingId}`, {
          method: 'PUT',
          body: formData
        });
        setAnnouncements(announcements.map((a) => (a.id === editingId ? updatedNotice : a)));
      } else {
        const newNotice = await api('/announcements', { method: 'POST', body: formData });
        setAnnouncements([newNotice, ...announcements]);
      }
      resetForm();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (notice) => {
    setFormData({ title: notice.title, content: notice.content, type: notice.type });
    setEditingId(notice.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this announcement?')) return;
    try {
      await api(`/announcements/${id}`, { method: 'DELETE' });
      setAnnouncements(announcements.filter((a) => a.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ title: '', content: '', type: 'General' });
  };

  const canManage =
    user?.role === 'director' || user?.role === 'leader' || user?.role === 'executive';

  const filteredAnnouncements =
    activeFilter === 'All'
      ? announcements
      : announcements.filter((a) => a.type === activeFilter);

  const getTypeStyle = (type) => {
    if (type === 'Urgent') {
      return {
        badge: 'bg-rose-50 text-rose-700 border-rose-200/80',
        border: 'border-l-rose-500',
        icon: AlertTriangle
      };
    }
    if (type === 'Uniform') {
      return {
        badge: 'bg-amber-100 text-amber-800 border-amber-200/80',
        border: 'border-l-amber-400',
        icon: Shirt
      };
    }
    return {
      badge: 'bg-sky-50 text-sky-700 border-sky-200/80',
      border: 'border-l-[#0B132B]',
      icon: Info
    };
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 pb-24 space-y-6 animate-pulse">
        <div className="h-32 bg-slate-200 rounded-2xl" />
        <div className="space-y-4">
          <div className="h-36 bg-slate-200 rounded-2xl" />
          <div className="h-36 bg-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 pb-24 space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] p-6 sm:p-8 text-white shadow-xl border border-white/10">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-3">
              <Megaphone className="w-3.5 h-3.5" />
              <span>Notice Board</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Choir Announcements
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              {announcements.length} {announcements.length === 1 ? 'update' : 'updates'} broadcast to the choir
            </p>
          </div>

          {canManage && (
            <button
              onClick={() => (showForm ? resetForm() : setShowForm(true))}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer shrink-0 ${
                showForm
                  ? 'bg-white/10 hover:bg-white/15 text-white border border-white/15'
                  : 'bg-amber-400 hover:bg-amber-300 text-[#0B132B] shadow-sm'
              }`}
            >
              {showForm ? (
                <>
                  <X className="w-4 h-4" />
                  Cancel
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  New Notice
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-200/80">
          <div className="mb-5 pb-4 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">
              {editingId ? 'Edit Announcement' : 'Broadcast New Notice'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Share rehearsal updates, uniform dress codes, or urgent alerts
            </p>
          </div>

          <form onSubmit={handlePost} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Subject *
                </label>
                <input
                  required
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Sunday Uniform"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                  Priority Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all cursor-pointer"
                >
                  <option value="General">General Info</option>
                  <option value="Urgent">Urgent Alert</option>
                  <option value="Uniform">Uniform / Dress Code</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Message *
              </label>
              <textarea
                required
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="Type your announcement here..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all min-h-[110px]"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#0B132B] hover:bg-[#162447] text-amber-300 py-3 rounded-xl text-sm font-bold shadow-sm transition-colors cursor-pointer"
            >
              {editingId ? 'Update Announcement' : 'Post Announcement'}
            </button>
          </form>
        </div>
      )}

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {filterTypes.map((type) => (
          <button
            key={type}
            onClick={() => setActiveFilter(type)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
              activeFilter === type
                ? 'bg-[#0B132B] text-amber-300 shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            {type === 'All' ? 'All Notices' : type}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredAnnouncements.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <Megaphone className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-base font-bold text-slate-700">No announcements found</p>
            <p className="text-sm text-slate-400 mt-1">
              {announcements.length === 0
                ? 'Choir broadcasts and updates will appear here.'
                : 'Try selecting a different category filter.'}
            </p>
          </div>
        ) : (
          filteredAnnouncements.map((notice) => {
            const style = getTypeStyle(notice.type);
            const TypeIcon = style.icon;

            return (
              <article
                key={notice.id}
                className={`bg-white p-5 sm:p-6 rounded-2xl shadow-xs border border-slate-200/80 border-l-4 ${style.border} hover:shadow-md transition-shadow duration-200`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="space-y-2 min-w-0">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-wider border ${style.badge}`}
                    >
                      <TypeIcon className="w-3 h-3" />
                      {notice.type}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 leading-snug">
                      {notice.title}
                    </h3>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    {user?.name === notice.author_name && (
                      <button
                        onClick={() => handleEdit(notice)}
                        title="Edit Notice"
                        className="p-2 rounded-xl text-slate-400 hover:text-amber-700 hover:bg-amber-50 border border-transparent hover:border-amber-200 transition-colors cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                    )}
                    {(user?.name === notice.author_name || user?.role === 'director') && (
                      <button
                        onClick={() => handleDelete(notice.id)}
                        title="Delete Notice"
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
                  {notice.content}
                </p>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#0B132B] text-amber-400 font-bold text-[10px] flex items-center justify-center shrink-0">
                      {getInitials(notice.author_name)}
                    </div>
                    <span>
                      Posted by <strong className="text-slate-700">{notice.author_name}</strong>
                    </span>
                  </div>

                  <span className="flex items-center gap-1.5 text-slate-400">
                    <Clock className="w-3.5 h-3.5" />
                    {new Date(notice.created_at).toLocaleString([], {
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
              </article>
            );
          })
        )}
      </div>
    </div>
  );
}