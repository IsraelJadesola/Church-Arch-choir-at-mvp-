import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';
import {
  Music2,
  Plus,
  X,
  Search,
  ExternalLink,
  Pencil,
  Trash2,
  Eye,
  UploadCloud,
  FileAudio,
  Headphones,
  FileText,
  Clock
} from 'lucide-react';

export default function Songs() {
  const { user } = useAuth();
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [selectedSong, setSelectedSong] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const [formData, setFormData] = useState({
    title: '',
    composer: '',
    key: '',
    status: 'Learning',
    category: 'Praise',
    notes: ''
  });
  const [selectedFile, setSelectedFile] = useState(null);

  const categories = ['All', 'Praise', 'Worship', 'Hymns', 'Anthem', 'Special'];

  useEffect(() => {
    api('/songs')
      .then((data) => setSongs(Array.isArray(data) ? data : []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const formatPostedDate = (song) => {
    const rawDate = song.created_at || song.createdAt;
    if (!rawDate) return null;
    const date = new Date(rawDate);
    if (Number.isNaN(date.getTime())) return null;
    return date.toLocaleString([], {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const resetForm = () => {
    setFormData({
      title: '',
      composer: '',
      key: '',
      status: 'Learning',
      category: 'Praise',
      notes: ''
    });
    setSelectedFile(null);
    setEditingId(null);
    setShowForm(false);
  };

  const handleEditClick = (song) => {
    setFormData({
      title: song.title || '',
      composer: song.composer || '',
      key: song.key || '',
      status: song.status || 'Learning',
      category: song.category || 'Praise',
      notes: song.notes || ''
    });
    setEditingId(song.id);
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteClick = async (id) => {
    if (!window.confirm('Are you sure you want to delete this song? This action cannot be undone.')) return;
    try {
      await api(`/songs/${id}`, { method: 'DELETE' });
      setSongs(songs.filter((s) => s.id !== id));
    } catch (err) {
      alert(`Delete failed: ${err.message}`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      if (selectedFile && selectedFile.size > 52428800) {
        alert('File is too large! Please compress it or upload a file smaller than 50MB.');
        setUploading(false);
        return;
      }

      let fileUrl = null;
      let fileType = null;

      if (selectedFile) {
        const cloudData = new FormData();
        cloudData.append('file', selectedFile);
        cloudData.append('upload_preset', 'choir_preset');

        const cloudRes = await fetch('https://api.cloudinary.com/v1_1/lsrvj8cw/auto/upload', {
          method: 'POST',
          body: cloudData
        });

        if (!cloudRes.ok) throw new Error('Failed to upload file to Cloudinary');

        const cloudJson = await cloudRes.json();
        fileUrl = cloudJson.secure_url;
        fileType = selectedFile.type;
      }

      const payload = {
        ...formData,
        fileUrl,
        fileType
      };

      const token = localStorage.getItem('token');
      const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
      const endpoint = editingId ? `${API_URL}/songs/${editingId}` : `${API_URL}/songs`;
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to save song to database');
      }

      const savedSong = await res.json();

      if (editingId) {
        setSongs(songs.map((s) => (s.id === editingId ? savedSong : s)));
      } else {
        setSongs([savedSong, ...songs]);
      }

      resetForm();
    } catch (err) {
      alert(err.message);
    } finally {
      setUploading(false);
    }
  };

  const filteredSongs = songs.filter((song) => {
    const matchesCategory =
      activeCategory === 'All' || (song.category || '').toLowerCase() === activeCategory.toLowerCase();
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      (song.title || '').toLowerCase().includes(q) ||
      (song.composer || '').toLowerCase().includes(q) ||
      (song.key || '').toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-6 animate-pulse">
        <div className="h-32 bg-slate-200 rounded-2xl" />
        <div className="h-12 bg-slate-200 rounded-xl" />
        <div className="space-y-3">
          <div className="h-20 bg-slate-200 rounded-2xl" />
          <div className="h-20 bg-slate-200 rounded-2xl" />
          <div className="h-20 bg-slate-200 rounded-2xl" />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 pb-24 space-y-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B132B] via-[#132043] to-[#1C2E59] p-6 sm:p-8 text-white shadow-xl border border-white/10">
        <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-amber-400/10 blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-semibold tracking-wide uppercase mb-3">
              <Music2 className="w-3.5 h-3.5" />
              <span>Repertoire Library</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Choir Music & Practice Tracks
            </h1>
            <p className="text-slate-300 text-sm mt-1">
              {songs.length} {songs.length === 1 ? 'song' : 'songs'} available in your repertoire
            </p>
          </div>

          {user.role === 'director' && (
            <button
              onClick={() => {
                if (showForm) resetForm();
                else setShowForm(true);
              }}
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
                  Add New Song
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-200/80">
          <div className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {editingId ? 'Edit Song Details' : 'Add New Song'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Upload audio tracks, sheet music PDFs, or chord charts up to 50MB
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Title *
              </label>
              <input
                required
                type="text"
                placeholder="e.g. Baruch Hashem Adonai"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Composer / Arranger
              </label>
              <input
                type="text"
                placeholder="e.g. Dunsin Oyekan"
                value={formData.composer}
                onChange={(e) => setFormData({ ...formData, composer: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
              >
                <option>Praise</option>
                <option>Worship</option>
                <option>Hymns</option>
                <option>Anthem</option>
                <option>Special</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Musical Key
              </label>
              <input
                type="text"
                placeholder="e.g. C# Major"
                value={formData.key}
                onChange={(e) => setFormData({ ...formData, key: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                {editingId
                  ? 'Upload New Material (Leave blank to keep existing file)'
                  : 'Upload Material (Audio, PDF, Image)'}
              </label>
              <label className="flex items-center gap-3 w-full px-4 py-3 border border-dashed border-slate-300 rounded-xl bg-slate-50/70 hover:bg-amber-50/40 hover:border-amber-400 transition-colors cursor-pointer">
                <div className="w-9 h-9 rounded-lg bg-[#0B132B]/5 text-[#0B132B] flex items-center justify-center shrink-0">
                  <UploadCloud className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-700 truncate">
                    {selectedFile ? selectedFile.name : 'Click to choose audio, video, PDF, or image'}
                  </p>
                  <p className="text-xs text-slate-400">Max file size: 50MB</p>
                </div>
                <input
                  type="file"
                  accept="audio/*,video/*,image/*,.pdf"
                  onChange={(e) => setSelectedFile(e.target.files[0])}
                  className="hidden"
                />
              </label>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                Performance Notes / Details
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Dynamics, tempo cues, soloists, or arrangement notes..."
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
                rows="2"
              />
            </div>

            <div className="md:col-span-2 pt-2">
              <button
                type="submit"
                disabled={uploading}
                className="w-full bg-[#0B132B] hover:bg-[#162447] text-amber-300 py-3 rounded-xl text-sm font-bold shadow-sm transition-colors disabled:opacity-50 cursor-pointer"
              >
                {uploading
                  ? 'Uploading to Cloudinary...'
                  : editingId
                  ? 'Update Song'
                  : 'Save Song to Library'}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, composer, or key..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-slate-200/80 rounded-xl shadow-xs focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#0B132B] text-amber-300 shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredSongs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-12 text-center">
            <FileAudio className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-base font-bold text-slate-700">No songs found</p>
            <p className="text-sm text-slate-400 mt-1">
              {songs.length === 0
                ? 'No songs have been added to the library yet.'
                : 'Try adjusting your search or category filter.'}
            </p>
          </div>
        ) : (
          filteredSongs.map((song) => {
            const isAudio =
              song.file_type?.includes('audio') || song.file_type?.includes('video');
            const postedAt = formatPostedDate(song);

            return (
              <div
                key={song.id}
                className="group bg-white rounded-2xl border border-slate-200/80 p-4 sm:p-5 shadow-xs hover:shadow-md hover:border-amber-300/60 transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B132B] to-[#1C2E59] text-amber-400 flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform">
                    {isAudio ? <Headphones className="w-5 h-5" /> : <Music2 className="w-5 h-5" />}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-base truncate capitalize">
                        {song.title}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 border border-amber-200/70">
                        {song.category || 'Uncategorized'}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-xs text-slate-500">
                      {song.composer && <span>{song.composer}</span>}
                      <span>
                        Key: <strong className="text-slate-700">{song.key || 'N/A'}</strong>
                      </span>
                      {song.file_url ? (
                        <a
                          href={song.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-amber-600 hover:text-amber-700 font-semibold"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Open File
                        </a>
                      ) : (
                        <span className="text-slate-400 italic">No file attached</span>
                      )}
                      {postedAt && (
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Clock className="w-3 h-3" />
                          {postedAt}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
                  <button
                    onClick={() => setSelectedSong(song)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-[#0B132B] text-slate-700 hover:text-amber-300 transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Details
                  </button>

                  {user.role === 'director' && (
                    <>
                      <button
                        onClick={() => handleEditClick(song)}
                        title="Edit Song"
                        className="p-2 rounded-xl text-slate-500 hover:text-amber-700 hover:bg-amber-50 border border-transparent hover:border-amber-200 transition-colors cursor-pointer"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteClick(song.id)}
                        title="Delete Song"
                        className="p-2 rounded-xl text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {selectedSong && (
        <div
          onClick={() => setSelectedSong(null)}
          className="fixed inset-0 bg-[#0B132B]/60 backdrop-blur-sm flex items-center justify-center p-4 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200"
          >
            <div className="bg-gradient-to-r from-[#0B132B] to-[#1C2E59] p-6 text-white flex justify-between items-start gap-4">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30 mb-2">
                  {selectedSong.category || 'Uncategorized'}
                </span>
                <h2 className="text-xl font-bold capitalize leading-snug">{selectedSong.title}</h2>
                {selectedSong.composer && (
                  <p className="text-xs text-slate-300 mt-1">{selectedSong.composer}</p>
                )}
                {formatPostedDate(selectedSong) && (
                  <p className="text-[11px] text-slate-300/80 mt-1.5 inline-flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-300" />
                    Posted {formatPostedDate(selectedSong)}
                  </p>
                )}
              </div>
              <button
                onClick={() => setSelectedSong(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Musical Key
                  </p>
                  <p className="font-bold text-slate-900 mt-0.5">{selectedSong.key || 'N/A'}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Status
                  </p>
                  <p className="font-bold text-slate-900 mt-0.5">{selectedSong.status || 'Learning'}</p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                  Performance Notes
                </p>
                <p className="text-slate-700 leading-relaxed">
                  {selectedSong.notes || 'No performance notes provided.'}
                </p>
              </div>

              {selectedSong.file_url && (
                <div className="pt-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                    Practice Material
                  </p>
                  {selectedSong.file_type?.includes('audio') ||
                  selectedSong.file_type?.includes('video') ? (
                    <audio controls src={selectedSong.file_url} className="w-full h-11 rounded-lg" />
                  ) : (
                    <a
                      href={selectedSong.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full bg-[#0B132B] hover:bg-[#162447] text-amber-300 px-4 py-2.5 rounded-xl font-semibold transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      Open Attached Document
                    </a>
                  )}
                </div>
              )}

              <button
                onClick={() => setSelectedSong(null)}
                className="w-full mt-2 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-semibold transition-colors cursor-pointer"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}