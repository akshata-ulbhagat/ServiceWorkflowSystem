import React, { useEffect, useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import {
    Users, ShieldCheck, UserX, Activity,
    Search, RefreshCw, Shield, ArrowRight,
    Building2, UserCheck, Hash, Mail, Phone, Lock
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const AdminDashboard = () => {
    const { user: currentUser } = useContext(AuthContext);
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [roleFilter, setRoleFilter] = useState('ALL');
    const [isSyncing, setIsSyncing] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => { fetchUsers(); }, []);

    useEffect(() => {
        const filtered = users.filter(user => {
            const matchesSearch =
                user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                user.email.toLowerCase().includes(searchTerm.toLowerCase());
            const matchesRole = roleFilter === 'ALL' || user.role === roleFilter || user.role === `ROLE_${roleFilter}`;
            return matchesSearch && matchesRole;
        });
        setFilteredUsers(filtered);
    }, [searchTerm, roleFilter, users]);

    const fetchUsers = async () => {
        setIsSyncing(true);
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data);
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.response?.data || 'Could not update users';
            toast.error(errorMessage);
        } finally {
            setIsSyncing(false);
        }
    };

    const toggleBlockUser = async (user) => {
        const load = toast.loading(`${user.active ? 'Blocking' : 'Unblocking'} ${user.name}...`);
        try {
            if (user.active) {
                await api.put(`/admin/users/${user.id}/block`);
            } else {
                await api.put(`/admin/users/${user.id}/unblock`);
            }
            await fetchUsers();
            toast.success(`User ${user.active ? 'blocked' : 'unblocked'} successfully`, { id: load });
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.response?.data || 'Something went wrong';
            toast.error(errorMessage, { id: load });
        }
    };

    const isUsersView = location.pathname.includes('/users');
    const isDashboardView = location.pathname.includes('/dashboard');

    const stats = {
        total: users.filter(u => !u.role?.includes('ADMIN')).length,
        employees: users.filter(u => u.role === 'EMPLOYEE' || u.role === 'ROLE_EMPLOYEE').length,
        depts: users.filter(u => u.role === 'DEPARTMENT' || u.role === 'ROLE_DEPARTMENT').length,
        active: users.filter(u => u.active && !u.role?.includes('ADMIN')).length,
        blocked: users.filter(u => !u.active && !u.role?.includes('ADMIN')).length,
    };

    const growthData = users.slice(-7).map((u, i) => ({
        name: `Day ${7 - i}`,
        users: i + 3,
    }));

    const departments = users.filter(u => u.role === 'DEPARTMENT' || u.role === 'ROLE_DEPARTMENT');
    const recentUsers = [...users].reverse().slice(0, 6);

    const statCards = [
        { label: 'Total Users', value: stats.total, icon: Users, desc: 'Registered users', color: 'text-[#0b1437]' },
        { label: 'Employees', value: stats.employees, icon: UserCheck, desc: 'Regular users', color: 'text-[#05cd99]' },
        { label: 'Departments', value: stats.depts, icon: Building2, desc: 'Service units', color: 'text-[#ffa000]' },
        { label: 'Active Now', value: stats.active, icon: Activity, desc: 'Users currently active', color: 'text-[#00f2fe]' },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="pb-10 lg:px-4"
        >
            <header className="flex flex-col md:flex-row md:items-center justify-between py-10 gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-[#1b2559] tracking-tight mb-1 capitalize">
                        {isUsersView ? 'User List' : 'Admin Dashboard'}
                    </h1>
                    <p className="text-sm font-medium text-[#8f9bba]">
                        Manage users and permissions
                    </p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={fetchUsers}
                        className="p-4 bg-white border border-[#e9edf7] rounded-2xl text-[#a3aed0] hover:text-[#0b1437] transition-all shadow-sm"
                    >
                        <RefreshCw size={20} className={isSyncing ? 'animate-spin' : ''} />
                    </button>
                    {!isUsersView && (
                        <button
                            onClick={() => navigate('/admin/users')}
                            className="bg-[#0b1437] text-white px-8 py-4 rounded-2xl text-xs font-bold flex items-center gap-3 shadow-xl shadow-[#0b1437]/20 transition-all active:scale-95"
                        >
                            <ShieldCheck size={18} />
                            Manage Users
                        </button>
                    )}
                </div>
            </header>

            {isDashboardView && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                    {/* Admin Flagship Hero - Premium Dark Theme */}
                    <div className="lg:col-span-12 md:col-span-2 bg-[#0b1437] p-10 rounded-[3rem] shadow-2xl shadow-black/30 relative overflow-hidden group flex flex-col md:flex-row justify-between min-h-[350px] mb-2">
                        {/* Mesh Gradients */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -mr-64 -mt-64 transition-transform group-hover:scale-110 duration-1000" />
                        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-[100px] -ml-40 -mb-40" />

                        <div className="relative z-10 flex flex-col justify-between h-full py-4">
                            <div>
                                <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.3em] mb-4">Systems Administration</p>
                                <h3 className="text-5xl font-bold text-white tracking-tight mb-6">Central Directive Hub</h3>
                                <p className="text-white/40 text-[13px] max-w-lg leading-relaxed font-medium">
                                    Oversee organizational integrity, manage user access permissions across all tiers, and monitor global registration metrics in real-time.
                                </p>
                            </div>

                            <div className="flex gap-4 mt-12">
                                <button
                                    onClick={() => navigate('/admin/users')}
                                    className="bg-white hover:bg-[#f4f7fe] text-[#0b1437] px-10 py-5 rounded-2xl text-[11px] font-bold shadow-2xl active:scale-95 transition-all flex items-center gap-3"
                                >
                                    <ShieldCheck size={18} />
                                    Security Protocols
                                </button>
                                <button
                                    onClick={fetchUsers}
                                    className="px-8 bg-white/5 hover:bg-white/10 text-white py-5 rounded-2xl text-[11px] font-bold border border-white/10 backdrop-blur-md transition-all active:scale-95 flex items-center gap-3"
                                >
                                    <RefreshCw size={16} className={isSyncing ? 'animate-spin' : ''} />
                                    Synchronize
                                </button>
                            </div>
                        </div>

                        <div className="relative z-10 grid grid-cols-2 gap-6 mt-12 md:mt-0">
                            {[
                                { label: 'Total Personnel', value: stats.total, icon: Users },
                                { label: 'Operational Units', value: stats.depts, icon: Building2 },
                                { label: 'Active Sessions', value: stats.active, icon: Activity },
                                { label: 'Restricted Access', value: stats.blocked, icon: UserX }
                            ].map((s, i) => (
                                <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] min-w-[180px] flex flex-col justify-center items-center text-center group/card hover:bg-white/10 transition-all duration-500 hover:-translate-y-1">
                                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4 text-white/80">
                                        <s.icon size={22} />
                                    </div>
                                    <h4 className="text-3xl font-bold text-white tracking-tighter">{s.value}</h4>
                                    <p className="text-[9px] font-bold text-white/30 uppercase tracking-[0.2em] mt-2">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Operational Chart - Command Style */}
                    <div className="lg:col-span-8 premium-card p-10 relative overflow-hidden group min-h-[450px]">
                        <header className="flex items-center justify-between mb-10">
                            <div>
                                <h3 className="text-sm font-bold text-[#1b2559] capitalize mb-1">User Registration</h3>
                                <p className="text-[10px] font-medium text-[#8f9bba] capitalize">New users over time</p>
                            </div>
                            <Activity size={18} className="text-[#a3aed0] opacity-20" />
                        </header>

                        <div className="h-[280px] w-full mt-6">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={growthData}>
                                    <defs>
                                        <linearGradient id="adminGrad" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0b1437" stopOpacity={0.1} />
                                            <stop offset="95%" stopColor="#0b1437" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" stroke="#e9edf7" tick={{ fontSize: 9, fontWeight: 700, fill: '#a3aed0' }} axisLine={false} tickLine={false} />
                                    <YAxis hide />
                                    <Tooltip
                                        contentStyle={{ background: '#fff', border: '1px solid #e9edf7', borderRadius: '16px', fontSize: '10px', fontWeight: '700', color: '#1b2559' }}
                                        itemStyle={{ color: '#0b1437' }}
                                    />
                                    <Area
                                        type="monotone"
                                        dataKey="users"
                                        stroke="#0b1437"
                                        strokeWidth={3}
                                        fill="url(#adminGrad)"
                                        dot={{ r: 4, fill: '#fff', strokeWidth: 2, stroke: '#0b1437' }}
                                        activeDot={{ r: 6, strokeWidth: 0, fill: '#ee5d50' }}
                                        animationDuration={2000}
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Operational Units Strip */}
                    <div className="lg:col-span-4 bg-white p-10 rounded-[2.5rem] border border-[#e9edf7] shadow-sm flex flex-col justify-between overflow-hidden relative">
                        <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none group-hover:rotate-12 transition-transform text-[#0b1437]">
                            <Shield size={180} />
                        </div>
                        <header className="mb-8 relative z-10">
                            <h3 className="text-sm font-bold text-[#1b2559] capitalize mb-1">Departments</h3>
                            <p className="text-[10px] font-medium text-[#8f9bba] capitalize">{departments.length} units active</p>
                        </header>

                        <div className="space-y-6 relative z-10">
                            {departments.slice(0, 5).map((d) => (
                                <div key={d.id} className="flex items-center gap-4 group cursor-pointer">
                                    <div className="w-12 h-12 rounded-xl bg-[#f4f7fe] border border-[#e9edf7] flex items-center justify-center text-[#a3aed0] group-hover:text-white group-hover:border-[#0b1437] group-hover:bg-[#0b1437] transition-all font-bold text-xs shadow-sm">
                                        {(d.departmentName || d.name).charAt(0)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[12px] font-bold text-[#1b2559] truncate tracking-tight">{d.departmentName || d.name}</p>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="w-12 h-1 bg-[#f4f7fe] rounded-full overflow-hidden">
                                                <div className={`h-full ${d.active ? 'bg-[#05cd99]' : 'bg-[#ee5d50]'} w-[80%]`} />
                                            </div>
                                            <span className="text-[9px] text-[#8f9bba] font-bold capitalize">{d.active ? 'Status: Active' : 'Blocked'}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button onClick={() => navigate('/admin/users')} className="mt-10 w-full py-5 bg-[#f4f7fe] border border-[#e9edf7] rounded-2xl text-[10px] font-bold text-[#0b1437] capitalize hover:bg-[#0b1437] hover:text-white transition-all shadow-sm">
                            View all users <ArrowRight size={14} className="inline ml-2" />
                        </button>
                    </div>

                    {/* Personnel Pipeline (Bottom Wide) */}
                    <div className="lg:col-span-12 md:col-span-2 bg-white rounded-[3rem] border border-[#e9edf7] shadow-sm overflow-hidden mt-4">
                        <header className="px-10 py-10 border-b border-[#e9edf7] flex justify-between items-center bg-[#f4f7fe]/30">
                            <div>
                                <h3 className="text-sm font-bold text-[#1b2559] capitalize mb-1">Recent user updates</h3>
                                <p className="text-[10px] font-medium text-[#8f9bba] capitalize">Latest activity from users</p>
                            </div>
                            <Activity size={20} className="text-[#0b1437] animate-pulse opacity-50" />
                        </header>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-[#e9edf7] divide-x divide-y border-t border-transparent">
                            {recentUsers.map((u) => (
                                <div key={u.id} className="p-10 hover:bg-[#f4f7fe]/50 transition-all group cursor-pointer">
                                    <div className="flex items-center gap-7">
                                        <div className="w-16 h-16 rounded-[2rem] bg-[#f4f7fe] border border-[#e9edf7] flex items-center justify-center text-[#0b1437] group-hover:scale-110 transition-all relative">
                                            {u.name.charAt(0)}
                                            <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${u.active ? 'bg-[#05cd99]' : 'bg-[#ee5d50]'}`} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start mb-2">
                                                <p className="text-xs font-bold text-[#1b2559] tracking-tight truncate pr-4">{u.name}</p>
                                                <span className="text-[10px] font-bold text-[#a3aed0]">#{u.id}</span>
                                            </div>
                                            <p className="text-[11px] text-[#8f9bba] font-medium truncate mb-4">{u.email}</p>
                                            <div className="flex items-center justify-between pt-4 border-t border-[#e9edf7]">
                                                <span className={`text-[8px] font-bold px-3 py-1 rounded-md capitalize border ${u.active ? 'text-[#05cd99] border-[#05cd99]/20 bg-[#05cd99]/5' : 'text-[#ee5d50] border-[#ee5d50]/20 bg-[#ee5d50]/5'}`}>{u.active ? 'Active' : 'Blocked'}</span>
                                                <ShieldCheck size={14} className="text-[#a3aed0] opacity-30" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {isUsersView && (
                <div className="space-y-8">
                    {/* Terminal Filters */}
                    <div className="flex bg-white p-2 border border-[#e9edf7] rounded-[2rem] shadow-sm w-fit">
                        {['ALL', 'EMPLOYEE', 'DEPARTMENT', 'ADMIN'].map(role => (
                            <button
                                key={role}
                                onClick={() => setRoleFilter(role)}
                                className={`px-10 py-4 rounded-2xl text-[10px] font-bold capitalize transition-all ${roleFilter === role
                                    ? 'bg-[#0b1437] text-white shadow-lg shadow-[#0b1437]/20'
                                    : 'text-[#a3aed0] hover:text-[#1b2559] hover:bg-[#f4f7fe]'}`}
                            >
                                {role.toLowerCase()}
                            </button>
                        ))}
                    </div>

                    {/* Bento Directive Table */}
                    <div className="bg-white rounded-[3rem] border border-[#e9edf7] shadow-sm overflow-hidden min-h-[600px]">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#f4f7fe]/50 text-[#a3aed0] border-b border-[#e9edf7] text-[10px] font-bold tracking-widest">
                                    <th className="px-10 py-8">User</th>
                                    <th className="px-10 py-8">Role</th>
                                    <th className="px-10 py-8">Email / Phone</th>
                                    <th className="px-10 py-8">Status</th>
                                    <th className="px-10 py-8 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e9edf7]">
                                {filteredUsers.map((u) => (
                                    <tr key={u.id} className="hover:bg-[#f4f7fe]/50 transition-colors group">
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-[1.5rem] bg-[#f4f7fe] border border-[#e9edf7] text-[#0b1437] flex items-center justify-center font-bold text-xs group-hover:bg-[#0b1437] group-hover:text-white transition-all shadow-sm">
                                                    {u.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-[#1b2559] leading-none mb-2 tracking-tight">{u.name}</p>
                                                    <p className="text-[10px] text-[#a3aed0] font-bold capitalize">User ID #{u.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <span className={`text-[9px] font-bold px-4 py-2 rounded-lg capitalize border
                                                ${u.role?.includes('ADMIN') ? 'text-[#0b1437] bg-[#0b1437]/5 border-[#0b1437]/20'
                                                    : u.role?.includes('DEPARTMENT') ? 'text-[#05cd99] bg-[#05cd99]/5 border-[#05cd99]/20'
                                                        : 'text-[#8f9bba] bg-[#f4f7fe] border-[#e9edf7]'}`}>
                                                {u.role === 'ROLE_ADMIN' ? 'Admin' : u.role === 'ROLE_DEPARTMENT' ? 'Department' : 'Employee'}
                                            </span>
                                        </td>
                                        <td className="px-10 py-8">
                                            <p className="text-xs font-bold text-[#1b2559] mb-1 tracking-tight">{u.email}</p>
                                            <p className="text-[10px] text-[#a3aed0] font-bold">{u.mobile || 'No phone linked'}</p>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-2 h-2 rounded-full ${u.active ? 'bg-[#05cd99]' : 'bg-[#ee5d50]'}`} />
                                                <span className={`text-[10px] font-bold capitalize ${u.active ? 'text-[#05cd99]' : 'text-[#ee5d50]'}`}>
                                                    {u.active ? 'Active' : 'Blocked'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            {!u.role?.includes('ADMIN') ? (
                                                <button
                                                    onClick={(e) => { e.stopPropagation(); toggleBlockUser(u); }}
                                                    className={`px-8 py-3.5 rounded-2xl text-[9px] font-bold capitalize transition-all shadow-sm
                                                        ${u.active ? 'bg-[#ee5d50]/10 text-[#ee5d50] border border-[#ee5d50]/20 hover:bg-[#ee5d50] hover:text-white'
                                                            : 'bg-[#05cd99]/10 text-[#05cd99] border border-[#05cd99]/20 hover:bg-[#05cd99] hover:text-white'}`}
                                                >
                                                    {u.active ? 'Block user' : 'Unblock user'}
                                                </button>
                                            ) : (
                                                <div className="flex justify-end pr-8">
                                                    <Lock size={16} className="text-[#a3aed0] opacity-10" />
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </motion.div>
    );
};

export default AdminDashboard;
