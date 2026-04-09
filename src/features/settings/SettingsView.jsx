import { useState } from 'react';
import { User, Mail, Lock, Bell, Moon, Shield, Key, Camera, CheckCircle2, AlertCircle, LogOut } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { motion } from 'framer-motion';
import { useLocalStorage } from '../../hooks/useLocalStorage';

export default function SettingsView() {
    const { theme, toggleTheme } = useTheme();
    const [savedProfile, setSavedProfile] = useLocalStorage('ai-settings-profile', { name: 'Jane Doe', email: 'jane.doe@example.com', bio: 'I love building scalable web applications.' });
    const [profile, setProfile] = useState(savedProfile);
    const [notif, setNotif] = useLocalStorage('ai-settings-notif', { email: true, push: false, weekly: true });
    const [prefs, setPrefs] = useLocalStorage('ai-settings-prefs', { language: 'English (US)', timezone: 'Pacific Time (PT)', accent: 'blue' });
    const [isSaving, setIsSaving] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [errorMsg, setErrorMsg] = useState('');

    const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
    const [pwdMsg, setPwdMsg] = useState({ type: '', text: '' });

    const handlePasswordChange = () => {
        if (!passwords.current || !passwords.new || !passwords.confirm) {
            setPwdMsg({ type: 'error', text: 'All password fields are required.' });
            return;
        }
        if (passwords.new !== passwords.confirm) {
            setPwdMsg({ type: 'error', text: 'New passwords do not match.' });
            return;
        }
        if (passwords.new.length < 8) {
            setPwdMsg({ type: 'error', text: 'Password must be at least 8 characters.' });
            return;
        }
        setPwdMsg({ type: 'success', text: 'Password successfully updated!' });
        setPasswords({ current: '', new: '', confirm: '' });
        setTimeout(() => setPwdMsg({ type: '', text: '' }), 3000);
    };

    const getPasswordStrength = () => {
        const len = passwords.new.length;
        if (len === 0) return { width: '0%', color: 'bg-gray-200 dark:bg-slate-700', text: '' };
        if (len < 5) return { width: '33%', color: 'bg-red-500', text: 'Weak' };
        if (len < 8) return { width: '66%', color: 'bg-yellow-500', text: 'Good' };
        return { width: '100%', color: 'bg-emerald-500', text: 'Strong' };
    };
    const strength = getPasswordStrength();

    const handleSaveProfile = () => {
        if (!profile.name || !profile.email) {
            setErrorMsg('Name and Email are required.');
            return;
        }
        if (!profile.email.includes('@')) {
            setErrorMsg('Please enter a valid email address.');
            return;
        }
        setErrorMsg('');
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            setSavedProfile(profile);
            setSuccessMsg('Profile updated successfully!');
            setTimeout(() => setSuccessMsg(''), 3000);
        }, 800);
    };

    return (
        <div className="h-full flex flex-col p-6 lg:p-8 space-y-8 overflow-y-auto max-w-4xl mx-auto w-full overflow-x-hidden">
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h2>
                <p className="text-gray-500 dark:text-slate-400 text-sm mt-1">Manage your account preferences and configurations.</p>
            </motion.div>

            {/* 1. Profile Settings */}
            <motion.section 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 lg:p-8 space-y-6"
            >
                <div className="flex items-center gap-3 border-b border-gray-100 dark:border-slate-800 pb-4">
                    <div className="p-2 bg-blue-100 dark:bg-slate-800 rounded-lg text-blue-600 dark:text-white">
                        <User className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Profile Settings</h3>
                </div>
                <div className="space-y-6">
                    {/* Profile Picture Upload */}
                    <div className="flex items-center gap-6">
                        <div className="relative group w-24 h-24 rounded-full bg-blue-100 dark:bg-blue-900/30 border-4 border-white dark:border-slate-800 shadow-sm flex items-center justify-center overflow-hidden flex-shrink-0 cursor-pointer">
                            <span className="text-3xl font-bold text-blue-500 dark:text-blue-400">JD</span>
                            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Camera className="w-6 h-6 text-white" />
                            </div>
                        </div>
                        <div>
                            <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-1">Profile Picture</h4>
                            <p className="text-xs text-gray-500 dark:text-slate-400 mb-3">JPG, GIF or PNG. Max size of 800K</p>
                            <button className="px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 text-gray-700 dark:text-slate-300 text-sm font-medium rounded-xl hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors shadow-sm btnHover">
                                Upload New Picture
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Full Name</label>
                            <input type="text" value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all" />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Email Address</label>
                            <input type="email" value={profile.email} onChange={e => setProfile({...profile, email: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all" />
                        </div>
                        <div className="space-y-1.5 sm:col-span-2">
                            <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Bio</label>
                            <textarea value={profile.bio} onChange={e => setProfile({...profile, bio: e.target.value})} className="w-full px-4 py-3 min-h-[100px] bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500/50 outline-none transition-all resize-y" />
                        </div>
                    </div>

                    {errorMsg && (
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400 text-sm">
                            <AlertCircle className="w-4 h-4 flex-shrink-0" />
                            {errorMsg}
                        </div>
                    )}
                    {successMsg && (
                        <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400 text-sm">
                            <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                            {successMsg}
                        </div>
                    )}

                    <div className="flex justify-end pt-2">
                        <button onClick={handleSaveProfile} disabled={isSaving} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-all btnHover disabled:opacity-75 shadow-sm shadow-blue-500/20">
                            {isSaving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </div>
            </motion.section>

            {/* 2. Account Settings */}
            <motion.section 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 lg:p-8 space-y-8"
            >
                <div className="flex items-center gap-3 border-b border-gray-100 dark:border-slate-800 pb-4 flex-shrink-0">
                    <div className="p-2 bg-emerald-100 dark:bg-slate-800 rounded-lg text-emerald-600 dark:text-white">
                        <Shield className="w-5 h-5" />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Account Security</h3>
                    </div>
                </div>
                
                <div className="space-y-8">
                    {/* Password Change Block */}
                    <div className="space-y-4">
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-white flex items-center gap-2"><Key className="w-4 h-4 text-emerald-500"/> Change Password</h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5 sm:col-span-2">
                                <input type="password" placeholder="Current Password" value={passwords.current} onChange={e => setPasswords({...passwords, current: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all placeholder-gray-400" />
                            </div>
                            <div className="space-y-1.5">
                                <input type="password" placeholder="New Password" value={passwords.new} onChange={e => setPasswords({...passwords, new: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all placeholder-gray-400" />
                            </div>
                            <div className="space-y-1.5">
                                <input type="password" placeholder="Confirm New Password" value={passwords.confirm} onChange={e => setPasswords({...passwords, confirm: e.target.value})} className="w-full px-4 py-2.5 bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-slate-700 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-emerald-500/50 outline-none transition-all placeholder-gray-400" />
                            </div>
                        </div>

                        {/* Password Strength Indicator */}
                        {passwords.new && (
                            <div className="space-y-1.5 pt-1">
                                <div className="flex justify-between text-xs">
                                    <span className="text-gray-500 dark:text-slate-400">Password strength</span>
                                    <span className={`font-medium ${strength.text === 'Strong' ? 'text-emerald-500' : strength.text === 'Good' ? 'text-yellow-500' : 'text-red-500'}`}>{strength.text}</span>
                                </div>
                                <div className="h-1.5 w-full bg-gray-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                    <div className={`h-full transition-all duration-300 ${strength.color}`} style={{ width: strength.width }}></div>
                                </div>
                            </div>
                        )}

                        {pwdMsg.text && (
                            <div className={`flex items-center gap-2 p-3 rounded-xl text-sm ${pwdMsg.type === 'error' ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400'}`}>
                                {pwdMsg.type === 'error' ? <AlertCircle className="w-4 h-4 flex-shrink-0" /> : <CheckCircle2 className="w-4 h-4 flex-shrink-0" />}
                                {pwdMsg.text}
                            </div>
                        )}

                        <div className="flex justify-end pt-2">
                            <button onClick={handlePasswordChange} className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-medium transition-all btnHover shadow-sm shadow-emerald-500/20">
                                Update Password
                            </button>
                        </div>
                    </div>

                    <div className="h-px bg-gray-100 dark:bg-slate-800 w-full" /> {/* Divider */}

                    {/* 2FA Toggle */}
                    <div className="flex items-center justify-between p-4 rounded-2xl border border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/50 dark:bg-emerald-900/10">
                        <div>
                            <span className="font-medium text-gray-900 dark:text-emerald-300 text-sm">Two-Factor Authentication</span>
                            <p className="text-xs text-gray-500 dark:text-emerald-400/70 mt-1">Add an extra layer of security to your account.</p>
                        </div>
                        <label className="relative flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" defaultChecked />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-emerald-300 dark:peer-focus:ring-emerald-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-emerald-500"></div>
                        </label>
                    </div>

                     {/* Logout */}
                     <div className="pt-2">
                         <button className="flex items-center justify-center gap-2 px-5 py-2.5 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 rounded-xl text-sm font-medium transition-all w-full sm:w-auto border border-transparent hover:border-red-100 dark:hover:border-red-900/50">
                             <LogOut className="w-4 h-4" />
                             Log out of all devices
                         </button>
                     </div>
                </div>
            </motion.section>

            {/* 3. Preferences */}
            <motion.section 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.4, delay: 0.3 }}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 lg:p-8 space-y-6"
            >
                <div className="flex items-center gap-3 border-b border-gray-100 dark:border-slate-800 pb-4">
                    <div className="p-2 bg-indigo-100 dark:bg-slate-800 rounded-lg text-indigo-600 dark:text-white">
                        <Moon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Preferences</h3>
                </div>
                <div className="space-y-6">
                    {/* Dark Mode Toggle */}
                    <div className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 dark:bg-[#0B0F19] border border-gray-100 dark:border-slate-800">
                        <div>
                            <p className="font-medium text-gray-900 dark:text-gray-200 text-sm">Dark Mode</p>
                            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Switch between light and dark themes.</p>
                        </div>
                        <label className="relative flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" checked={theme === 'dark'} onChange={toggleTheme} />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-300 dark:peer-focus:ring-indigo-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-indigo-600"></div>
                        </label>
                    </div>

                    {/* Theme Color Selector */}
                    <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 dark:border-slate-800">
                        <div>
                            <p className="font-medium text-gray-900 dark:text-gray-200 text-sm">Accent Color</p>
                            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Choose your workspace primary color.</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <button onClick={() => setPrefs({...prefs, accent: 'blue'})} className={`w-6 h-6 rounded-full bg-blue-500 transition-all cursor-pointer ${prefs.accent === 'blue' ? 'ring-2 ring-offset-2 ring-blue-500 dark:ring-offset-slate-900' : 'opacity-50 hover:opacity-100'}`}></button>
                            <button onClick={() => setPrefs({...prefs, accent: 'purple'})} className={`w-6 h-6 rounded-full bg-purple-500 transition-all cursor-pointer ${prefs.accent === 'purple' ? 'ring-2 ring-offset-2 ring-purple-500 dark:ring-offset-slate-900' : 'opacity-50 hover:opacity-100'}`}></button>
                            <button onClick={() => setPrefs({...prefs, accent: 'emerald'})} className={`w-6 h-6 rounded-full bg-emerald-500 transition-all cursor-pointer ${prefs.accent === 'emerald' ? 'ring-2 ring-offset-2 ring-emerald-500 dark:ring-offset-slate-900' : 'opacity-50 hover:opacity-100'}`}></button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {/* Language */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Language</label>
                            <select value={prefs.language} onChange={e => setPrefs({...prefs, language: e.target.value})} className="w-full bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white text-sm rounded-xl focus:ring-2 focus:ring-indigo-500/50 outline-none p-3 transition-all">
                                <option>English (US)</option>
                                <option>Spanish (ES)</option>
                                <option>French (FR)</option>
                            </select>
                        </div>

                        {/* Timezone */}
                        <div className="space-y-1.5">
                            <label className="text-sm font-medium text-gray-700 dark:text-slate-300">Timezone</label>
                            <select value={prefs.timezone} onChange={e => setPrefs({...prefs, timezone: e.target.value})} className="w-full bg-gray-50 dark:bg-[#0B0F19] border border-gray-200 dark:border-slate-700 text-gray-900 dark:text-white text-sm rounded-xl focus:ring-2 focus:ring-indigo-500/50 outline-none p-3 transition-all">
                                <option>Pacific Time (PT)</option>
                                <option>Eastern Time (ET)</option>
                                <option>Central European Time (CET)</option>
                                <option>Greenwich Mean Time (GMT)</option>
                            </select>
                        </div>
                    </div>
                </div>
            </motion.section>

            {/* 4. Notifications */}
            <motion.section 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.4, delay: 0.4 }}
                className="bg-white dark:bg-slate-900 rounded-3xl border border-gray-100 dark:border-slate-800 shadow-sm p-6 lg:p-8 space-y-6"
            >
                <div className="flex items-center gap-3 border-b border-gray-100 dark:border-slate-800 pb-4">
                    <div className="p-2 bg-rose-100 dark:bg-slate-800 rounded-lg text-rose-600 dark:text-white">
                        <Bell className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Notification Preferences</h3>
                </div>
                <div className="space-y-4">
                    {/* Email Alerts */}
                    <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-[#0B0F19] transition-all hover:bg-gray-50 dark:hover:bg-slate-800/50">
                        <div>
                            <span className="font-medium text-gray-900 dark:text-gray-200 text-sm">Email Notifications</span>
                            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Receive alerts directly to your inbox.</p>
                        </div>
                        <label className="relative flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" checked={notif.email} onChange={(e) => setNotif({...notif, email: e.target.checked})} />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-rose-300 dark:peer-focus:ring-rose-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-rose-500"></div>
                        </label>
                    </div>

                    {/* Push Notifications */}
                    <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-[#0B0F19] transition-all hover:bg-gray-50 dark:hover:bg-slate-800/50">
                        <div>
                            <span className="font-medium text-gray-900 dark:text-gray-200 text-sm">Push Notifications</span>
                            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Get pinged instantly for high-priority items.</p>
                        </div>
                        <label className="relative flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" checked={notif.push} onChange={(e) => setNotif({...notif, push: e.target.checked})} />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-rose-300 dark:peer-focus:ring-rose-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-rose-500"></div>
                        </label>
                    </div>

                    {/* Weekly Report */}
                    <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-[#0B0F19] transition-all hover:bg-gray-50 dark:hover:bg-slate-800/50">
                        <div>
                            <span className="font-medium text-gray-900 dark:text-gray-200 text-sm">Weekly Activity Report</span>
                            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">A summary of your productivity insights every Monday.</p>
                        </div>
                        <label className="relative flex items-center cursor-pointer">
                            <input type="checkbox" className="sr-only peer" checked={notif.weekly} onChange={(e) => setNotif({...notif, weekly: e.target.checked})} />
                            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-rose-300 dark:peer-focus:ring-rose-800 rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-rose-500"></div>
                        </label>
                    </div>
                </div>
            </motion.section>
        </div>
    );
}
