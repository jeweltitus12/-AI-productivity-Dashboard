import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useState } from 'react';
import { CheckSquare, Activity, Clock, DownloadCloud } from 'lucide-react';
import StatCard from './components/StatCard';
import ProductivityChart from './components/ProductivityChart';
import TaskDistributionChart from './components/TaskDistributionChart';
import ActivityFeed from './components/ActivityFeed';
import ExportModal from './components/ExportModal';

export default function DashboardView() {
    const [tasks] = useLocalStorage('ai-workspace-tasks', []);
    const [isExportModalOpen, setIsExportModalOpen] = useState(false);

    const completedTasks = tasks.filter(t => t.completed).length;
    const totalTasks = tasks.length;
    const productivityScore = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    const stats = [
        { label: 'Tasks Completed', value: completedTasks.toString(), icon: CheckSquare, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-100 dark:bg-emerald-900/40' },
        { label: 'Productivity Score', value: `${productivityScore}%`, icon: Activity, color: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/40' },
        { label: 'Focus Time', value: '4h 25m', icon: Clock, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-100 dark:bg-purple-900/40' },
    ];

    return (
        <div className="h-full flex flex-col p-6 lg:p-8 space-y-6 overflow-y-auto">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h2>
                    <p className="text-gray-500 dark:text-slate-400 text-sm mt-1">Welcome back! Here's your workspace overview</p>
                </div>
                <button 
                    onClick={() => setIsExportModalOpen(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 text-gray-700 dark:text-slate-200 rounded-xl text-sm font-medium transition-all shadow-sm hover:shadow-md btnHover"
                >
                    <DownloadCloud className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                    Export Report
                </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <StatCard key={i} {...stat} />
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ProductivityChart />
                <TaskDistributionChart />
            </div>

            {/* Activity Feed Row */}
            <div className="grid grid-cols-1 gap-6 pb-8">
                <ActivityFeed />
            </div>

            <ExportModal 
                isOpen={isExportModalOpen} 
                onClose={() => setIsExportModalOpen(false)} 
                stats={{ completedTasks, totalTasks, productivityScore }}
            />
        </div>
    );
}
