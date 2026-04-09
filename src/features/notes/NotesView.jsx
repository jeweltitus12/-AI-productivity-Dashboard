import { useState } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import SearchBar from '../../components/ui/SearchBar';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const initialNotes = [
    { id: '1', title: 'Product Roadmap', content: 'Focusing on AI integrations and workflow automations.\n\n1. Dashboard redesign\n2. Real-time sync engine', createdAt: Date.now(), updatedAt: Date.now() },
    { id: '2', title: 'Team Sync Notes', content: 'Discussed timeline for new features.\nAlex is unblocked on backend APIs.\nFollow up next week on rate limiting.', createdAt: Date.now(), updatedAt: Date.now() }
];

export default function NotesView() {
    const [notes, setNotes] = useLocalStorage('ai-workspace-notes', initialNotes);
    const [searchQuery, setSearchQuery] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [currentNote, setCurrentNote] = useState({ id: '', title: '', content: '' });

    const filteredNotes = notes.filter(n =>
        n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        n.content.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleSave = () => {
        if (!currentNote.title.trim() && !currentNote.content.trim()) return;

        if (currentNote.id) {
            setNotes(notes.map(n => n.id === currentNote.id ? { ...currentNote, updatedAt: Date.now() } : n));
        } else {
            setNotes([{ ...currentNote, id: Date.now().toString(), createdAt: Date.now(), updatedAt: Date.now() }, ...notes]);
        }
        setIsEditing(false);
        setCurrentNote({ id: '', title: '', content: '' });
    };

    const handleDelete = (id) => {
        setNotes(notes.filter(n => n.id !== id));
    };

    return (
        <div className="h-full flex flex-col p-6 lg:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">My Notes</h2>
                    <p className="text-gray-500 dark:text-slate-400 text-sm">Capture your thoughts and ideas</p>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <SearchBar value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full sm:w-64" />
                    <button
                        onClick={() => {
                            setCurrentNote({ id: '', title: '', content: '' });
                            setIsEditing(true);
                        }}
                        className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors"
                    >
                        <Plus className="w-4 h-4" />
                        <span className="hidden sm:inline">New Note</span>
                    </button>
                </div>
            </div>

            {isEditing ? (
                <motion.div
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="flex-1 flex flex-col bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm"
                >
                    <input
                        type="text"
                        placeholder="Note Title"
                        value={currentNote.title}
                        onChange={(e) => setCurrentNote({ ...currentNote, title: e.target.value })}
                        className="text-2xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 mb-4 dark:text-white placeholder-gray-300 dark:placeholder-slate-600"
                    />
                    <textarea
                        placeholder="Start typing your note here..."
                        value={currentNote.content}
                        onChange={(e) => setCurrentNote({ ...currentNote, content: e.target.value })}
                        className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 resize-none dark:text-slate-200 placeholder-gray-400 dark:placeholder-slate-500"
                    />
                    <div className="flex justify-end gap-3 mt-4 pt-4 border-t border-gray-100 dark:border-slate-800">
                        <button
                            onClick={() => setIsEditing(false)}
                            className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 dark:text-slate-400 dark:hover:text-white transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium transition-colors cursor-pointer disabled:opacity-50"
                            disabled={!currentNote.title.trim() && !currentNote.content.trim()}
                        >
                            Save Note
                        </button>
                    </div>
                </motion.div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 overflow-y-auto pb-8 content-start h-full">
                    <AnimatePresence>
                        {filteredNotes.map(note => (
                            <motion.div
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                key={note.id}
                                className="group relative bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-2xl p-5 hover:shadow-md transition-all duration-200 flex flex-col h-64"
                            >
                                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                                    <button onClick={() => {
                                        setCurrentNote(note);
                                        setIsEditing(true);
                                    }} className="p-1.5 bg-white dark:bg-slate-800 rounded-md text-gray-500 hover:text-blue-600 shadow-sm border border-gray-100 dark:border-slate-700">
                                        <Edit2 className="w-3.5 h-3.5" />
                                    </button>
                                    <button onClick={() => handleDelete(note.id)} className="p-1.5 bg-white dark:bg-slate-800 rounded-md text-gray-500 hover:text-red-500 shadow-sm border border-gray-100 dark:border-slate-700">
                                        <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 pr-12 truncate">{note.title || 'Untitled Note'}</h3>
                                <p className="text-gray-600 dark:text-slate-400 text-sm whitespace-pre-wrap flex-1 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 6, WebkitBoxOrient: 'vertical' }}>
                                    {note.content}
                                </p>
                                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-slate-800">
                                    <p className="text-xs text-gray-400 dark:text-slate-500">
                                        {new Date(note.updatedAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    {filteredNotes.length === 0 && (
                        <div className="col-span-full py-12 text-center text-gray-400 dark:text-slate-500">
                            No notes found. Create your first note!
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
