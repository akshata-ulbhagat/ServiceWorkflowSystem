import React, { useContext } from 'react';
import { NavLink, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LayoutDashboard, PlusCircle, List, Users, LogOut, Briefcase, Activity, User as UserIcon, Box } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const getLinks = () => {
        if (!user) return [];
        const baseLinks = [];
        switch (user.role) {
            case 'ROLE_EMPLOYEE':
                baseLinks.push(
                    { name: 'Dashboard', path: '/employee/dashboard', icon: LayoutDashboard },
                    { name: 'New Request', path: '/employee/create-request', icon: PlusCircle },
                    { name: 'My Requests', path: '/employee/requests', icon: List }
                );
                break;
            case 'ROLE_DEPARTMENT':
                baseLinks.push(
                    { name: 'Dashboard', path: '/department/dashboard', icon: LayoutDashboard },
                    { name: 'Services', path: '/department/services', icon: Briefcase },
                    { name: 'Requests', path: '/department/requests', icon: List }
                );
                break;
            case 'ROLE_ADMIN':
                baseLinks.push(
                    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
                    { name: 'Manage Users', path: '/admin/users', icon: Users }
                );
                break;
            default:
                break;
        }
        baseLinks.push({ name: 'My Profile', path: '/profile', icon: UserIcon });
        return baseLinks;
    };

    return (
        <div className="h-screen w-64 bg-[#0b1437] border-r border-white/10 text-white flex flex-col z-20 overflow-hidden relative shadow-2xl">
            {/* Logo Section */}
            <div className="p-8 pb-4 flex items-center justify-start relative">
                <Link to="/" className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 shadow-lg shadow-black/20">
                        <Box size={22} className="text-white" />
                    </div>
                    <span className="text-xl font-bold text-white tracking-tight capitalize">Orderflow</span>
                </Link>
            </div>

            {/* User Profile Section */}
            <div className="px-6 py-4">
                <Link to="/profile" className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all group shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center overflow-hidden border border-white/10 group-hover:scale-110 transition-transform shadow-sm">
                        {(() => {
                            const av = localStorage.getItem(`avatar_${user?.id}`);
                            return av ? <img src={av} alt="" className="w-full h-full object-cover" /> : <span className="text-white font-bold text-sm">{user?.name?.charAt(0) || 'U'}</span>;
                        })()}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-white truncate tracking-tight">{user?.name || 'User'}</p>
                        <p className="text-[10px] text-white/50 font-bold truncate capitalize mt-0.5">
                            {user?.role === 'ROLE_ADMIN'
                                ? 'Admin'
                                : user?.role === 'ROLE_DEPARTMENT'
                                    ? (user?.departmentName || 'Department')
                                    : 'Employee'}
                        </p>
                    </div>
                    <Activity size={12} className="text-white opacity-40 animate-pulse" />
                </Link>
            </div>

            <div className="px-4 py-2 flex-1 overflow-y-auto relative custom-scrollbar">
                <div className="text-[11px] font-bold text-white/40 mb-4 ml-4 capitalize tracking-widest">Main menu</div>
                <nav className="space-y-1">
                    {getLinks().map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group relative ${isActive
                                    ? 'text-white bg-white/10 font-bold shadow-lg shadow-black/20'
                                    : 'text-white/60 hover:text-white hover:bg-white/5'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <link.icon size={18} className={`${isActive ? 'text-white' : 'text-white/40 group-hover:text-white'}`} />
                                    <span className="text-sm font-bold tracking-tight">{link.name}</span>
                                    {isActive && (
                                        <motion.div
                                            layoutId="active-pill"
                                            className="absolute right-2 w-1.5 h-6 bg-white/30 rounded-full"
                                        />
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>
            </div>

            {/* Logout Section */}
            <div className="p-4 mt-auto">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-2 px-3 py-4 text-white/40 hover:text-white hover:bg-white/5 transition-all text-xs font-bold border-t border-white/5"
                >
                    <LogOut size={16} />
                    <span className="capitalize">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
