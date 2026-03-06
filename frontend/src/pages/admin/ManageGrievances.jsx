import { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { Loader2 } from 'lucide-react';

const API = import.meta.env.VITE_API_BASE_URL;
const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved'];

const authHeader = () => ({
  Authorization: `Bearer ${sessionStorage.getItem('adminToken')}`,
});

const STATUS_COLORS = {
  Pending: 'bg-yellow-100 text-yellow-800',
  'In Progress': 'bg-blue-100 text-blue-800',
  Resolved: 'bg-green-100 text-green-800',
};

function ManageGrievances() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    try {
      const res = await fetch(`${API}/api/grievances`, { headers: authHeader() });
      setItems(await res.json());
    } catch { toast.error('Failed to load grievances'); }
    finally { setLoading(false); }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`${API}/api/grievances/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', ...authHeader() },
        body: JSON.stringify({ status: newStatus }),
      });
      if (!res.ok) throw new Error();
      toast.success(`Status updated to "${newStatus}"`);
      fetchAll();
    } catch {
      toast.error('Status update failed');
    }
  };

  if (loading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary" size={32} /></div>;

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-heading font-bold text-gray-900">Grievances</h1>
        <p className="text-sm text-muted mt-1">Review and manage citizen grievance submissions. {items.length} total.</p>
      </div>
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="text-left px-5 py-3 font-semibold">Name</th>
                <th className="text-left px-5 py-3 font-semibold">Phone</th>
                <th className="text-left px-5 py-3 font-semibold">Ward / Location</th>
                <th className="text-left px-5 py-3 font-semibold">Issue</th>
                <th className="text-left px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {items.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3 font-medium text-gray-800 whitespace-nowrap">{item.name}</td>
                  <td className="px-5 py-3 text-muted whitespace-nowrap">{item.phoneNumber}</td>
                  <td className="px-5 py-3 text-muted whitespace-nowrap">{item.wardOrLocation}</td>
                  <td className="px-5 py-3 text-muted max-w-xs"><p className="line-clamp-2">{item.issue}</p></td>
                  <td className="px-5 py-3 whitespace-nowrap">
                    <select value={item.status} onChange={(e) => handleStatusChange(item._id, e.target.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border-0 outline-none cursor-pointer ${STATUS_COLORS[item.status] || 'bg-gray-100 text-gray-800'}`}>
                      {STATUS_OPTIONS.map((s) => (<option key={s} value={s}>{s}</option>))}
                    </select>
                  </td>
                </tr>
              ))}
              {items.length === 0 && (<tr><td colSpan={5} className="text-center py-10 text-muted">No grievances submitted yet.</td></tr>)}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ManageGrievances;
