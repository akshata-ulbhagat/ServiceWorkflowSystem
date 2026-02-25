import React, { useState, useContext, useEffect, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { User, Mail, Phone, Lock, Save, Camera, Shield, BadgeCheck, Activity, KeyRound, Smartphone, ArrowRight } from 'lucide-react';

const Profile = () => {
    const { user, setUser } = useContext(AuthContext);
    const fileInputRef = useRef(null);

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        mobile: user?.mobile || '',
        password: '',
        confirmPassword: ''
    });
    const [isLoading, setIsLoading] = useState(false);

    const [avatar, setAvatar] = useState(() => {
        return localStorage.getItem(`avatar_${user?.id}`) || null;
    });

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get('/profile');
                setFormData(prev => ({
                    ...prev,
                    name: res.data.name,
                    email: res.data.email,
                    mobile: res.data.mobile || ''
                }));
            } catch (err) {
                console.error('Failed to fetch profile', err);
            }
        };
        fetchProfile();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAvatarChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        if (!file.type.startsWith('image/')) {
            toast.error('Please select an image file.');
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            toast.error('Image must be smaller than 2 MB.');
            return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
            const base64 = ev.target.result;
            setAvatar(base64);
            localStorage.setItem(`avatar_${user?.id}`, base64);
            toast.success('Profile picture updated!');
        };
        reader.readAsDataURL(file);
    };

    const removeAvatar = () => {
        setAvatar(null);
        localStorage.removeItem(`avatar_${user?.id}`);
        toast.success('Profile picture removed.');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password && formData.password !== formData.confirmPassword) {
            toast.error('Passwords do not match.');
            return;
        }

        setIsLoading(true);
        const loadToast = toast.loading('Saving changes...');
        try {
            const updateData = {
                name: formData.name,
                mobile: formData.mobile,
            };
            if (formData.password) {
                updateData.password = formData.password;
            }

            await api.put('/profile', updateData);

            const updatedUser = { ...user, name: formData.name, mobile: formData.mobile };
            if (typeof setUser === 'function') {
                setUser(updatedUser);
                localStorage.setItem('user', JSON.stringify(updatedUser));
            }

            toast.success('Profile saved successfully!', { id: loadToast });
            setFormData(prev => ({ ...prev, password: '', confirmPassword: '' }));
        } catch (err) {
            const msg = err.response?.data?.message || 'Could not save changes. Please try again.';
            toast.error(msg, { id: loadToast });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="pb-16 lg:px-4"
        >
            <header className="flex items-center justify-between py-6">
                <div>
                    <h1 className="text-2xl font-bold text-[#1b2559] tracking-tight mb-0.5 capitalize">Profile Settings</h1>
                    <p className="text-[11px] font-medium text-[#8f9bba]">Manage your account details</p>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Hero Profile Bento - Main Top Area */}
                <div className="lg:col-span-4 bg-white p-8 rounded-[2rem] border border-[#e9edf7] shadow-sm relative overflow-hidden flex flex-col md:flex-row items-center gap-8 group">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#0b1437]/5 rounded-full blur-[80px] -mr-48 -mt-48 transition-transform group-hover:scale-110 duration-1000" />

                    <div className="relative z-10">
                        <div className="relative group/avatar">
                            <div className="w-24 h-24 rounded-[1.8rem] bg-[#f4f7fe] border border-[#e9edf7] shadow-sm flex items-center justify-center overflow-hidden transition-all duration-500 group-hover/avatar:shadow-[#0b1437]/20 group-hover/avatar:scale-105 group-hover/avatar:border-[#0b1437]">
                                {avatar ? (
                                    <img src={avatar} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <div className="flex flex-col items-center">
                                        <span className="text-4xl font-bold text-[#a3aed0]">{user?.name?.charAt(0)?.toUpperCase()}</span>
                                    </div>
                                )}
                            </div>
                            <div className="absolute -bottom-2 -right-2 flex gap-1">
                                <button
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-10 h-10 bg-[#0b1437] text-white rounded-xl shadow-xl flex items-center justify-center transition-all scale-100 active:scale-90 border-2 border-white"
                                    title="Change picture"
                                >
                                    <Camera size={16} />
                                </button>
                                {avatar && (
                                    <button
                                        onClick={removeAvatar}
                                        className="w-10 h-10 bg-[#ee5d50] text-white rounded-xl shadow-xl flex items-center justify-center transition-all scale-100 active:scale-90 border-2 border-white"
                                        title="Remove picture"
                                    >
                                        <Activity size={16} className="rotate-45" />
                                    </button>
                                )}
                            </div>
                            <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
                        </div>
                    </div>

                    <div className="flex-1 text-center md:text-left relative z-10">
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mb-5">
                            <span className="px-5 py-2 bg-[#f4f7fe] text-[#0b1437] text-[9px] font-bold rounded-xl border border-[#e9edf7] capitalize">
                                {user?.role === 'ROLE_ADMIN' ? 'Admin' : user?.role === 'ROLE_DEPARTMENT' ? 'Department' : 'Employee'}
                            </span>
                            {user?.role === 'ROLE_DEPARTMENT' && user?.departmentName && (
                                <span className="px-5 py-2 bg-[#0b1437] text-white text-[9px] font-bold rounded-xl border border-[#0b1437] capitalize">
                                    {user.departmentName}
                                </span>
                            )}
                            <span className="px-5 py-2 bg-[#05cd99]/5 text-[#05cd99] text-[9px] font-bold rounded-xl border border-[#05cd99]/20 flex items-center gap-3 capitalize">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#05cd99] animate-pulse" />
                                Authenticated
                            </span>
                        </div>
                        <h2 className="text-3xl font-bold text-[#1b2559] mb-2 tracking-tight capitalize">{user?.name}</h2>
                        <div className="flex flex-wrap items-center justify-center md:justify-start gap-8 text-[#8f9bba]">
                            <div className="flex items-center gap-3">
                                <Mail size={14} className="text-[#0b1437]" />
                                <span className="text-[11px] font-bold">{user?.email}</span>
                            </div>
                            {user?.mobile && (
                                <div className="flex items-center gap-3">
                                    <Smartphone size={14} className="text-[#0b1437]" />
                                    <span className="text-[11px] font-bold">{user.mobile}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="relative z-10 pr-4 hidden xl:block">
                        <div className="bg-[#f4f7fe] p-6 rounded-[1.8rem] border border-[#e9edf7] flex items-center gap-5 shadow-sm">
                            <div className="w-12 h-12 bg-white border border-[#e9edf7] rounded-xl shadow-sm flex items-center justify-center text-[#0b1437]">
                                <Activity size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] font-bold text-[#a3aed0] capitalize opacity-60">User ID</p>
                                <p className="text-xl font-bold text-[#1b2559] tracking-tight capitalize">#{user?.id?.toString().padStart(5, '0')}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Left Section - Personal Information */}
                <div className="lg:col-span-3 bg-white p-8 rounded-[2rem] border border-[#e9edf7] shadow-sm relative overflow-hidden group">
                    <header className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-lg font-bold text-[#1b2559] capitalize">General Info</h3>
                            <p className="text-[10px] text-[#8f9bba] font-bold capitalize mt-0.5 opacity-60">Update your basic details</p>
                        </div>
                        <div className="w-12 h-12 bg-[#f4f7fe] border border-[#e9edf7] rounded-2xl flex items-center justify-center text-[#a3aed0] transition-all group-hover:bg-[#0b1437] group-hover:text-white group-hover:border-[#0b1437]">
                            <User size={20} />
                        </div>
                    </header>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                        <div className="space-y-4">
                            <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1 opacity-60">Full name</label>
                            <div className="relative group/input">
                                <User size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/30 group-focus-within/input:text-[#0b1437] transition-colors" />
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="block w-full bg-[#f4f7fe] border border-[#e9edf7] text-[#1b2559] rounded-xl py-4 px-12 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold text-xs placeholder-[#a3aed0]/30"
                                    placeholder="Enter your name..."
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1 opacity-60">Email</label>
                            <div className="relative">
                                <Mail size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/30 opacity-50" />
                                <input
                                    type="email"
                                    value={formData.email}
                                    className="block w-full bg-[#f4f7fe]/50 border border-[#e9edf7] text-[#a3aed0] rounded-xl py-4 px-12 cursor-not-allowed font-bold text-xs"
                                    disabled
                                />
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1 opacity-60">Phone number</label>
                            <div className="relative group/input">
                                <Smartphone size={16} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#a3aed0]/30 group-focus-within/input:text-[#0b1437] transition-colors" />
                                <input
                                    type="text"
                                    name="mobile"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    className="block w-full bg-[#f4f7fe] border border-[#e9edf7] text-[#1b2559] rounded-xl py-4 px-12 focus:outline-none focus:ring-4 focus:ring-[#0b1437]/5 focus:border-[#0b1437] transition-all font-bold text-xs placeholder-[#a3aed0]/30"
                                    placeholder="91-XXXXXXXXXX"
                                />
                            </div>
                        </div>

                        <div className="flex items-end pb-1">
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-[#0b1437] text-white font-bold py-4 rounded-xl transition-all shadow-xl shadow-[#0b1437]/20 active:scale-95 capitalize text-[10px] flex items-center justify-center gap-3 disabled:opacity-50 mt-2"
                            >
                                <Save size={16} />
                                {isLoading ? 'Saving...' : 'Save changes'}
                            </button>
                        </div>
                    </form>
                </div>

                {/* Right Section - Security Bento Area */}
                <div className="lg:col-span-1 bg-white p-8 rounded-[2rem] border border-[#e9edf7] shadow-sm relative overflow-hidden group flex flex-col justify-between">
                    <div>
                        <header className="mb-6">
                            <h3 className="text-lg font-bold text-[#1b2559] capitalize">Security</h3>
                            <p className="text-[10px] text-[#8f9bba] font-bold capitalize mt-0.5 opacity-60">Update password</p>
                        </header>

                        <div className="space-y-6">
                            <div className="space-y-4">
                                <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1 opacity-60">New password</label>
                                <div className="relative group/input">
                                    <KeyRound size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-[#a3aed0]/30 group-focus-within/input:text-[#ee5d50] transition-colors" />
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        className="block w-full bg-[#f4f7fe] border border-[#e9edf7] text-[#1b2559] rounded-xl py-4 px-10 focus:outline-none focus:ring-4 focus:ring-[#ee5d50]/5 focus:border-[#ee5d50] transition-all font-bold text-[10px] placeholder-[#a3aed0]/30"
                                        placeholder="Min. 6 chars"
                                    />
                                </div>
                            </div>
                            <div className="space-y-4">
                                <label className="text-[10px] font-bold text-[#a3aed0] capitalize ml-1 opacity-60">Confirm password</label>
                                <div className="relative group/input">
                                    <Lock size={16} className="absolute left-5 top-1/2 -translate-y-1/2 text-[#a3aed0]/30 group-focus-within/input:text-[#ee5d50] transition-colors" />
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleChange}
                                        className="block w-full bg-[#f4f7fe] border border-[#e9edf7] text-[#1b2559] rounded-xl py-4 px-10 focus:outline-none focus:ring-4 focus:ring-[#ee5d50]/5 focus:border-[#ee5d50] transition-all font-bold text-[10px] placeholder-[#a3aed0]/30"
                                        placeholder="Re-type password"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 p-4 bg-[#f4f7fe] border border-[#e9edf7] rounded-xl flex items-center justify-center text-center">
                        <p className="text-[7px] font-bold text-[#a3aed0] capitalize tracking-[.2em] opacity-40">
                            Secured & Encrypted
                        </p>
                    </div>
                </div>

                {/* Bottom Bento Row - Optional Info */}
                <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-[#e9edf7] shadow-sm relative overflow-hidden group min-h-[140px]">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-[#0b1437]/5 rounded-full blur-3xl -mr-32 -mt-32" />
                    <div className="relative z-10 flex flex-col justify-between h-full">
                        <div>
                            <h3 className="text-[10px] font-bold text-[#a3aed0] capitalize mb-3 opacity-60">Account type</h3>
                            <p className="text-xl font-bold text-[#1b2559] capitalize tracking-tight">
                                {user?.role === 'ROLE_ADMIN' ? 'Admin' : user?.role === 'ROLE_DEPARTMENT' ? 'Department' : 'Employee'}
                            </p>
                        </div>
                        <div className="flex items-center gap-4 text-[#0b1437] text-[9px] font-bold capitalize mt-6">
                            Verified Protocol <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-[#e9edf7] shadow-sm relative overflow-hidden min-h-[140px] group">
                    <div className="absolute top-0 right-0 p-4 opacity-5 rotate-12 group-hover:rotate-0 transition-all duration-700">
                        <Shield size={100} className="text-[#05cd99]" />
                    </div>
                    <div className="relative z-10 flex flex-col justify-between h-full">
                        <div>
                            <h3 className="text-[10px] font-bold text-[#a3aed0] capitalize mb-2 opacity-60">Account Status</h3>
                            <p className="text-xl font-bold text-[#05cd99] capitalize tracking-tight flex items-center gap-3">
                                <BadgeCheck size={24} />
                                Active
                            </p>
                        </div>
                        <p className="text-[9px] font-bold text-[#a3aed0] capitalize mt-6 opacity-40">System Stamp: {new Date().toLocaleDateString()}</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default Profile;
