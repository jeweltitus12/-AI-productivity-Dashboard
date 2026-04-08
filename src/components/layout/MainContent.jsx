import NotesView from '../../features/notes/NotesView';
import TasksView from '../../features/tasks/TasksView';
import DashboardView from '../../features/dashboard/DashboardView';

export default function MainContent({ activeTab }) {
    return (
        <>
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'notes' && <NotesView />}
            {activeTab === 'tasks' && <TasksView />}
            {activeTab === 'analytics' && <DashboardView />}
            {activeTab === 'settings' && <div className="p-6 lg:p-8 h-full flex items-center justify-center"><div className="text-2xl font-bold text-gray-400">Settings View (Coming Soon)</div></div>}
        </>
    );
}
