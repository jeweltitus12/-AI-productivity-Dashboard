import { useState, useMemo } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import SearchBar from '../../components/ui/SearchBar';
import { Plus, Check, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../utils/cn';

const initialTasks = [
    { id: '1', title: 'Review PR for the AI dashboard', completed: true, createdAt: Date.now() },
    { id: '2', title: 'Schedule sync with the design team', completed: false, createdAt: Date.now() },
    { id: '3', title: 'Finalize quarterly performance metrics', completed: false, createdAt: Date.now() },
    { id: '4', title: 'Update documentation for new authentication flow', completed: false, createdAt: Date.now() }
];

export default function TasksView() {
    const [tasks, setTasks] = useLocalStorage('ai-workspace-tasks', initialTasks);
    const [searchQuery, setSearchQuery] = useState('');
    const [filter, setFilter] = useState('all'); // all, active, completed
    const [newTaskTitle, setNewTaskTitle] = useState('');

    const handleAddTask = (e) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;
        setTasks([{
            id: Date.now().toString(),
            title: newTaskTitle,
            completed: false,
            createdAt: Date.now()
        }, ...tasks]);
        setNewTaskTitle('');
    };

    const toggleTask = (id) => {
        setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    };

    const deleteTask = (id) => setTasks(tasks.filter(t => t.id !== id));

    const filteredTasks = useMemo(() => {
        return tasks.filter(t => {
            const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase());
            if (filter === 'active') return matchesSearch && !t.completed;
            if (filter === 'completed') return matchesSearch && t.completed;
            return matchesSearch;
        });
    }, [tasks, searchQuery, filter]);

    return (
        <div className="h-full flex flex-col p-6 lg:p-8 space-y-6 max-w-4xl mx-auto w-full">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Tasks</h2>
                    <p className="text-gray-500 dark:text-slate-400 text-sm">Manage your daily action items</p>
                </div>
                <SearchBar value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full sm:w-64" />
            </div>

            <div className="flex bg-gray-100 dark:bg-slate-800 p-1 rounded-xl w-fit">
                {['all', 'active', 'completed'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={cn(
                            "px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all",
                            filter === f
                                ? "bg-white dark:bg-slate-900 text-gray-900 dark:text-white shadow-sm"
                                : "text-gray-500 dark:text-slate-400 hover:text-gray-700 dark:hover:text-slate-200"
                        )}
                    >
                        {f}
                    </button>
                ))}
            </div>

            <form onSubmit={handleAddTask} className="relative mt-2">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 rounded-md border-2 border-gray-300 dark:border-slate-600" />
                <input
                    type="text"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    placeholder="Add a new task..."
                    className="w-full pl-12 pr-12 py-4 bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-xl text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 dark:focus:border-blue-400 focus:ring-1 focus:ring-blue-500/50 shadow-sm transition-all"
                />
                <button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors cursor-pointer"
                >
                    <Plus className="w-5 h-5" />
                </button>
            </form>

            <div className="flex-1 overflow-y-auto">
                <div className="space-y-3 pb-8">
                    <AnimatePresence>
                        {filteredTasks.map(task => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                key={task.id}
                                className={cn(
                                    "group flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-xl shadow-sm transition-all",
                                    task.completed && "opacity-75 bg-gray-50/50 dark:bg-slate-900/50"
                                )}
                            >
                                <div className="flex items-center gap-4 flex-1">
                                    <button
                                        onClick={() => toggleTask(task.id)}
                                        className={cn(
                                            "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer",
                                            task.completed
                                                ? "bg-blue-500 border-blue-500 text-white"
                                                : "border-gray-300 dark:border-slate-600 hover:border-blue-400"
                                        )}
                                    >
                                        {task.completed && <Check className="w-3.5 h-3.5" />}
                                    </button>
                                    <div className="flex flex-col">
                                        <span className={cn(
                                            "text-sm font-medium transition-colors",
                                            task.completed ? "text-gray-400 dark:text-slate-500 line-through" : "text-gray-700 dark:text-slate-200"
                                        )}>
                                            {task.title}
                                        </span>
                                    </div>
                                </div>
                                <button
                                    onClick={() => deleteTask(task.id)}
                                    className="opacity-0 group-hover:opacity-100 p-2 text-gray-400 hover:text-red-500 transition-all rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 cursor-pointer"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {filteredTasks.length === 0 && (
                        <div className="text-center py-12 text-gray-400 dark:text-slate-500">
                            No tasks found. Time to relax!
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
