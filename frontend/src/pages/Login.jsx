import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, Activity, ArrowRight, Box, ShieldCheck, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login, user: authenticatedUser, loading } = useContext(AuthContext);
    const navigate = useNavigate();

    // We no longer auto-redirect here to allow users to see the login screen even if session exists,
    // as per user request to always ask for credentials.

    const redirectUser = (u) => {
        if (u.role === 'ROLE_EMPLOYEE') navigate('/employee/dashboard');
        else if (u.role === 'ROLE_DEPARTMENT') navigate('/department/dashboard');
        else if (u.role === 'ROLE_ADMIN') navigate('/admin/dashboard');
        else navigate('/');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const t = toast.loading('Authenticating...');
        try {
            const loggedInUser = await login(email, password);
            toast.success('Access Granted', { id: t });

            if (loggedInUser.role === 'ROLE_EMPLOYEE') navigate('/employee/dashboard', { replace: true });
            else if (loggedInUser.role === 'ROLE_DEPARTMENT') navigate('/department/dashboard', { replace: true });
            else if (loggedInUser.role === 'ROLE_ADMIN') navigate('/admin/dashboard', { replace: true });
            else navigate('/', { replace: true });
        } catch (err) {
            const msg = err.response?.data?.message || 'Invalid credentials. Please verify and try again.';
            toast.error(msg, { id: t });
            setError(msg);
        }
    };

    return (
        <div className="min-h-screen bg-[#0b1437] flex items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-white/10">
            {/* Premium Background Architecture */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(white 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }}></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full max-w-[1100px] h-fit md:h-[700px] bg-white rounded-[3.5rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] flex flex-col md:flex-row overflow-hidden relative z-10 border border-white/10"
            >
                {/* Left Side: Visual/Context Panel */}
                <div className="hidden md:flex md:w-[45%] bg-[#0b1437] p-16 flex-col justify-between relative overflow-hidden border-r border-white/5">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(67,24,255,0.15),transparent)]"></div>

                    <div className="relative z-10">
                        <Link to="/" className="flex items-center gap-4 group">
                            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10 group-hover:bg-white/20 transition-all">
                                <Box className="text-white w-6 h-6" />
                            </div>
                            <span className="text-2xl font-bold text-white tracking-tight">Orderflow</span>
                        </Link>
                    </div>

                    <div className="relative z-10 space-y-8">
                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-white/70 text-[10px] font-bold uppercase tracking-widest">
                            <ShieldCheck size={14} className="text-[#05cd99]" />
                            Secure Access Control
                        </div>
                        <h2 className="text-5xl font-extrabold text-white leading-[1.1] tracking-tight">
                            Efficient <br />
                            Management <br />
                            <span className="text-white/20">Starts Here.</span>
                        </h2>
                        <p className="text-white/50 text-base font-medium leading-relaxed max-w-sm">
                            Access your personalized command center and streamline your workflow with enterprise-grade security.
                        </p>
                    </div>

                    <div className="relative z-10 flex items-center gap-6">
                        <div className="flex -space-x-4">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-10 h-10 rounded-full bg-white/10 border-2 border-[#0b1437] flex items-center justify-center text-[10px] font-bold text-white/40">
                                    {String.fromCharCode(64 + i)}
                                </div>
                            ))}
                        </div>
                        <p className="text-[11px] font-bold text-white/40 uppercase tracking-widest">Trusted by 2k+ Users</p>
                    </div>
                </div>

                {/* Right Side: Login Form */}
                <div className="flex-1 p-10 md:p-20 flex flex-col justify-center bg-white relative">
                    <div className="max-w-md mx-auto w-full">
                        <div className="mb-12">
                            <div className="flex items-center gap-3 mb-4">
                                <Sparkles className="text-[#ffa000]" size={20} />
                                <span className="text-[10px] font-black text-[#0b1437]/30 uppercase tracking-[0.2em]">Auth Portal</span>
                            </div>
                            <h1 className="text-4xl font-black text-[#0b1437] tracking-tight mb-3">Sign In.</h1>
                            <p className="text-[#8f9bba] font-bold text-sm">Enter your credentials to access Orderflow.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="space-y-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1 opacity-70">Email Address</label>
                                    <div className="relative group/input">
                                        <Mail size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/40 group-focus-within/input:text-[#0b1437] transition-colors" />
                                        <input
                                            type="email"
                                            required
                                            disabled={loading}
                                            className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-3xl py-6 px-16 text-sm text-[#0b1437] placeholder-[#a3aed0]/40 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold"
                                            placeholder="name@company.com"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <div className="flex justify-between items-center ml-1">
                                        <label className="text-[10px] font-bold text-[#a3aed0] uppercase tracking-widest opacity-70">Password</label>
                                        <Link to="/forgot-password" size={16} className="text-[10px] font-bold text-[#0b1437] hover:underline underline-offset-4 capitalize transition-all">
                                            Reset Access?
                                        </Link>
                                    </div>
                                    <div className="relative group/input">
                                        <Lock size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/40 group-focus-within/input:text-[#0b1437] transition-colors" />
                                        <input
                                            type="password"
                                            required
                                            disabled={loading}
                                            className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-3xl py-6 px-16 text-sm text-[#0b1437] placeholder-[#a3aed0]/40 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold"
                                            placeholder="••••••••"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <AnimatePresence>
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, scale: 0.95, y: -10 }}
                                        animate={{ opacity: 1, scale: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.95, y: -10 }}
                                        className="text-[10px] text-[#ee5d50] font-bold bg-[#ee5d50]/5 p-5 rounded-2xl border border-[#ee5d50]/10 text-center capitalize"
                                    >
                                        {error}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#0b1437] text-white font-extrabold py-6 rounded-3xl shadow-[0_20px_50px_-10px_rgba(11,20,55,0.3)] hover:bg-[#1b2559] active:scale-[0.98] transition-all disabled:opacity-50 disabled:active:scale-100 text-sm flex items-center justify-center gap-4 group"
                            >
                                {loading ? 'Processing...' : 'Secure Login'}
                                {!loading && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
                            </button>
                        </form>

                        <div className="mt-12 text-center">
                            <p className="text-[12px] font-bold text-[#8f9bba]">
                                New to Orderflow?{' '}
                                <Link to="/register" className="text-[#0b1437] hover:underline underline-offset-4 font-black transition-all">
                                    Create Account
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
