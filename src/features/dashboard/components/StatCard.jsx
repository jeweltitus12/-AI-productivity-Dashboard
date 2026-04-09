export default function StatCard({ label, value, icon: Icon, color, bg }) {
    return (
        <div className="bg-white dark:bg-[#111827] rounded-3xl p-5 border border-gray-100 dark:border-slate-800 flex items-center gap-4 card-hover">
            <div className={`p-3 rounded-2xl ${bg} ${color} flex-shrink-0`}>
                <Icon className="w-6 h-6" />
            </div>
            <div>
                <p className="text-sm font-medium text-gray-500 dark:text-slate-400">{label}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            </div>
        </div>
    );
}
