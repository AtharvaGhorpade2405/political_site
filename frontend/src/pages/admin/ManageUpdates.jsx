import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Plus, Pencil, Trash2, X, Loader2, Upload } from 'lucide-react';

const API = import.meta.env.VITE_API_BASE_URL;

const authHeader = () => ({
  Authorization: `Bearer ${sessionStorage.getItem('adminToken')}`,
});

function ManageUpdates() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', content: '', date: '' });
  const [imageFile, setImageFile] = useState(null);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const res = await fetch(`${API}/api/updates/admin`, { headers: authHeader() });
      setItems(await res.json());
    } catch { toast.error('Failed to load updates'); }
    finally { setLoading(false); }
  };

  const openAdd = () => {
    setEditing(null);
    setForm({ title: '', content: '', date: '' });
    setImageFile(null);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditing(item);
    setForm({
      title: item.title,
      content: item.content || '',
      date: item.date ? item.date.slice(0, 10) : '',
    });
    setImageFile(null);
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('content', form.content);
      if (form.date) fd.append('date', form.date);
      if (imageFile) fd.append('updateImage', imageFile);

      const url = editing ? `${API}/api/updates/${editing._id}` : `${API}/api/updates`;
      const method = editing ? 'PATCH' : 'POST';

      const res = await fetch(url, { method, headers: authHeader(), body: fd });
      if (!res.ok) throw new Error();
      toast.success(editing ? 'Update modified' : 'Update added');
      setShowModal(false);
      fetchAll();
    } catch { toast.error('Save failed'); }
  };

  const toggleVisible = async (item) => {
    try {
      const res = await fetch(`${API}/api/updates/${item._id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...authHeader() },
        body: JSON.stringify({ isVisible: !item.isVisible }),
      });
      if (!res.ok) throw new Error();
      fetchAll();
    } catch { toast.error('Toggle failed'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this update?')) return;
    try {
      await fetch(`${API}/api/updates/${id}`, { method: 'DELETE', headers: authHeader() });
      toast.success('Deleted');
      fetchAll();
    } catch { toast.error('Delete failed'); }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-heading font-bold text-gray-900">Latest Updates</h1>
          <p className="text-sm text-muted mt-1">Manage news and development updates.</p>
        </div>
        <button onClick={openAdd} className="inline-flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-light transition-colors cursor-pointer">
          <Plus size={16} /> Add New Update
        </button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[800px] text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="text-left px-5 py-3 font-semibold">Image</th>
              <th className="text-left px-5 py-3 font-semibold">Title</th>
              <th className="text-left px-5 py-3 font-semibold">Date</th>
              <th className="text-center px-5 py-3 font-semibold">Visible</th>
              <th className="text-center px-5 py-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {items.map((item) => (
              <tr key={item._id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-5 py-3">
                  {item.imageUrl ? (
                    <img src={item.imageUrl} alt="" className="w-14 h-10 rounded-lg object-cover" />
                  ) : (
                    <div className="w-14 h-10 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 text-xs">—</div>
                  )}
                </td>
                <td className="px-5 py-3 font-medium text-gray-800 max-w-xs truncate">{item.title}</td>
                <td className="px-5 py-3 text-muted">{item.date ? new Date(item.date).toLocaleDateString() : '—'}</td>
                <td className="px-5 py-3 text-center">
                  <button
                    onClick={() => toggleVisible(item)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${item.isVisible ? 'bg-green-500' : 'bg-gray-300'}`}
                  >
                    <span className={`inline-block h-4 w-4 rounded-full bg-white shadow-sm transform transition-transform ${item.isVisible ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </td>
                <td className="px-5 py-3 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button onClick={() => openEdit(item)} className="p-1.5 rounded-lg text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-colors cursor-pointer"><Pencil size={15} /></button>
                    <button onClick={() => handleDelete(item._id)} className="p-1.5 rounded-lg text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"><Trash2 size={15} /></button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={5} className="text-center py-10 text-muted">No updates yet.</td></tr>
            )}
          </tbody>
        </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md p-6 relative">
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 cursor-pointer"><X size={20} /></button>
            <h2 className="font-heading font-bold text-lg text-gray-800 mb-5">{editing ? 'Edit Update' : 'Add Update'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input type="text" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                <textarea rows={3} value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-y" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Image</label>
                <input id="update-image-input" type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} className="hidden" />
                <label
                  htmlFor="update-image-input"
                  className="flex items-center gap-3 px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors"
                >
                  <Upload size={18} className="text-primary shrink-0" />
                  <span className="text-sm text-gray-600 truncate">
                    {imageFile ? imageFile.name : 'Choose an image…'}
                  </span>
                </label>
              </div>
              <button type="submit" className="w-full py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-light transition-colors cursor-pointer">
                {editing ? 'Update' : 'Create'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageUpdates;
