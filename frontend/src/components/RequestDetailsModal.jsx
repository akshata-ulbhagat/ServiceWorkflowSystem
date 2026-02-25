import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Clock, User, CheckCircle2, AlertCircle, MessageSquare, Shield, Activity, Mail, Hash } from 'lucide-react';
import api from '../services/api';
import { formatDistanceToNow } from 'date-fns';
import { toast } from 'react-hot-toast';

const RequestDetailsModal = ({ request, onClose, currentUser }) => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(false);
    const commentsEndRef = useRef(null);

    useEffect(() => {
        if (request) {
            fetchComments();
        }
    }, [request]);

    useEffect(() => {
        scrollToBottom();
    }, [comments]);

    const scrollToBottom = () => {
        commentsEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    const fetchComments = async () => {
        try {
            const res = await api.get(`/comments/${request.id}`);
            setComments(res.data);
        } catch (err) {
            console.error('Failed to fetch comments', err);
        }
    };

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        setLoading(true);
        try {
            const res = await api.post(`/comments/${request.id}`, { content: newComment });
            setComments([...comments, res.data]);
            setNewComment('');
            toast.success('Message sent');
        } catch (err) {
            const errorMessage = err.response?.data?.message || err.response?.data || 'Failed to update';
            toast.error(errorMessage);
        } finally {

            setLoading(false);
        }
    };

    if (!request) return null;

    const priorityColors = {
        LOW: 'bg-[#f4f7fe] text-[#8f9bba] border-[#e9edf7]',
        MEDIUM: 'bg-[#0b1437]/5 text-[#0b1437] border-[#0b1437]/10',
        HIGH: 'bg-[#ffa000]/10 text-[#ffa000] border-[#ffa000]/20',
        URGENT: 'bg-[#ee5d50]/10 text-[#ee5d50] border-[#ee5d50]/20'
    };

    const statusColors = {
        CREATED: 'bg-[#0b1437] text-white border-none shadow-lg shadow-[#0b1437]/20',
        ACCEPTED: 'bg-[#0b1437]/10 text-[#0b1437] border-white/50 backdrop-blur-md',
        COMPLETED: 'bg-[#05cd99] text-white border-none shadow-lg shadow-[#05cd99]/20',
        REJECTED: 'bg-[#ee5d50] text-white border-none shadow-lg shadow-[#ee5d50]/20'
    };

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-10">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 10 }}
                className="relative w-full max-w-5xl bg-white border border-[#e9edf7] rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh]"
            >
                {/* Information Core (Light) */}
                <div className="flex-1 p-10 md:p-14 overflow-y-auto custom-scrollbar">
                    <header className="mb-12">
                        <div className="flex items-center gap-4 mb-10">
                            <div className={`px-5 py-2 rounded-xl text-[10px] font-bold capitalize border shadow-sm ${statusColors[request?.status] || 'bg-[#f4f7fe] text-[#a3aed0] border-[#e9edf7]'}`}>
                                {request?.status?.toLowerCase() || 'Pending'}
                            </div>
                            <div className={`px-5 py-2 rounded-xl text-[10px] font-bold capitalize border shadow-sm ${priorityColors[request?.priority] || 'bg-[#f4f7fe] text-[#a3aed0] border-[#e9edf7]'}`}>
                                {request?.priority?.toLowerCase() || 'Standard'} priority
                            </div>
                            <div className="ml-auto flex items-center gap-3 text-[10px] font-bold text-[#a3aed0] capitalize opacity-60">
                                <Hash size={14} />
                                Ref: {request?.id || '---'}
                            </div>
                        </div>

                        <h2 className="text-3xl font-bold text-[#1b2559] tracking-tight capitalize mb-6 leading-tight">
                            {request.service?.name}
                        </h2>

                        <div className="flex items-center gap-5 py-8 border-t border-[#e9edf7]">
                            <div className="w-14 h-14 rounded-2xl bg-[#f4f7fe] border border-[#e9edf7] flex items-center justify-center text-[#0b1437] shadow-sm">
                                <Shield size={28} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-[#a3aed0] capitalize mb-1">Assigned Department</p>
                                <p className="text-sm font-bold text-[#1b2559] tracking-tight">{request?.department?.departmentName || request?.department?.name || 'Assigned Team'}</p>
                            </div>
                        </div>
                    </header>

                    <div className="space-y-12">
                        <section>
                            <label className="text-[10px] font-bold text-[#a3aed0] capitalize mb-4 block">Description</label>
                            <div className="p-10 bg-[#f4f7fe] border border-[#e9edf7] rounded-[2rem] relative shadow-sm overflow-hidden group">
                                <div className="absolute top-0 right-0 p-6 text-[#0b1437] opacity-10 group-hover:rotate-12 transition-transform">
                                    <MessageSquare size={80} />
                                </div>
                                <p className="text-base text-[#1b2559] leading-relaxed font-bold tracking-tight italic relative z-10">"{request.description}"</p>
                            </div>
                        </section>

                        {request.resolution && (
                            <section className="animate-in fade-in slide-in-from-top-4 duration-700">
                                <label className="text-[10px] font-bold text-[#05cd99] capitalize mb-4 block">Resolution</label>
                                <div className="p-10 bg-[#05cd99] text-white rounded-[2rem] shadow-xl shadow-[#05cd99]/20">
                                    <p className="text-base leading-relaxed font-bold tracking-tight">{request.resolution}</p>
                                </div>
                            </section>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="p-8 bg-[#f4f7fe] border border-[#e9edf7] rounded-[2rem] shadow-sm">
                                <p className="text-sm text-[#1b2559] font-bold tracking-tight">
                                    {(() => {
                                        try {
                                            const d = request?.createdAt ? new Date(request.createdAt) : null;
                                            return d && !isNaN(d) ? d.toLocaleString() : '---';
                                        } catch { return '---'; }
                                    })()}
                                </p>
                            </div>
                            <div className="p-8 bg-[#f4f7fe] border border-[#e9edf7] rounded-[2rem] shadow-sm">
                                <p className="text-[10px] font-bold text-[#a3aed0] capitalize mb-3">Last Updated</p>
                                <p className="text-sm text-[#1b2559] font-bold tracking-tight">
                                    {(() => {
                                        try {
                                            const d = request?.updatedAt ? new Date(request.updatedAt) : null;
                                            return d && !isNaN(d) ? d.toLocaleString() : '---';
                                        } catch { return '---'; }
                                    })()}
                                </p>
                            </div>
                        </div>

                        <footer>
                            <label className="text-[10px] font-bold text-[#a3aed0] capitalize mb-4 block">Contact Details</label>
                            <div className="flex items-center justify-between p-8 bg-white border border-[#e9edf7] rounded-[2rem] hover:bg-[#f4f7fe] transition-all group shadow-sm">
                                <div className="flex items-center gap-6">
                                    <div className="w-16 h-16 rounded-2xl bg-[#f4f7fe] border border-[#e9edf7] flex items-center justify-center text-[#0b1437] shadow-sm group-hover:bg-[#0b1437] group-hover:text-white transition-all">
                                        <User size={32} />
                                    </div>
                                    <div>
                                        <p className="text-xl font-bold text-[#1b2559] mb-1 tracking-tight capitalize">
                                            {currentUser?.role?.includes('EMPLOYEE')
                                                ? (request?.department?.departmentName || request?.department?.name || 'Department')
                                                : (request?.employee?.name || 'User')}
                                        </p>
                                        <p className="text-[10px] text-[#8f9bba] font-bold opacity-60">
                                            {currentUser?.role?.includes('EMPLOYEE')
                                                ? (request?.department?.email || 'No email contact')
                                                : (request?.employee?.email || 'No email contact')}
                                        </p>
                                    </div>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        const email = currentUser?.role?.includes('EMPLOYEE') ? request?.department?.email : request?.employee?.email;
                                        if (email) {
                                            navigator.clipboard.writeText(email);
                                            toast.success('Email copied');
                                        }
                                    }}
                                    className="p-5 bg-[#f4f7fe] border border-[#e9edf7] text-[#a3aed0] hover:text-[#0b1437] hover:bg-white rounded-2xl transition-all active:scale-95 shadow-sm"
                                >
                                    <Mail size={22} />
                                </button>
                            </div>
                        </footer>
                    </div>
                </div>

                {/* Narrative Layer (Light Sidebar) */}
                <div className="w-full md:w-[450px] flex flex-col bg-[#f4f7fe] border-l border-[#e9edf7]">
                    <header className="p-10 border-b border-[#e9edf7] flex items-center justify-between bg-white/50 backdrop-blur-md">
                        <div>
                            <h3 className="text-sm font-bold text-[#1b2559] capitalize leading-none mb-2">Messages</h3>
                            <p className="text-[10px] font-bold text-[#a3aed0] capitalize opacity-60">Activity History</p>
                        </div>
                        <button
                            onClick={onClose}
                            className="w-12 h-12 flex items-center justify-center text-[#a3aed0] hover:text-[#ee5d50] transition-all bg-white border border-[#e9edf7] rounded-2xl shadow-sm"
                        >
                            <X size={24} />
                        </button>
                    </header>

                    <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scrollbar">
                        {comments.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center opacity-20 py-20 grayscale">
                                <MessageSquare size={64} className="text-[#a3aed0] mb-8" />
                                <p className="text-[10px] font-bold text-[#a3aed0] capitalize tracking-widest">No messages yet</p>
                            </div>
                        ) : (
                            comments.map((comment, i) => {
                                const isMe = comment?.user?.id === currentUser?.id;
                                return (
                                    <div key={comment.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                                        <div className={`max-w-[85%] p-6 rounded-[1.8rem] text-sm shadow-sm ${isMe
                                            ? 'bg-[#0b1437] text-white rounded-br-none shadow-[#0b1437]/20'
                                            : 'bg-white text-[#1b2559] border border-[#e9edf7] rounded-bl-none'
                                            }`}>
                                            <p className="font-bold leading-relaxed tracking-tight">{comment.content}</p>
                                        </div>
                                        <div className="flex items-center gap-4 mt-4 px-2">
                                            {!isMe && (
                                                <span className="text-[9px] font-bold text-[#0b1437] capitalize">{comment?.user?.name || 'Team member'}</span>
                                            )}
                                            <span className="text-[9px] font-bold text-[#a3aed0] capitalize opacity-60">
                                                {(() => {
                                                    try {
                                                        const date = comment?.createdAt ? new Date(comment.createdAt) : null;
                                                        return date && !isNaN(date) ? formatDistanceToNow(date, { addSuffix: true }) : 'just now';
                                                    } catch {
                                                        return 'just now';
                                                    }
                                                })()}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })
                        )}
                        <div ref={commentsEndRef} />
                    </div>

                    <footer className="p-10 bg-white border-t border-[#e9edf7]">
                        <form onSubmit={handleAddComment} className="relative group/form">
                            <input
                                type="text"
                                placeholder="Type a message..."
                                className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-2xl py-6 pl-8 pr-16 text-sm text-[#1b2559] placeholder-[#a3aed0]/50 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold shadow-sm"
                                value={newComment}
                                onChange={(e) => setNewComment(e.target.value)}
                                disabled={loading}
                            />
                            <button
                                type="submit"
                                disabled={loading || !newComment.trim()}
                                className="absolute right-3 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#0b1437] text-white rounded-xl transition-all active:scale-90 disabled:opacity-20 flex items-center justify-center shadow-lg shadow-[#0b1437]/20"
                            >
                                <Send size={20} />
                            </button>
                        </form>
                    </footer>
                </div>
            </motion.div>
        </div>
    );
};

export default RequestDetailsModal;
