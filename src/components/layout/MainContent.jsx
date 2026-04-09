import NotesView from '../../features/notes/NotesView';
import TasksView from '../../features/tasks/TasksView';
import DashboardView from '../../features/dashboard/DashboardView';
import AssistantView from '../../features/assistant/AssistantView';
import SettingsView from '../../features/settings/SettingsView';

export default function MainContent({ activeTab }) {
    return (
        <>
            {activeTab === 'dashboard' && <DashboardView />}
            {activeTab === 'assistant' && <AssistantView />}
            {activeTab === 'notes' && <NotesView />}
            {activeTab === 'tasks' && <TasksView />}
            {activeTab === 'analytics' && <DashboardView />}
            {activeTab === 'settings' && <SettingsView />}
        </>
    );
}
