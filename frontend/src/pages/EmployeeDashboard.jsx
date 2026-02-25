import React, { useState, useEffect, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import {
    Plus, Activity, RefreshCw, Send, Clock, CheckCircle2,
    Zap, AlertCircle, MessageSquare, List, LayoutDashboard
} from 'lucide-react';
import RequestDetailsModal from '../components/RequestDetailsModal';
import { PieChart, Pie, Cell, ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

const EmployeeDashboard = () => {
    const [services, setServices] = useState([]);
    const [myRequests, setMyRequests] = useState([]);
    const [selectedService, setSelectedService] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('LOW');
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { user } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        fetchServices();
        fetchMyRequests();
    }, [location.pathname]);

    const fetchServices = async () => {
        try {
            const res = await api.get('/employee/services');
            setServices(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const fetchMyRequests = async () => {
        try {
            const res = await api.get('/employee/requests');
            const sorted = res.data.sort((a, b) => b.id - a.id);
            setMyRequests(sorted);
        } catch (err) {
            console.error('Failed to refresh history', err);
        }
    };

    const handleCreateRequest = async (e) => {
        e.preventDefault();
        if (!selectedService) {
            toast.error('Please select a service');
            return;
        }

        const subToast = toast.loading('Submitting request...');
        try {
            await api.post(`/employee/requests?serviceId=${selectedService}`, { description, priority });
            setDescription('');
            setSelectedService('');
            await fetchMyRequests();
            toast.success('Request submitted successfully', { id: subToast });
            navigate('/employee/requests');
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.response?.data || 'Submission failed';
            toast.error(errorMessage, { id: subToast });
        }
    };

    const isCreateView = location.pathname.includes('/create-request');
    const isHistoryView = location.pathname.includes('/requests');
    const isDashboardView = location.pathname.includes('/dashboard');

    const stats = {
        total: myRequests.length,
        completed: myRequests.filter(r => r.status === 'COMPLETED').length,
        pending: myRequests.filter(r => r.status === 'CREATED' || r.status === 'ACCEPTED').length,
        rejected: myRequests.filter(r => r.status === 'REJECTED').length,
    };

    const chartData = [
        { name: 'Completed', value: stats.completed, color: '#05cd99' },
        { name: 'Pending', value: stats.pending, color: '#0b1437' },
        { name: 'Rejected', value: stats.rejected, color: '#e91e63' }
    ].filter(d => d.value > 0);


    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="pb-10 lg:px-4"
        >
            <header className="flex flex-col md:flex-row md:items-center justify-between py-10 gap-6">
                <div>
                    <h1 className="text-3xl font-bold text-[#1b2559] tracking-tight mb-1 capitalize">
                        {isCreateView ? 'New request' : isHistoryView ? 'My requests' : 'Dashboard'}
                    </h1>
                    <p className="text-sm font-medium text-[#8f9bba]">
                        Track your work and requests
                    </p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={fetchMyRequests}
                        className="p-4 bg-white hover:bg-[#f4f7fe] border border-[#e9edf7] rounded-2xl text-[#a3aed0] transition-all shadow-sm"
                    >
                        <RefreshCw size={20} />
                    </button>
                    {!isCreateView && (
                        <button
                            onClick={() => navigate('/employee/create-request')}
                            className="bg-[#0b1437] hover:bg-[#0b1437] text-white px-8 py-4 rounded-2xl text-xs font-bold flex items-center gap-3 shadow-xl shadow-[#0b1437]/20 transition-all active:scale-95"
                        >
                            <Plus size={18} />
                            New request
                        </button>
                    )}
                </div>
            </header>

            {isDashboardView && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                    {/* Overall Progress Gauge (Top Left) */}
                    <div className="lg:col-span-4 premium-card p-8 flex flex-col items-center justify-center relative overflow-hidden group min-h-[350px]">
                        <div className="absolute top-6 left-8 text-[10px] font-bold text-[#a3aed0] capitalize tracking-wide">Work Progress</div>
                        <div className="w-full h-52 relative">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={[{ value: stats.completed }, { value: stats.total - stats.completed || 1 }]}
                                        cx="50%"
                                        cy="80%"
                                        startAngle={180}
                                        endAngle={0}
                                        innerRadius={70}
                                        outerRadius={95}
                                        paddingAngle={0}
                                        dataKey="value"
                                    >
                                        <Cell fill="#05cd99" stroke="none" />
                                        <Cell fill="#f4f7fe" stroke="none" />
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div className="absolute inset-0 flex flex-col items-center justify-center pt-10">
                                <h3 className="text-5xl font-extrabold text-[#1b2559] tracking-tighter">{Math.round((stats.completed / (stats.total || 1)) * 100)}%</h3>
                                <p className="text-[10px] font-bold text-[#a3aed0] capitalize mt-1">Resolution Rate</p>
                            </div>
                        </div>
                        <div className="mt-6 flex gap-8 w-full px-4">
                            <div className="flex-1 text-center">
                                <p className="text-2xl font-bold text-[#05cd99]">{stats.completed}</p>
                                <p className="text-[10px] font-bold text-[#a3aed0] capitalize mt-1">Resolved</p>
                            </div>
                            <div className="flex-1 text-center border-l border-[#e9edf7]">
                                <p className="text-2xl font-bold text-[#1b2559]">{stats.pending}</p>
                                <p className="text-[10px] font-bold text-[#a3aed0] capitalize mt-1">In Queue</p>
                            </div>
                        </div>
                    </div>

                    {/* Expanded Hero Status (Right) */}
                    <div className="lg:col-span-8 bg-[#0b1437] p-10 rounded-[2.5rem] shadow-2xl shadow-black/20 relative overflow-hidden group flex flex-col justify-between min-h-[350px]">
                        {/* Mesh Gradients / Decorative Elements */}
                        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-[100px] -mr-40 -mt-40 transition-transform group-hover:scale-110 duration-1000" />
                        <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/5 rounded-full blur-[80px] -ml-20 -mb-20" />

                        <header className="relative z-10 flex justify-between items-start">
                            <div>
                                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-2">Workspace Overview</p>
                                <h3 className="text-4xl font-bold text-white tracking-tight">Active Request Hub</h3>
                                <p className="text-white/40 text-xs mt-2 font-medium">Monitoring your career success and request status.</p>
                            </div>
                            <div className="w-16 h-16 bg-white/5 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10">
                                <Zap className="text-white" size={28} />
                            </div>
                        </header>

                        <div className="relative z-10 flex items-center gap-12 py-6">
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-[2rem] bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-all duration-500">
                                    <Send size={32} className="text-white" />
                                </div>
                                <div>
                                    <p className="text-6xl font-bold text-white tracking-tighter">{stats.pending}</p>
                                    <p className="text-[11px] font-bold text-white/50 uppercase tracking-wider mt-1">Pending Requests</p>
                                </div>
                            </div>
                            <div className="h-16 w-px bg-white/10 hidden md:block" />
                            <div className="hidden md:block">
                                <p className="text-[11px] font-bold text-white/50 uppercase tracking-wider mb-2">Current Active Rate</p>
                                <div className="flex items-center gap-2">
                                    <div className="w-32 h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-white w-3/4 rounded-full" />
                                    </div>
                                    <span className="text-sm font-bold text-white">75%</span>
                                </div>
                            </div>
                        </div>

                        <div className="relative z-10 flex gap-4">
                            <button
                                onClick={() => navigate('/employee/create-request')}
                                className="flex-1 bg-white hover:bg-[#f4f7fe] text-[#0b1437] py-5 rounded-[1.5rem] text-sm font-bold shadow-xl active:scale-95 transition-all flex items-center justify-center gap-3"
                            >
                                <Plus size={20} />
                                Create request
                            </button>
                            <button
                                onClick={() => navigate('/employee/requests')}
                                className="px-8 bg-white/5 hover:bg-white/10 text-white py-5 rounded-[1.5rem] text-sm font-bold border border-white/5 backdrop-blur-md transition-all active:scale-95"
                            >
                                View History
                            </button>
                        </div>
                    </div>

                    {/* Recent Timeline (Bottom Wide) */}
                    <div className="lg:col-span-12 bg-white rounded-[2.5rem] border border-[#e9edf7] shadow-sm overflow-hidden mt-4">
                        <header className="px-10 py-8 border-b border-[#e9edf7] flex justify-between items-center bg-[#f4f7fe]/30">
                            <div>
                                <h3 className="text-sm font-bold text-[#1b2559] capitalize">Recent requests</h3>
                                <p className="text-[10px] font-medium text-[#8f9bba]">Track your latest requests here</p>
                            </div>
                            <button onClick={() => navigate('/employee/requests')} className="text-[10px] font-bold text-[#0b1437] hover:underline px-4 py-2 bg-[#f4f7fe] rounded-lg">View all</button>
                        </header>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-x divide-y divide-[#e9edf7]">
                            {myRequests.slice(0, 6).map((req) => (
                                <div
                                    key={req.id}
                                    className="p-8 hover:bg-[#f4f7fe]/50 transition-all group cursor-pointer"
                                    onClick={() => { setSelectedRequest(req); setIsModalOpen(true); }}
                                >
                                    <div className="flex items-center gap-6">
                                        <div className="w-14 h-14 rounded-2xl bg-[#f4f7fe] border border-[#e9edf7] flex items-center justify-center text-[#0b1437] group-hover:scale-105 transition-all relative">
                                            {req.service?.name?.charAt(0) || 'S'}
                                            <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${req.status === 'COMPLETED' ? 'bg-[#05cd99]' : req.status === 'REJECTED' ? 'bg-[#ee5d50]' : 'bg-[#0b1437]'}`} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start mb-1">
                                                <p className="text-xs font-bold text-[#1b2559] tracking-tight truncate pr-2">{req.service?.name}</p>
                                                <span className="text-[9px] font-bold text-[#a3aed0]">#{req.id}</span>
                                            </div>
                                            <p className="text-[10px] text-[#8f9bba] font-medium line-clamp-1 mb-3">{req.description}</p>
                                            <div className="flex items-center justify-between">
                                                <span className={`text-[8px] font-bold px-3 py-1 rounded-md capitalize border ${req.status === 'COMPLETED' ? 'text-[#05cd99] border-[#05cd99]/20 bg-[#05cd99]/5' : req.status === 'REJECTED' ? 'text-[#ee5d50] border-[#ee5d50]/20 bg-[#ee5d50]/5' : 'text-[#0b1437] border-[#0b1437]/20 bg-[#0b1437]/5'}`}>{req.status.toLowerCase()}</span>
                                                <div className="flex -space-x-1 opacity-20">
                                                    {[1, 2].map(i => <div key={i} className="w-4 h-4 rounded-full border border-white bg-[#a3aed0]" />)}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {isCreateView && (
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-[2.5rem] border border-[#e9edf7] shadow-sm p-12">
                        <header className="mb-10 text-center">
                            <h2 className="text-2xl font-bold text-[#1b2559] tracking-tight mb-2">Create new request</h2>
                            <p className="text-[#8f9bba] text-[10px] font-medium tracking-wide">Fill in the details below to submit your request</p>
                        </header>

                        <form onSubmit={handleCreateRequest} className="space-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1">Select service</label>
                                    <select
                                        required
                                        className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-2xl py-5 px-6 text-sm font-bold text-[#1b2559] focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all appearance-none"
                                        value={selectedService}
                                        onChange={(e) => setSelectedService(e.target.value)}
                                    >
                                        <option value="" className="bg-white">Choose a service</option>
                                        {services.map((s) => (
                                            <option key={s.id} value={s.id} className="bg-white">
                                                {s.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1">Priority</label>
                                    <div className="flex gap-3">
                                        {['LOW', 'MEDIUM', 'HIGH'].map((p) => (
                                            <button
                                                key={p}
                                                type="button"
                                                onClick={() => setPriority(p)}
                                                className={`flex-1 py-5 rounded-2xl text-[10px] font-bold capitalize border transition-all ${priority === p ? 'bg-[#0b1437] border-[#0b1437] text-white shadow-lg shadow-[#0b1437]/20' : 'bg-[#f4f7fe] border-[#e9edf7] text-[#8f9bba] hover:bg-[#e9edf7]'}`}
                                            >
                                                {p.toLowerCase()}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="md:col-span-2 space-y-3">
                                    <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1">Description</label>
                                    <textarea
                                        required
                                        className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-[2rem] py-8 px-8 text-sm font-bold text-[#1b2559] focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all min-h-[180px] placeholder-[#a3aed0]/30"
                                        placeholder="Describe what you need help with..."
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-center pt-4">
                                <button type="submit" className="bg-[#0b1437] text-white px-12 py-5 rounded-2xl text-xs font-bold shadow-xl shadow-[#0b1437]/20 active:scale-95 transition-all hover:translate-y-[-2px]">
                                    Submit Request
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isHistoryView && (
                <div className="space-y-8">
                    <div className="bg-white rounded-[2.5rem] border border-[#e9edf7] shadow-sm overflow-hidden min-h-[600px]">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#f4f7fe]/50 text-[#a3aed0] border-b border-[#e9edf7] text-[10px] font-bold tracking-widest">
                                    <th className="px-10 py-8">#</th>
                                    <th className="px-10 py-8">Service</th>
                                    <th className="px-10 py-8 text-center">Status</th>
                                    <th className="px-10 py-8 text-right">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e9edf7]">
                                {myRequests.map((req) => (
                                    <tr
                                        key={req.id}
                                        className="hover:bg-[#f4f7fe]/50 transition-colors group cursor-pointer"
                                        onClick={() => { setSelectedRequest(req); setIsModalOpen(true); }}
                                    >
                                        <td className="px-10 py-8">
                                            <span className="text-xs font-bold text-[#0b1437] tracking-tighter">#{req.id}</span>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-2xl bg-[#f4f7fe] text-[#0b1437] flex items-center justify-center font-bold text-xs group-hover:bg-[#0b1437] group-hover:text-white border border-[#e9edf7] transition-all">
                                                    {req.service?.name?.charAt(0) || 'S'}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-[#1b2559] leading-none mb-2 tracking-tight">{req.service?.name}</p>
                                                    <p className="text-[10px] text-[#8f9bba] font-medium truncate max-w-xs">{req.description}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-center">
                                            <span className={`text-[10px] font-bold px-4 py-2 rounded-xl border capitalize
                                                ${req.status === 'COMPLETED' ? 'text-[#05cd99] bg-[#05cd99]/5 border-[#05cd99]/20'
                                                    : req.status === 'REJECTED' ? 'text-[#ee5d50] bg-[#ee5d50]/5 border-[#ee5d50]/20'
                                                        : 'text-[#0b1437] bg-[#0b1437]/5 border-[#0b1437]/20'}`}>
                                                {req.status?.toLowerCase() || '—'}
                                            </span>
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            <span className="text-[10px] font-medium text-[#8f9bba]">{req.createdAt ? new Date(req.createdAt).toLocaleDateString() : '---'}</span>
                                        </td>
                                    </tr>
                                ))}
                                {myRequests.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="py-20 text-center text-[10px] font-bold text-[#a3aed0] opacity-30 tracking-widest">No activity records found</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            <AnimatePresence>
                {isModalOpen && (
                    <RequestDetailsModal
                        request={selectedRequest}
                        onClose={() => setIsModalOpen(false)}
                        currentUser={user}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default EmployeeDashboard;
