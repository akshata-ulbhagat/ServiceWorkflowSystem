import React, { useEffect, useState, useContext } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import {
    Search, Plus, ListFilter, RefreshCw, Send, CheckCircle2,
    AlertCircle, Clock, MoreHorizontal, MessageSquare,
    Briefcase, Activity, ArrowRight, Hash, Building2,
    Shield, Settings, XCircle, Zap
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import RequestDetailsModal from '../components/RequestDetailsModal';

const DepartmentDashboard = () => {
    const [requests, setRequests] = useState([]);
    const [services, setServices] = useState([]);
    const [newServiceName, setNewServiceName] = useState('');
    const [newServiceDesc, setNewServiceDesc] = useState('');
    const [selectedRequest, setSelectedRequest] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { user } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();

    useEffect(() => {
        fetchData();
    }, [location.pathname]);

    const fetchData = async () => {
        try {
            const [reqRes, svcRes] = await Promise.all([
                api.get('/department/requests'),
                api.get('/department/services')
            ]);
            setRequests(reqRes.data.sort((a, b) => b.id - a.id));
            setServices(svcRes.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleCreateService = async (e) => {
        e.preventDefault();
        const load = toast.loading('Creating service...');
        try {
            await api.post('/department/services', {
                name: newServiceName,
                description: newServiceDesc
            });
            setNewServiceName('');
            setNewServiceDesc('');
            await fetchData();
            toast.success('Service created successfully', { id: load });
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.response?.data || 'Failed to create service';
            toast.error(errorMessage, { id: load });
        }
    };

    const handleStatusUpdate = async (id, status) => {
        try {
            let resolution = null;
            if (status === 'REJECTED' || status === 'COMPLETED') {
                resolution = prompt(`Enter ${status.toLowerCase()} reason/notes:`);
                if (resolution === null) return;
            }

            const load = toast.loading(`Updating status to ${status}...`);
            const queryParam = (resolution !== null) ? `&resolution=${encodeURIComponent(resolution)}` : '';
            await api.put(`/department/requests/${id}/status?status=${status}${queryParam}`);
            await fetchData();
            toast.success(`Request marked as ${status}`, { id: load });
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.response?.data || 'Failed to update status';
            toast.error(errorMessage);
        }
    };

    const isServicesView = location.pathname.includes('/services');
    const isRequestsView = location.pathname.includes('/requests');
    const isDashboardView = location.pathname.includes('/dashboard');

    const stats = {
        total: requests.length,
        pending: requests.filter(r => r.status === 'CREATED').length,
        accepted: requests.filter(r => r.status === 'ACCEPTED').length,
        completed: requests.filter(r => r.status === 'COMPLETED').length,
        services: services.length
    };

    const chartData = [
        { name: 'Completed', value: stats.completed, color: '#05cd99' },
        { name: 'Active', value: stats.accepted, color: '#0b1437' },
        { name: 'Pending', value: stats.pending, color: '#ffa000' }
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
                        {isServicesView ? 'Services' : isRequestsView ? 'Requests' : 'Dashboard'}
                    </h1>
                    <p className="text-sm font-medium text-[#8f9bba]">
                        Manage your team and services
                    </p>
                </div>
                <div className="flex gap-4">
                    <button
                        onClick={fetchData}
                        className="p-4 bg-white hover:bg-[#f4f7fe] border border-[#e9edf7] rounded-2xl text-[#a3aed0] transition-all shadow-sm"
                    >
                        <RefreshCw size={20} />
                    </button>
                    {!isServicesView && (
                        <button
                            onClick={() => navigate('/department/services')}
                            className="bg-[#0b1437] hover:bg-[#0b1437] text-white px-8 py-4 rounded-2xl text-xs font-bold flex items-center gap-3 shadow-xl shadow-[#0b1437]/20 transition-all active:scale-95"
                        >
                            <Settings size={18} />
                            Create service
                        </button>
                    )}
                </div>
            </header>

            {isDashboardView && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                    {/* Metrics Strip */}
                    {/* Expanded Control Hero - Premium Dark Theme */}
                    <div className="lg:col-span-12 md:col-span-2 bg-[#0b1437] p-10 rounded-[2.5rem] shadow-2xl shadow-black/20 relative overflow-hidden group flex flex-col md:flex-row justify-between min-h-[300px] mb-2">
                        {/* Soft Background Accents */}
                        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-[100px] -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-1000" />
                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-[80px] -ml-32 -mb-32" />

                        <div className="relative z-10 flex flex-col justify-between h-full py-2">
                            <div>
                                <p className="text-[10px] font-bold text-white/40 uppercase tracking-[0.2em] mb-3">Department Command</p>
                                <h3 className="text-4xl font-bold text-white tracking-tight mb-4">Operations Control Center</h3>
                                <p className="text-white/40 text-xs max-w-md leading-relaxed">
                                    Manage incoming service requests, monitor team performance, and initialize new organizational modules.
                                </p>
                            </div>

                            <div className="flex gap-4 mt-8">
                                <button
                                    onClick={() => navigate('/department/requests')}
                                    className="bg-white hover:bg-[#f4f7fe] text-[#0b1437] px-8 py-4 rounded-2xl text-[10px] font-bold shadow-xl active:scale-95 transition-all flex items-center gap-3"
                                >
                                    <ListFilter size={16} />
                                    Active Queue
                                </button>
                                <button
                                    onClick={() => navigate('/department/services')}
                                    className="px-8 bg-white/5 hover:bg-white/10 text-white py-4 rounded-2xl text-[10px] font-bold border border-white/10 backdrop-blur-md transition-all active:scale-95"
                                >
                                    Service Modules
                                </button>
                            </div>
                        </div>

                        <div className="relative z-10 grid grid-cols-2 gap-6 mt-10 md:mt-0">
                            {[
                                { label: 'In Queue', value: stats.pending, icon: Clock, color: 'text-white' },
                                { label: 'Active', value: stats.accepted, icon: Zap, color: 'text-white' },
                                { label: 'Resolved', value: stats.completed, icon: CheckCircle2, color: 'text-white' },
                                { label: 'Modules', value: stats.services, icon: Briefcase, color: 'text-white' }
                            ].map((s, i) => (
                                <div key={i} className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-3xl min-w-[140px] flex flex-col justify-center items-center text-center group/card hover:bg-white/10 transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-3 text-white italic">
                                        <s.icon size={18} />
                                    </div>
                                    <h4 className="text-2xl font-bold text-white tracking-tighter">{s.value}</h4>
                                    <p className="text-[8px] font-bold text-white/30 uppercase tracking-widest mt-1">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Operational Progress (Center Large) */}
                    <div className="lg:col-span-7 premium-card p-10 relative overflow-hidden group min-h-[450px]">
                        <header className="flex items-center justify-between mb-10">
                            <div>
                                <h3 className="text-sm font-bold text-[#1b2559] capitalize">Recent activity</h3>
                                <p className="text-[10px] font-medium text-[#8f9bba]">Track what has happened lately</p>
                            </div>
                            <div className="p-3 bg-[#f4f7fe] rounded-xl border border-[#e9edf7]">
                                <Activity size={18} className="text-[#a3aed0] opacity-50" />
                            </div>
                        </header>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-8">
                            <div className="h-[250px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={chartData}
                                            innerRadius={60}
                                            outerRadius={90}
                                            paddingAngle={8}
                                            dataKey="value"
                                        >
                                            {chartData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                            ))}
                                        </Pie>
                                        <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e9edf7', borderRadius: '12px', fontSize: '10px' }} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="flex flex-col justify-center space-y-8">
                                {chartData.map((item) => (
                                    <div key={item.name} className="flex items-center justify-between group">
                                        <div className="flex items-center gap-4">
                                            <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                                            <span className="text-xs font-bold text-[#8f9bba] capitalize">{item.name}</span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="text-sm font-bold text-[#1b2559]">{item.value}</span>
                                            <div className="w-24 h-1.5 bg-[#f4f7fe] rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${(item.value / (stats.total || 1)) * 100}%` }}
                                                    className="h-full"
                                                    style={{ backgroundColor: item.color }}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Service Management Hub (Side) */}
                    <div className="lg:col-span-5 premium-card p-8 flex flex-col justify-between gap-6">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-[#f4f7fe] border border-[#e9edf7] flex items-center justify-center">
                                <Briefcase size={20} className="text-[#0b1437]" />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-[#a3aed0] capitalize">Total Services</p>
                                <h2 className="text-3xl font-bold text-[#1b2559] tracking-tight">{stats.services}</h2>
                            </div>
                        </div>
                        <p className="text-[10px] font-medium text-[#8f9bba]">Services currently available to employees</p>
                        <button
                            onClick={() => navigate('/department/services')}
                            className="w-full bg-[#f4f7fe] border border-[#e9edf7] text-[#0b1437] py-4 rounded-2xl text-[10px] font-bold capitalize hover:bg-[#0b1437] hover:text-white transition-all duration-200"
                        >
                            Manage services
                        </button>
                    </div>

                    {/* Command Queue Timeline (Bottom Wide) */}
                    <div className="lg:col-span-12 md:col-span-2 bg-white rounded-[3rem] border border-[#e9edf7] shadow-sm overflow-hidden min-h-[600px] mt-8">
                        <header className="px-10 py-10 border-b border-[#e9edf7] flex justify-between items-center bg-[#f4f7fe]/30">
                            <div>
                                <h3 className="text-sm font-bold text-[#1b2559] capitalize mb-1">Incoming Requests</h3>
                                <p className="text-[10px] font-medium text-[#8f9bba] capitalize">List of all requests sent to your department</p>
                            </div>
                            <Activity size={20} className="text-[#0b1437] animate-pulse opacity-50" />
                        </header>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 divide-[#e9edf7] border-t border-transparent divide-x divide-y">
                            {requests.slice(0, 6).map((req) => (
                                <div
                                    key={req.id}
                                    className="p-10 hover:bg-[#f4f7fe]/50 transition-all group cursor-pointer"
                                    onClick={() => { setSelectedRequest(req); setIsModalOpen(true); }}
                                >
                                    <div className="flex items-center gap-7">
                                        <div className="w-16 h-16 rounded-[2rem] bg-[#f4f7fe] border border-[#e9edf7] flex items-center justify-center text-[#0b1437] group-hover:scale-110 transition-all relative">
                                            {req.employee?.name?.charAt(0) || 'U'}
                                            <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-white ${req.status === 'COMPLETED' ? 'bg-[#05cd99]' : req.status === 'REJECTED' ? 'bg-[#ee5d50]' : 'bg-[#0b1437]'}`} />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-start mb-2">
                                                <p className="text-xs font-bold text-[#1b2559] tracking-tight truncate pr-4">{req.service?.name}</p>
                                                <span className="text-[10px] font-bold text-[#a3aed0]">#{req.id}</span>
                                            </div>
                                            <p className="text-[11px] text-[#8f9bba] font-medium line-clamp-1">Request from: {req.employee?.name}</p>
                                            <div className="flex items-center justify-between pt-4 border-t border-[#e9edf7]">
                                                <span className={`text-[8px] font-bold px-3 py-1 rounded-md capitalize border ${req.status === 'COMPLETED' ? 'text-[#05cd99] border-[#05cd99]/20 bg-[#05cd99]/5' : 'text-[#0b1437] border-[#0b1437]/20 bg-[#0b1437]/5'}`}>{req.status.toLowerCase()}</span>
                                                <MoreHorizontal size={16} className="text-[#a3aed0] opacity-30" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}



            {isServicesView && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Create Service Bento */}
                    <div className="lg:col-span-1 bg-white border border-[#e9edf7] shadow-sm p-10 rounded-[2.5rem]">
                        <header className="mb-10">
                            <h2 className="text-2xl font-bold text-[#1b2559] tracking-tight mb-2 capitalize">Add Service</h2>
                            <p className="text-[10px] text-[#8f9bba] font-medium leading-relaxed capitalize">Create a new service for your department</p>
                        </header>

                        <form onSubmit={handleCreateService} className="space-y-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1">Service name</label>
                                <input
                                    type="text"
                                    placeholder="e.g. IT Support, HR Inquiry..."
                                    className="block w-full bg-[#f4f7fe] border border-[#e9edf7] text-[#1b2559] rounded-2xl py-5 px-6 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold text-sm placeholder-[#a3aed0]/30"
                                    value={newServiceName}
                                    onChange={(e) => setNewServiceName(e.target.value)}
                                    required
                                />
                            </div>
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1">Description</label>
                                <textarea
                                    placeholder="Service description..."
                                    className="block w-full bg-[#f4f7fe] border border-[#e9edf7] text-[#1b2559] rounded-[2rem] py-8 px-8 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all min-h-[180px] font-bold text-sm placeholder-[#a3aed0]/30 leading-relaxed"
                                    value={newServiceDesc}
                                    onChange={(e) => setNewServiceDesc(e.target.value)}
                                />
                            </div>
                            <button type="submit" className="w-full bg-[#0b1437] text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-[#0b1437]/20 active:scale-95 capitalize text-xs flex items-center justify-center gap-3 group">
                                <Plus size={18} className="group-hover:rotate-90 transition-transform" /> Initialize service
                            </button>
                        </form>
                    </div>

                    {/* Active Services Bento */}
                    <div className="lg:col-span-2 bg-white border border-[#e9edf7] shadow-sm p-10 rounded-[2.5rem]">
                        <header className="flex items-center justify-between mb-10">
                            <div>
                                <h2 className="text-2xl font-bold text-[#1b2559] tracking-tight capitalize">Active modules</h2>
                                <p className="text-[10px] text-[#8f9bba] font-medium mt-1 capitalize">System inventory management</p>
                            </div>
                            <div className="w-12 h-12 bg-[#f4f7fe] rounded-2xl flex items-center justify-center text-[#0b1437] border border-[#e9edf7]">
                                <Building2 size={24} />
                            </div>
                        </header>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {services.map(s => (
                                <div key={s.id} className="p-8 bg-[#f4f7fe]/30 border border-[#e9edf7] rounded-[2.5rem] hover:border-[#0b1437]/30 hover:bg-white hover:shadow-xl transition-all group relative overflow-hidden">
                                    <div className="flex flex-col h-full justify-between relative z-10">
                                        <div className="mb-8">
                                            <div className="flex items-center justify-between mb-4">
                                                <p className="text-lg font-bold text-[#1b2559] tracking-tight">{s?.name}</p>
                                                <span className="text-[10px] font-bold text-[#0b1437]">ID: {s.id}</span>
                                            </div>
                                            <p className="text-[11px] text-[#8f9bba] font-medium leading-relaxed line-clamp-3">{s?.description || 'No system documentation available for this module.'}</p>
                                        </div>
                                        <div className="flex items-center justify-between pt-4 border-t border-[#e9edf7]">
                                            <span className="text-[9px] font-bold text-[#05cd99] capitalize flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-[#05cd99] animate-pulse" />
                                                Operational
                                            </span>
                                            <div className="w-8 h-8 rounded-xl bg-white border border-[#e9edf7] flex items-center justify-center text-[#a3aed0] group-hover:text-[#0b1437] group-hover:border-[#0b1437] transition-all shadow-sm">
                                                <ArrowRight size={14} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}


            {isRequestsView && (
                <div className="space-y-8">
                    {/* Bento Table */}
                    <div className="bg-white rounded-[3rem] border border-[#e9edf7] shadow-sm overflow-hidden min-h-[600px]">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#f4f7fe]/50 text-[#a3aed0] border-b border-[#e9edf7] text-[10px] font-bold tracking-widest">
                                    <th className="px-10 py-8">Employee</th>
                                    <th className="px-10 py-8">Service / Details</th>
                                    <th className="px-10 py-8 text-center">Priority</th>
                                    <th className="px-10 py-8 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#e9edf7]">
                                {requests.map((req) => (
                                    <tr
                                        key={req.id}
                                        className="hover:bg-[#f4f7fe]/50 transition-colors group cursor-pointer"
                                        onClick={() => { setSelectedRequest(req); setIsModalOpen(true); }}
                                    >
                                        <td className="px-10 py-8">
                                            <div className="flex items-center gap-5">
                                                <div className="w-12 h-12 rounded-2xl bg-[#f4f7fe] border border-[#e9edf7] shadow-sm flex items-center justify-center text-[11px] font-bold text-[#0b1437] group-hover:bg-[#0b1437] group-hover:text-white transition-all">
                                                    {req.employee?.name?.charAt(0)}
                                                </div>
                                                <div>
                                                    <p className="text-sm font-bold text-[#1b2559] tracking-tight leading-none mb-2">{req.employee?.name}</p>
                                                    <p className="text-[10px] text-[#a3aed0] font-medium capitalize">Employee</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8">
                                            <p className="text-sm font-bold text-[#1b2559] tracking-tight leading-none mb-2">{req.service?.name}</p>
                                            <p className="text-[10px] text-[#8f9bba] font-medium truncate max-w-xs">{req.description}</p>
                                        </td>
                                        <td className="px-10 py-8">
                                            <div className="flex justify-center">
                                                <span className={`text-[9px] font-bold px-4 py-2 rounded-lg capitalize border
                                                    ${req.priority === 'HIGH' ? 'text-[#ee5d50] bg-[#ee5d50]/5 border-[#ee5d50]/20' : 'text-[#8f9bba] bg-[#f4f7fe] border-[#e9edf7]'}`}>
                                                    {req.priority?.toLowerCase() || '—'}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="px-10 py-8 text-right">
                                            <div className="flex justify-end gap-3" onClick={(e) => e.stopPropagation()}>
                                                {req.status === 'CREATED' ? (
                                                    <>
                                                        <button
                                                            onClick={() => handleStatusUpdate(req.id, 'ACCEPTED')}
                                                            className="px-5 py-3 bg-[#0b1437]/10 text-[#0b1437] rounded-xl hover:bg-[#0b1437] hover:text-white transition-all shadow-sm text-[10px] font-bold capitalize border border-[#0b1437]/20"
                                                        >
                                                            Accept
                                                        </button>
                                                        <button
                                                            onClick={() => handleStatusUpdate(req.id, 'REJECTED')}
                                                            className="p-3 bg-[#ee5d50]/10 text-[#ee5d50] rounded-xl hover:bg-[#ee5d50] hover:text-white transition-all shadow-sm border border-[#ee5d50]/20"
                                                        >
                                                            <XCircle size={16} />
                                                        </button>
                                                    </>
                                                ) : req.status === 'ACCEPTED' ? (
                                                    <button
                                                        onClick={() => handleStatusUpdate(req.id, 'COMPLETED')}
                                                        className="px-6 py-3 bg-[#05cd99] text-white rounded-xl text-[10px] font-bold capitalize shadow-lg shadow-[#05cd99]/20 active:scale-95 transition-all hover:scale-105"
                                                    >
                                                        Complete
                                                    </button>
                                                ) : (
                                                    <span className={`text-[9px] font-bold px-4 py-2 rounded-lg capitalize border ${req.status === 'COMPLETED' ? 'text-[#05cd99] border-[#05cd99]/20 bg-[#05cd99]/5' : 'text-[#8f9bba] border-[#e9edf7] bg-[#f4f7fe]'}`}>{req.status?.toLowerCase() || '—'}</span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                                {requests.length === 0 && (
                                    <tr>
                                        <td colSpan="4" className="py-20 text-center text-[10px] font-bold text-[#a3aed0] opacity-30 tracking-widest">No request logs found</td>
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

export default DepartmentDashboard;
