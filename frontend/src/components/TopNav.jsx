import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Bell, User as UserIcon, LogOut, Activity } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../services/api';
import { formatDistanceToNow } from 'date-fns';

const TopNav = () => {
    const { user, logout } = useContext(AuthContext);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            fetchNotifications();
            fetchUnreadCount();
            const interval = setInterval(() => {
                fetchNotifications();
                fetchUnreadCount();
            }, 30000);
            return () => clearInterval(interval);
        }
    }, [user]);

    const fetchNotifications = async () => {
        try {
            const res = await api.get('/notifications');
            setNotifications(res.data);
        } catch (err) {
            console.error('Failed to fetch notifications', err);
        }
    };

    const fetchUnreadCount = async () => {
        try {
            const res = await api.get('/notifications/unread-count');
            setUnreadCount(res.data);
        } catch (err) {
            console.error('Failed to fetch unread count', err);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleToggleNotifications = async () => {
        const nextState = !isNotificationsOpen;
        setIsNotificationsOpen(nextState);

        // When opening the notifications, mark all as read in the backend
        if (nextState && unreadCount > 0) {
            try {
                await api.put('/notifications/read-all');
                setUnreadCount(0);
                // Also refresh the local notifications list so they appear "seen" if you have visual markers for individual items
                fetchNotifications();
            } catch (err) {
                console.error('Failed to mark notifications as read', err);
            }
        }
    };

    return (
        <header className="flex h-20 w-full items-center justify-between px-8 bg-[#0b1437]/90 backdrop-blur-xl border-b border-white/10 z-20 relative sticky top-0 shadow-2xl">
            {/* Left Section */}
            <div className="flex items-center gap-4">
                <div className="hidden lg:block">
                    <h2 className="text-xl font-bold text-white tracking-tight">Hello, {user?.name?.split(' ')[0] || 'User'}</h2>
                    <p className="text-[10px] text-white/50 font-medium tracking-wide">Welcome back to your hub</p>
                </div>
                <button className="p-2 lg:hidden text-white bg-white/10 rounded-lg shadow-sm border border-white/20">
                    <Activity size={20} />
                </button>
            </div>

            {/* Right: Icon Tray */}
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                    <button
                        onClick={handleToggleNotifications}
                        className="p-2.5 text-white/60 hover:text-white hover:bg-white/10 rounded-xl transition-all relative"
                    >
                        <Bell size={18} />
                        {unreadCount > 0 && <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-[#ee5d50] rounded-full border-2 border-white"></span>}
                    </button>
                </div>

                <AnimatePresence>
                    {isNotificationsOpen && (
                        <>
                            <div className="fixed inset-0 z-40" onClick={() => setIsNotificationsOpen(false)}></div>
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 10 }}
                                className="absolute right-8 mt-[350px] w-80 bg-[#0b1437] border border-white/10 rounded-[2rem] shadow-2xl p-6 z-50"
                            >
                                <h3 className="text-xs font-bold text-white mb-6 px-2">Notifications</h3>
                                <div className="space-y-2 max-h-[350px] overflow-y-auto custom-scrollbar pr-1">
                                    {notifications.slice(0, 5).map((n) => (
                                        <div key={n.id} className="flex gap-3 p-4 rounded-2xl bg-white/5 border border-transparent hover:border-white/10 transition-all">
                                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white flex-shrink-0">
                                                <Bell size={16} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-bold text-white truncate">{n.title}</p>
                                                <p className="text-[10px] text-[#8f9bba] mt-1 line-clamp-2 leading-tight font-medium">{n.message}</p>
                                            </div>
                                        </div>
                                    ))}
                                    {notifications.length === 0 && (
                                        <div className="py-12 text-center">
                                            <p className="text-[10px] font-bold text-white/40 capitalize">No activity yet</p>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </>
                    )}
                </AnimatePresence>
            </div>
        </header>
    );

};

export default TopNav;

