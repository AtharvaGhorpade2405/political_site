import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  Settings,
  Target,
  Newspaper,
  MessageSquare,
  Quote,
  Image,
  Users,
  Home,
  Menu,
  X,
  LogOut,
} from 'lucide-react';

const NAV = [
  { to: '/admin', label: 'Site Config', icon: Settings, end: true },
  { to: '/admin/focus-areas', label: 'Focus Areas', icon: Target },
  { to: '/admin/updates', label: 'Updates', icon: Newspaper },
  { to: '/admin/grievances', label: 'Grievances', icon: MessageSquare },
  { to: '/admin/testimonials', label: 'Testimonials', icon: Quote },
  { to: '/admin/gallery', label: 'Gallery', icon: Image },
  { to: '/admin/admins', label: 'Admins', icon: Users },
];

function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('adminToken');
    navigate('/');
  };

  return (
    <div className="flex min-h-screen bg-gray-100 font-body">
      {/* Mobile top bar */}
      <div className="fixed top-0 left-0 right-0 z-30 flex items-center h-14 px-4 bg-primary-dark text-white md:hidden shadow-lg">
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>
        <h1 className="ml-3 font-heading text-lg font-bold tracking-tight">Admin Panel</h1>
      </div>

      {/* Overlay (mobile only) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden transition-opacity"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 w-64 bg-primary-dark text-white flex flex-col shrink-0 overflow-y-auto
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0 md:h-screen md:transform-none
        `}
      >
        {/* Logo area */}
        <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
          <div>
            <h1 className="font-heading text-xl font-bold tracking-tight">
              Admin Panel
            </h1>
          </div>
          {/* Close button (mobile only) */}
          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer md:hidden"
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Nav links + action buttons in a single scrollable area */}
        <nav className="py-4 px-3 space-y-1 overflow-y-auto">
          {NAV.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={() => setIsSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white/15 text-white shadow-sm'
                    : 'text-white/65 hover:bg-white/8 hover:text-white'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}

          {/* Divider */}
          <div className="!mt-6 border-t border-white/10 pt-3 space-y-1">
            <a
              href="/"
              className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-white/50 hover:bg-white/8 hover:text-white transition-all duration-200"
            >
              <Home size={18} />
              Back to Site
            </a>
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-red-300/70 hover:bg-red-500/15 hover:text-red-300 transition-all duration-200 cursor-pointer"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* Main content — offset for fixed sidebar on desktop, top padding on mobile */}
      <main className="flex-1 p-4 pt-[72px] md:ml-64 md:p-8 md:pt-8 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
