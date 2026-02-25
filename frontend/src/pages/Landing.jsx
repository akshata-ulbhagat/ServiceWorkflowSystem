import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, ShieldCheck, Sparkles, Box, Activity, Layers, Rocket, Globe, Target, LayoutDashboard } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Landing = () => {
    const { user } = useContext(AuthContext);

    const getDashboardPath = () => {
        if (!user) return '/login';
        if (user.role === 'ROLE_ADMIN') return '/admin/dashboard';
        if (user.role === 'ROLE_DEPARTMENT') return '/department/dashboard';
        return '/employee/dashboard';
    };

    const fadeIn = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
    };

    return (
        <div className="min-h-screen bg-[#f4f7fe] text-[#1b2559] selection:bg-[#0b1437]/10 overflow-x-hidden font-sans scroll-smooth flex flex-col">

            {/* Architectural Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-15%] right-[-5%] w-[45%] h-[45%] bg-[#0b1437]/[0.03] rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] left-[-5%] w-[40%] h-[40%] bg-[#0b1437]/[0.02] rounded-full blur-[120px]"></div>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#0b1437 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }}></div>
            </div>

            {/* Elegant Header */}
            <nav className="sticky top-0 w-full z-50 border-b border-white/10 bg-[#0b1437]/90 backdrop-blur-xl shadow-2xl">
                <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-[#0b1437] flex items-center justify-center shadow-lg shadow-[#0b1437]/20">
                            <Box className="text-white w-5 h-5" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white capitalize">Orderflow</span>
                    </div>

                    <div className="flex items-center gap-8 relative z-[60]">
                        {!user ? (
                            <>
                                <Link to="/login" className="text-sm font-bold text-white/70 hover:text-white transition-all cursor-pointer capitalize">Log in</Link>
                                <Link to="/register" className="px-8 py-3.5 bg-[#0b1437] text-white text-sm font-bold rounded-2xl hover:bg-[#1b2559] transition-all active:scale-95 shadow-xl shadow-[#0b1437]/10 cursor-pointer capitalize">
                                    Get started
                                </Link>
                            </>
                        ) : (
                            <Link to={getDashboardPath()} className="px-8 py-3.5 bg-white/10 backdrop-blur-md text-white border border-white/20 text-sm font-bold rounded-2xl hover:bg-white/20 transition-all active:scale-95 shadow-xl cursor-pointer capitalize flex items-center gap-2">
                                <LayoutDashboard size={16} />
                                Dashboard
                            </Link>
                        )}
                    </div>
                </div>
            </nav>

            {/* Authority Hero */}
            <main className="relative z-10 flex-1">
                <section className="flex flex-col items-center justify-center px-6 pt-32 pb-24 text-center max-w-6xl mx-auto">
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        variants={fadeIn}
                        className="space-y-12"
                    >
                        <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#e9edf7] bg-white text-[#8f9bba] text-[10px] font-bold capitalize shadow-sm">
                            <Sparkles size={14} className="text-[#ffa000]" />
                            A smarter way to work
                        </div>

                        <h1 className="text-7xl md:text-9xl font-extrabold tracking-tight leading-[0.85] text-[#1b2559]">
                            Streamline <br />
                            <span className="text-[#0b1437]/10">Everything.</span>
                        </h1>

                        <p className="max-w-2xl mx-auto text-[#8f9bba] text-lg md:text-xl leading-relaxed font-medium">
                            A simple way to manage your business.
                            Create requests, track progress, and grow your team with ease.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8 relative z-30">
                            {!user ? (
                                <>
                                    <Link to="/register" className="w-full sm:w-auto px-14 py-5 bg-[#0b1437] hover:bg-[#1b2559] text-white font-bold text-sm rounded-2xl transition-all shadow-2xl shadow-[#0b1437]/20 flex items-center justify-center gap-4 active:scale-95 cursor-pointer capitalize">
                                        Get started
                                        <ArrowRight size={18} />
                                    </Link>
                                    <Link to="/login" className="w-full sm:w-auto px-14 py-5 bg-white border border-[#e9edf7] rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-4 shadow-sm hover:bg-[#f4f7fe] text-[#1b2559] active:scale-95 cursor-pointer capitalize">
                                        <Activity size={18} className="text-[#0b1437]" />
                                        Sign in
                                    </Link>
                                </>
                            ) : (
                                <Link to={getDashboardPath()} className="w-full sm:w-auto px-20 py-5 bg-[#0b1437] hover:bg-[#1b2559] text-white font-bold text-sm rounded-2xl transition-all shadow-2xl shadow-[#0b1437]/20 flex items-center justify-center gap-4 active:scale-95 cursor-pointer capitalize">
                                    <LayoutDashboard size={20} />
                                    Go to Dashboard
                                    <ArrowRight size={18} />
                                </Link>
                            )}
                        </div>
                    </motion.div>
                </section>

                {/* Feature Architecture */}
                <section className="max-w-7xl mx-auto px-6 md:px-10 pb-32">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            {
                                title: "Fast & reliable",
                                desc: "Submit and track service requests in seconds, no delays.",
                                icon: Zap,
                                color: "#ffa000"
                            },
                            {
                                title: "Secure access",
                                desc: "Your data is protected with enterprise-grade security.",
                                icon: ShieldCheck,
                                color: "#05cd99"
                            },
                            {
                                title: "Clear overview",
                                desc: "A clean, easy-to-use interface for managing all your requests.",
                                icon: Layers,
                                color: "#0b1437"
                            }
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-12 bg-white border border-[#e9edf7] rounded-[3rem] group hover:border-[#0b1437]/30 transition-all cursor-default shadow-sm hover:shadow-xl hover:-translate-y-2"
                            >
                                <div className={`w-16 h-16 rounded-[1.5rem] bg-[#f4f7fe] flex items-center justify-center mb-8 border border-[#e9edf7] group-hover:bg-[#0b1437] group-hover:text-white transition-all duration-500`}>
                                    <item.icon className="transition-all duration-500" style={{ color: item.color }} size={28} />
                                </div>
                                <h3 className="text-2xl font-bold text-[#1b2559] mb-4 capitalize tracking-tight">{item.title}</h3>
                                <p className="text-[#8f9bba] text-sm font-medium leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* Features Section */}
                <section className="max-w-7xl mx-auto px-6 md:px-10 py-32 border-t border-[#e9edf7]">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-4xl md:text-5xl font-extrabold text-[#1b2559] tracking-tight leading-none mb-12">
                                Built for <br />
                                <span className="text-[#a3aed0]">Every team.</span>
                            </h2>
                            <div className="space-y-10">
                                {[
                                    { t: "Easy to deploy", d: "Set up your services with just a few clicks — no technical skills required.", i: Rocket, c: "#0b1437" },
                                    { t: "Always available", d: "Reliable, always-on platform your whole team can depend on.", i: Globe, c: "#05cd99" },
                                    { t: "Live monitoring", d: "Track every request and update in real time from your dashboard.", i: Target, c: "#ee5d50" }
                                ].map((step, idx) => (
                                    <div key={idx} className="flex gap-8 items-start">
                                        <div className="w-14 h-14 rounded-2xl bg-[#f4f7fe] flex-shrink-0 flex items-center justify-center border border-[#e9edf7] group">
                                            <step.i size={24} style={{ color: step.c }} />
                                        </div>
                                        <div>
                                            <h4 className="text-[#1b2559] font-bold text-lg capitalize">{step.t}</h4>
                                            <p className="text-[#8f9bba] text-sm mt-2 font-medium leading-relaxed max-w-sm">{step.d}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-[4/5] rounded-[4rem] bg-white border border-[#e9edf7] flex items-center justify-center p-12 overflow-hidden shadow-sm">
                                <Activity className="text-[#0b1437] w-full h-full opacity-[0.03] animate-pulse" />
                                <div className="absolute inset-0 flex items-center justify-center p-10">
                                    <div className="w-full p-12 bg-[#f4f7fe] rounded-[3.5rem] border border-[#e9edf7] shadow-lg">
                                        <div className="flex items-center gap-4 mb-8">
                                            <div className="w-2.5 h-2.5 rounded-full bg-[#05cd99] shadow-[0_0_12px_rgba(5,205,153,0.4)]"></div>
                                            <span className="text-xs font-bold text-[#8f9bba] capitalize">All systems online</span>
                                        </div>
                                        <div className="space-y-6">
                                            <div className="h-2.5 w-full bg-white rounded-full overflow-hidden">
                                                <div className="h-full w-[80%] bg-[#0b1437] rounded-full shadow-[0_0_15px_rgba(67,24,255,0.2)]"></div>
                                            </div>
                                            <h3 className="text-4xl font-extrabold text-[#1b2559] tracking-tight">99.9% Uptime</h3>
                                            <p className="text-sm font-bold text-[#0b1437] capitalize">Everything is running perfectly</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Micro Footer */}
            <footer className="py-20 border-t border-[#e9edf7] bg-white px-6 md:px-10">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 text-sm font-bold text-[#8f9bba]">
                    <div className="flex items-center gap-12">
                        <span className="text-[#1b2559] cursor-default capitalize font-bold tracking-tight">&copy; 2026 Orderflow corp</span>
                        <a href="#" className="hover:text-[#0b1437] transition-colors capitalize">Privacy</a>
                        <a href="#" className="hover:text-[#0b1437] transition-colors capitalize">Compliance</a>
                    </div>
                    <div className="flex items-center gap-4 px-6 py-3 bg-[#f4f7fe] rounded-full border border-[#e9edf7]">
                        <div className="w-2 h-2 bg-[#05cd99] rounded-full shadow-[0_0_8px_rgba(5,205,153,0.3)]"></div>
                        <span className="text-[#1b2559]/70 font-bold capitalize">All systems functional</span>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
