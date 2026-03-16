import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { LayoutDashboard, Calendar, Users, LogOut, PlusCircle, MessageSquare, Globe } from 'lucide-react';

const AdminDashboardLayout = () => {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/admin/login');
        } catch (error) {
            console.error("Logout error", error);
        }
    };

    const navLinks = [
        { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Manage Events', path: '/admin/manage-events', icon: Calendar },
        { name: 'Create Event', path: '/admin/create-event', icon: PlusCircle },
        { name: 'Member Registry', path: '/admin/manage-subscribers', icon: Users },
        { name: 'Proposals', path: '/admin/manage-collaborations', icon: MessageSquare },
        { name: 'Site Content', path: '/admin/manage-content', icon: LayoutDashboard },
    ];

    return (
        <div className="flex h-screen bg-sukoon-beige bg-opacity-30">
            {/* Sidebar */}
            <aside className="w-64 bg-sukoon-charcoal text-white h-full flex flex-col">
                <div className="p-8 border-b border-white border-opacity-10">
                    <Link to="/" className="text-xl font-serif font-bold tracking-widest text-white uppercase">
                        Sukoon Circle
                    </Link>
                    <p className="text-xs mt-2 text-white text-opacity-50">Admin Portal</p>
                </div>

                <nav className="flex-1 p-4 mt-4">
                    <ul className="space-y-4">
                        {navLinks.map((link) => (
                            <li key={link.path}>
                                <Link
                                    to={link.path}
                                    className="flex items-center gap-4 px-4 py-3 hover:bg-white hover:bg-opacity-5 transition-all text-sm font-medium tracking-wide"
                                >
                                    <link.icon size={18} className="text-sukoon-clay" />
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="p-4 space-y-2 border-t border-white border-opacity-10">
                    <a
                        href="/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-4 px-4 py-3 w-full hover:bg-sukoon-clay hover:bg-opacity-20 transition-all text-sm font-medium text-sukoon-beige"
                    >
                        <Globe size={18} />
                        View Public Site
                    </a>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-4 px-4 py-3 w-full hover:bg-red-500 hover:bg-opacity-10 transition-all text-sm font-medium text-red-400"
                    >
                        <LogOut size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 overflow-auto bg-gray-50 p-10">
                <Outlet />
            </main>
        </div>
    );
};

export default AdminDashboardLayout;
