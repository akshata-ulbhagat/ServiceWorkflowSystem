import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft, Shield, Activity, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../services/api';
import { toast } from 'react-hot-toast';

const ForgotPassword = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMessage('');
        const t = toast.loading('Searching...');
        try {
            const response = await api.post('/auth/forgot-password', { email });
            setMessage(response.data.message);
            toast.success('Check your email!', { id: t });
            // In this demo, we auto-redirect to reset password page for convenience
            setTimeout(() => {
                navigate(`/reset-password?email=${encodeURIComponent(email)}`);
            }, 2500);
        } catch (err) {
            const msg = err.response?.data?.message || 'We could not find that email.';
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
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-[460px] bg-white rounded-[2.5rem] shadow-xl border border-[#e9edf7] overflow-hidden relative z-10"
            >
                {/* Header Profile Icon */}
                <div className="pt-12 pb-5 text-center px-10">
                    <div className="w-20 h-20 bg-[#f4f7fe] border border-[#e9edf7] rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-sm group hover:scale-110 hover:border-[#0b1437] hover:bg-[#0b1437] transition-all">
                        <Lock size={36} className="text-[#0b1437] group-hover:text-white transition-colors" />
                    </div>
                    <h1 className="text-3xl font-bold text-[#1b2559] mb-2 tracking-tight capitalize">Forgot password</h1>
                    <p className="text-sm font-medium text-[#8f9bba]">Enter your email to reset</p>
                </div>

                <div className="px-12 pb-10">
                    <p className="text-sm font-medium text-[#8f9bba] mb-10 text-center leading-relaxed">
                        Enter your email address below and we'll send you a link to reset your password.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div className="space-y-3">
                            <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1">Email address</label>
                            <div className="relative group/input">
                                <Mail size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/30 group-focus-within/input:text-[#0b1437] transition-colors" />
                                <input
                                    type="email"
                                    required
                                    className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-2xl py-5 px-14 text-sm text-[#1b2559] placeholder-[#a3aed0]/30 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold"
                                    placeholder="email@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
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
                            {loading ? 'Sending...' : 'Reset password'}
                            {!loading && <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />}
                        </button>
                    </form>
                </div>

                <div className="pb-12 text-center px-10 border-t border-[#e9edf7] pt-8 bg-[#f4f7fe]/50">
                    <p className="text-[11px] font-medium text-[#8f9bba] flex items-center justify-center gap-3">
                        <ArrowLeft size={16} className="opacity-50" />
                        Remember your password?{' '}
                        <Link to="/login" className="text-[#0b1437] hover:text-[#1b2559] font-bold transition-colors">
                            Back to login
                        </Link>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;
