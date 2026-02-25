import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Lock, Mail, CheckCircle, ArrowLeft, Shield, Activity, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { toast } from 'react-hot-toast';

const ResetPassword = () => {
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const emailParam = params.get('email');
        if (emailParam) {
            setEmail(emailParam);
        }
    }, [location]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            toast.error('Passwords do not match');
            setError('Passwords do not match');
            return;
        }

        setLoading(true);
        setError('');
        setMessage('');
        const t = toast.loading('Reseting password...');
        try {
            const response = await api.post('/auth/reset-password', {
                email,
                newPassword
            });
            setMessage(response.data.message);
            toast.success('Done!', { id: t });
            setTimeout(() => {
                navigate('/login');
            }, 3000);
        } catch (err) {
            const msg = err.response?.data?.message || 'Something went wrong. Try again.';
            toast.error(msg, { id: t });
            setError(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#f4f7fe] flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans text-[#1b2559]">
            {/* Soft Background Accents */}
            <div className="absolute top-0 left-0 w-full h-[400px] bg-[#0b1437]/5"></div>
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#0b1437]/10 rounded-full blur-[100px] animate-pulse"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#0b1437]/5 rounded-full blur-[100px]"></div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-[460px] bg-white rounded-[2.5rem] shadow-xl border border-[#e9edf7] overflow-hidden relative z-10"
            >
                {/* Header Profile Icon */}
                <div className="pt-12 pb-5 text-center px-10">
                    <div className="w-20 h-20 bg-[#f4f7fe] border border-[#e9edf7] rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm group transition-all duration-500 hover:scale-110 hover:border-[#0b1437] hover:bg-[#0b1437]">
                        <Activity size={36} className="text-[#0b1437] group-hover:text-white transition-all duration-300" />
                    </div>
                    <h1 className="text-3xl font-bold text-[#1b2559] mb-2 tracking-tight capitalize">Reset password</h1>
                    <p className="text-sm font-medium text-[#8f9bba]">Choose a new password</p>
                </div>

                <div className="px-12 pb-10">
                    <p className="text-sm font-medium text-[#8f9bba] mb-10 text-center leading-relaxed">
                        Enter your new password below to access your account.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1">Email address</label>
                                <div className="relative group/input">
                                    <Mail size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/30" />
                                    <input
                                        type="email"
                                        required
                                        disabled
                                        className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-2xl py-5 px-14 text-sm text-[#a3aed0] font-bold cursor-not-allowed"
                                        placeholder="node@id.flow"
                                        value={email}
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1">New password</label>
                                <div className="relative group/input">
                                    <Lock size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/30 group-focus-within/input:text-[#0b1437] transition-colors" />
                                    <input
                                        type="password"
                                        required
                                        className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-2xl py-5 px-14 text-sm text-[#1b2559] placeholder-[#a3aed0]/30 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold"
                                        placeholder="••••••••"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1">Confirm password</label>
                                <div className="relative group/input">
                                    <Lock size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/30 group-focus-within/input:text-[#0b1437] transition-colors" />
                                    <input
                                        type="password"
                                        required
                                        className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-2xl py-5 px-14 text-sm text-[#1b2559] placeholder-[#a3aed0]/30 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold"
                                        placeholder="••••••••"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {message && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-[10px] text-[#05cd99] font-bold bg-[#05cd99]/5 p-4 rounded-xl border border-[#05cd99]/10 text-center capitalize"
                            >
                                {message}
                            </motion.div>
                        )}

                        {error && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-[10px] text-[#ee5d50] font-bold bg-[#ee5d50]/5 p-4 rounded-xl border border-[#ee5d50]/10 text-center capitalize"
                            >
                                {error}
                            </motion.div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-[#0b1437] text-white font-bold py-6 rounded-2xl shadow-xl shadow-[#0b1437]/20 active:scale-95 transition-all disabled:opacity-30 disabled:active:scale-100 capitalize text-sm flex items-center justify-center gap-4"
                        >
                            {loading ? 'Updating...' : 'Change password'}
                            {!loading && <ArrowRight size={18} />}
                        </button>
                    </form>
                </div>

                <div className="pb-12 text-center px-10 border-t border-[#e9edf7] pt-8 bg-[#f4f7fe]/50">
                    <p className="text-[11px] font-medium text-[#8f9bba]">
                        Remember your password?{' '}
                        <Link to="/login" className="text-[#0b1437] hover:text-[#1b2559] font-bold transition-colors">
                            Login
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default ResetPassword;
