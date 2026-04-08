import { useLocalStorage } from '../../hooks/useLocalStorage';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar
} from 'recharts';
import { CheckSquare, StickyNote, Activity, Target } from 'lucide-react';

const mockActivityData = [
    { name: 'Mon', tasks: 4, notes: 2 },
    { name: 'Tue', tasks: 3, notes: 4 },
    { name: 'Wed', tasks: 7, notes: 1 },
    { name: 'Thu', tasks: 5, notes: 5 },
    { name: 'Fri', tasks: 2, notes: 3 },
    { name: 'Sat', tasks: 8, notes: 2 },
    { name: 'Sun', tasks: 6, notes: 4 },
];

export default function DashboardView() {
    const [tasks] = useLocalStorage('ai-workspace-tasks', []);
    const [notes] = useLocalStorage('ai-workspace-notes', []);

    const completedTasks = tasks.filter(t => t.completed).length;
    const totalTasks = tasks.length;
    const productivityScore = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    const stats = [
        { label: 'Total Tasks', value: totalTasks.toString(), icon: CheckSquare, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/40' },
        { label: 'Completed', value: completedTasks.toString(), icon: Target, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/40' },
        { label: 'Active Notes', value: notes.length.toString(), icon: StickyNote, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-900/40' },
        { label: 'Productivity', value: `${productivityScore}%`, icon: Activity, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-100 dark:bg-rose-900/40' },
    ];

    return (
        <div className="h-full flex flex-col p-6 lg:p-8 space-y-6 overflow-y-auto">
            <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Snapshot</h2>
                <p className="text-gray-500 dark:text-slate-400 text-sm">Welcome back! Here's your workspace overview</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-gray-100 dark:border-slate-800 shadow-sm flex items-center gap-4 transition-all hover:shadow-md">
                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} flex-shrink-0`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500 dark:text-slate-400">{stat.label}</p>
                            <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 flex-1 min-h-[300px]">
                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col">
                    <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-6">Activity Trends</h3>
                    <div className="flex-1 w-full min-h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={mockActivityData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorTasks" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="stroke-gray-200 dark:stroke-slate-800" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: 'var(--tw-prose-body)' }}
                                    itemStyle={{ color: '#1f2937' }}
                                />
                                <Area type="monotone" dataKey="tasks" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTasks)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-slate-800 shadow-sm flex flex-col">
                    <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-6">Notes Creation</h3>
                    <div className="flex-1 w-full min-h-[250px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={mockActivityData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="stroke-gray-200 dark:stroke-slate-800" />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <Tooltip
                                    cursor={{ fill: 'rgba(59, 130, 246, 0.05)' }}
                                    contentStyle={{ borderRadius: '12px', border: '1px solid #e5e7eb', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', backgroundColor: 'var(--tw-prose-body)' }}
                                />
                                <Bar dataKey="notes" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    );
}
