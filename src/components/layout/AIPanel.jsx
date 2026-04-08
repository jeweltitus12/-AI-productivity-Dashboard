import { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Send, User } from 'lucide-react';
import { cn } from '../../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_OPTIONS = [
    "Summarize my uncompleted tasks",
    "Generate a template for project planning note",
    "How can I improve my productivity?",
];

export default function AIPanel({ isOpen, setIsOpen }) {
    const [messages, setMessages] = useState([
        { id: '1', role: 'ai', content: "Hello! I'm your workspace AI assistant. How can I help you today?" }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const handleSend = (text = input) => {
        if (!text.trim()) return;

        const newMsg = { id: Date.now().toString(), role: 'user', content: text };
        setMessages(prev => [...prev, newMsg]);
        setInput('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            setIsTyping(false);
            setMessages(prev => [...prev, {
                id: (Date.now() + 1).toString(),
                role: 'ai',
                content: `This is a simulated AI response to "${text}". In a real environment, this would call your backend LLM service.`
            }]);
        }, 1500);
    };

    return (
        <>
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            <aside className={cn(
                "fixed inset-y-0 right-0 z-50 w-full sm:w-80 md:w-96 bg-white dark:bg-slate-900 border-l border-gray-200 dark:border-slate-800 transition-transform duration-300 ease-in-out flex flex-col shadow-2xl lg:shadow-none",
                "lg:translate-x-0 lg:static lg:w-96",
                isOpen ? "translate-x-0" : "translate-x-full"
            )}>
                <div className="p-4 border-b border-gray-200 dark:border-slate-800 flex items-center justify-between bg-blue-50/50 dark:bg-blue-900/10">
                    <div className="flex items-center gap-2 font-semibold text-blue-600 dark:text-blue-400">
                        <Sparkles className="w-5 h-5" />
                        AI Assistant
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="lg:hidden p-2 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 text-blue-600 dark:text-blue-400 transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                    <AnimatePresence>
                        {messages.map(msg => (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                key={msg.id}
                                className={cn(
                                    "flex gap-3 max-w-[85%]",
                                    msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                                )}
                            >
                                <div className={cn(
                                    "flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center",
                                    msg.role === 'user' ? "bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-slate-300" : "bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400"
                                )}>
                                    {msg.role === 'user' ? <User className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                                </div>
                                <div className={cn(
                                    "p-3 rounded-2xl text-sm shadow-sm",
                                    msg.role === 'user'
                                        ? "bg-blue-600 text-white rounded-tr-sm"
                                        : "bg-gray-100 dark:bg-slate-800 text-gray-800 dark:text-slate-200 rounded-tl-sm border border-gray-200 dark:border-slate-700"
                                )}>
                                    {msg.content}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {isTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3 max-w-[85%]">
                            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400">
                                <Sparkles className="w-5 h-5" />
                            </div>
                            <div className="p-4 rounded-2xl bg-gray-100 dark:bg-slate-800 rounded-tl-sm flex gap-1 border border-gray-200 dark:border-slate-700">
                                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                                <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                            </div>
                        </motion.div>
                    )}

                    {messages.length === 1 && !isTyping && (
                        <div className="mt-4 flex flex-col gap-2">
                            <p className="text-xs text-gray-500 dark:text-slate-400 font-medium px-2 tracking-wide">SUGGESTIONS</p>
                            {MOCK_OPTIONS.map((opt, i) => (
                                <button
                                    key={i}
                                    onClick={() => handleSend(opt)}
                                    className="text-left text-sm p-3 rounded-xl border border-gray-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 transition-colors text-gray-700 dark:text-slate-300"
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    )}
                    <div ref={bottomRef} className="h-1 text-transparent" />
                </div>

                <div className="p-4 border-t border-gray-200 dark:border-slate-800">
                    <form
                        onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                        className="relative flex items-center"
                    >
                        <input
                            type="text"
                            value={input}
                            onChange={e => setInput(e.target.value)}
                            placeholder="Ask AI..."
                            className="w-full bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl pl-4 pr-12 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 dark:focus:ring-blue-400/50 transition-shadow dark:text-white"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim()}
                            className="absolute right-2 p-2 text-blue-600 dark:text-blue-400 disabled:opacity-50 hover:bg-blue-50 dark:hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                        >
                            <Send className="w-4 h-4" />
                        </button>
                    </form>
                </div>
            </aside>
        </>
    );
}
