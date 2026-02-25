import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Lock, Mail, User, Phone, Briefcase, Activity, ArrowRight, Box, Sparkles, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';

const Register = () => {
    const [formData, setFormData] = useState({
        name: '',
        departmentName: '',
        email: '',
        mobile: '',
        password: '',
        role: 'EMPLOYEE'
    });
    const [error, setError] = useState('');
    const { register, user: authenticatedUser, loading } = useContext(AuthContext);
    const navigate = useNavigate();

    // We no longer auto-redirect here to allow users to see the registration screen even if session exists.

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        const t = toast.loading('Establishing Account...');
        try {
            await register(formData.name, formData.email, formData.mobile, formData.password, formData.role, formData.departmentName);
            toast.success('Registration Successful', { id: t });
            navigate('/login');
        } catch (err) {
            const msg = err.response?.data?.message || 'Verification failed. Please check your information.';
            toast.error(msg, { id: t });
            setError(msg);
        }
    };

    if (loading && !authenticatedUser) return null;

    return (
        <div className="min-h-screen bg-[#0b1437] flex items-center justify-center p-6 relative overflow-hidden font-sans selection:bg-white/10">
            {/* Premium Background Architecture */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(white 0.5px, transparent 0.5px)', backgroundSize: '32px 32px' }}></div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="w-full max-w-[1200px] h-fit lg:h-[850px] bg-white rounded-[4rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row overflow-hidden relative z-10 border border-white/10"
            >
                {/* Left Side: Context Panel */}
                <div className="hidden lg:flex lg:w-[40%] bg-[#0b1437] p-16 flex-col justify-between relative overflow-hidden border-r border-white/5">
                    <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_left,rgba(67,24,255,0.15),transparent)]"></div>

                    <div className="relative z-10">
                        <Link to="/" className="flex items-center gap-4 group">
                            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center border border-white/10 group-hover:bg-white/20 transition-all">
                                <Box className="text-white w-6 h-6" />
                            </div>
                            <span className="text-2xl font-black text-white tracking-tight">Orderflow</span>
                        </Link>
                    </div>

                    <div className="relative z-10 space-y-10">
                        <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-white/10 bg-white/5 text-white/70 text-[10px] font-black uppercase tracking-widest">
                            <UserPlus size={16} className="text-[#05cd99]" />
                            Join the Network
                        </div>
                        <h2 className="text-6xl font-black text-white leading-[1] tracking-tighter">
                            Scale your <br />
                            Potential. <br />
                            <span className="text-white/20">Now.</span>
                        </h2>
                        <p className="text-white/50 text-base font-medium leading-relaxed max-w-sm">
                            Create your professional identity and start managing your operations with global standards.
                        </p>
                    </div>

                    <div className="relative z-10 bg-white/5 backdrop-blur-md p-8 rounded-[2.5rem] border border-white/10">
                        <p className="text-white/70 text-sm font-medium italic leading-relaxed">
                            "The transition to Orderflow increased our operational efficiency by 40%. The onboarding was seamless."
                        </p>
                        <div className="mt-6 flex items-center gap-4">
                            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xs font-bold text-white">JD</div>
                            <div>
                                <p className="text-white font-bold text-xs">James Director</p>
                                <p className="text-white/30 text-[10px] uppercase font-bold tracking-widest">Ops Manager</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Side: Registration Form */}
                <div className="flex-1 p-10 lg:p-16 flex flex-col justify-center bg-white relative overflow-y-auto custom-scrollbar">
                    <div className="max-w-xl mx-auto w-full py-8">
                        <div className="mb-12">
                            <div className="flex items-center gap-3 mb-4">
                                <Sparkles className="text-[#ffa000]" size={20} />
                                <span className="text-[10px] font-black text-[#0b1437]/30 uppercase tracking-[0.2em]">Registration Portal</span>
                            </div>
                            <h1 className="text-4xl font-black text-[#0b1437] tracking-tighter mb-3">Get Started.</h1>
                            <p className="text-[#8f9bba] font-bold text-sm">Join the enterprise and elevate your workflow.</p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1 opacity-70">Full Name</label>
                                    <div className="relative group/input">
                                        <User size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/40 group-focus-within/input:text-[#0b1437] transition-colors" />
                                        <input
                                            name="name"
                                            type="text"
                                            required
                                            className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-3xl py-5 pl-16 pr-6 text-sm text-[#0b1437] placeholder-[#a3aed0]/40 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold"
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1 opacity-70">Phone Number</label>
                                    <div className="relative group/input">
                                        <Phone size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/40 group-focus-within/input:text-[#0b1437] transition-colors" />
                                        <input
                                            name="mobile"
                                            type="text"
                                            className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-3xl py-5 pl-16 pr-6 text-sm text-[#0b1437] placeholder-[#a3aed0]/40 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold"
                                            placeholder="91-XXXXXXXXXX"
                                            value={formData.mobile}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <label className="text-[10px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1 opacity-70">Email Address</label>
                                <div className="relative group/input">
                                    <Mail size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/40 group-focus-within/input:text-[#0b1437] transition-colors" />
                                    <input
                                        name="email"
                                        type="email"
                                        required
                                        className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-3xl py-5 pl-16 pr-6 text-sm text-[#0b1437] placeholder-[#a3aed0]/40 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold"
                                        placeholder="name@company.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1 opacity-70">Password</label>
                                    <div className="relative group/input">
                                        <Lock size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/40 group-focus-within/input:text-[#0b1437] transition-colors" />
                                        <input
                                            name="password"
                                            type="password"
                                            required
                                            className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-3xl py-5 pl-16 pr-6 text-sm text-[#0b1437] placeholder-[#a3aed0]/40 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold"
                                            placeholder="Min. 6 chars"
                                            value={formData.password}
                                            onChange={handleChange}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1 opacity-70">Operational Role</label>
                                    <div className="relative group/input">
                                        <Briefcase size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/40 group-focus-within/input:text-[#0b1437] transition-colors" />
                                        <select
                                            name="role"
                                            className="w-full bg-[#f4f7fe] border border-[#e9edf7] rounded-3xl py-5 pl-16 pr-10 text-sm text-[#0b1437] focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold cursor-pointer appearance-none capitalize"
                                            value={formData.role}
                                            onChange={handleChange}
                                        >
                                            <option value="EMPLOYEE">Individual Employee</option>
                                            <option value="DEPARTMENT">Service Department</option>
                                        </select>
                                        <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-[#a3aed0]/40">
                                            <ArrowRight size={16} className="rotate-90" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <AnimatePresence>
                                {formData.role === 'DEPARTMENT' && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0, y: -20 }}
                                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                                        exit={{ opacity: 0, height: 0, y: -20 }}
                                        className="space-y-3 overflow-hidden"
                                    >
                                        <label className="text-[10px] font-bold text-[#a3aed0] uppercase tracking-widest ml-1 opacity-70">Official Department Name</label>
                                        <div className="relative group/input">
                                            <Activity size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/40 group-focus-within/input:text-[#05cd99] transition-colors" />
                                            <input
                                                name="departmentName"
                                                type="text"
                                                required
                                                className="w-full bg-[#05cd99]/5 border border-[#05cd99]/20 rounded-3xl py-5 pl-16 pr-6 text-sm text-[#0b1437] placeholder-[#05cd99]/30 focus:outline-none focus:ring-4 focus:ring-[#05cd99]/5 focus:border-[#05cd99] transition-all font-black"
                                                placeholder="HR, Technical Ops, Logistics, etc"
                                                value={formData.departmentName}
                                                onChange={handleChange}
                                            />
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>

                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-[10px] text-[#ee5d50] font-black bg-[#ee5d50]/5 p-5 rounded-2xl border border-[#ee5d50]/10 text-center capitalize"
                                >
                                    {error}
                                </motion.div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-[#0b1437] text-white font-black py-6 rounded-3xl shadow-[0_20px_50px_-10px_rgba(11,20,55,0.3)] hover:bg-[#1b2559] active:scale-[0.98] transition-all disabled:opacity-30 disabled:active:scale-100 text-sm mt-4 flex items-center justify-center gap-4 group"
                            >
                                {loading ? 'Processing Registration...' : 'Authorize Account'}
                                {!loading && <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />}
                            </button>
                        </form>

                        <div className="mt-12 text-center pb-8">
                            <p className="text-[12px] font-bold text-[#8f9bba]">
                                Already a member?{' '}
                                <Link to="/login" className="text-[#0b1437] hover:underline underline-offset-4 font-black transition-all">
                                    Login to Access
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
