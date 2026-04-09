import { CheckCircle2, MessageSquare, Edit3, Calendar } from 'lucide-react';

const activities = [
    { id: 1, type: 'task', text: 'Completed "Design System Setup"', time: '2 hours ago', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-500/20' },
    { id: 2, type: 'comment', text: 'Commented on "API Integration"', time: '4 hours ago', icon: MessageSquare, color: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-500/20' },
    { id: 3, type: 'note', text: 'Updated "Product Roadmap Q3"', time: 'Yesterday', icon: Edit3, color: 'text-purple-500', bg: 'bg-purple-100 dark:bg-purple-500/20' },
    { id: 4, type: 'meeting', text: 'Scheduled "Team Sync"', time: 'Yesterday', icon: Calendar, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-500/20' },
];

export default function ActivityFeed() {
    return (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-gray-100 dark:border-slate-800 shadow-sm col-span-1 lg:col-span-2">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-6">Recent Activity</h3>
            <div className="space-y-6">
                {activities.map((activity, idx) => (
                    <div key={activity.id} className="flex items-start gap-4 relative">
                        {idx !== activities.length - 1 && (
                            <div className="absolute left-5 top-10 bottom-[-24px] w-0.5 bg-gray-100 dark:bg-slate-800" />
                        )}
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${activity.bg}`}>
                            <activity.icon className={`w-5 h-5 ${activity.color}`} />
                        </div>
                        <div className="flex flex-col pt-2">
                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{activity.text}</p>
                            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">{activity.time}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
