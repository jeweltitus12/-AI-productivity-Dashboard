import { useState } from 'react';
import { BrainCircuit, Loader2, Sparkles, Target, Zap, BarChart3 } from 'lucide-react';
import { cn } from '../../utils/cn';
import { motion, AnimatePresence } from 'framer-motion';

export default function AssistantView() {
    const [input, setInput] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [results, setResults] = useState(null);

    const handleAnalyze = () => {
        if (!input.trim()) return;
        
        setIsAnalyzing(true);
        setResults(null);

        // Simulate API delay
        setTimeout(() => {
            setResults({
                summary: "You have a mix of strategic planning and operational tasks. The focus is heavily on the upcoming product launch.",
                priority: [
                    { task: "Finalize QA for the release", level: "High" },
                    { task: "Draft the marketing email", level: "Medium" },
                    { task: "Weekly sync meeting", level: "Low" }
                ],
                score: 85,
                insights: [
                    "You're heavily focused on QA today, which is critical for the launch.",
                    "Consider delegating the marketing email if you fall behind on QA.",
                    "Don't forget to take short screen-breaks to maintain your high productivity."
                ]
            });
            setIsAnalyzing(false);
        }, 2500);
    };

    return (
        <div className="p-6 lg:p-8 h-full overflow-y-auto max-w-5xl mx-auto space-y-6">
            <header className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <BrainCircuit className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                    AI Productivity Assistant
                </h2>
                <p className="text-gray-500 dark:text-slate-400 mt-2">
                    Paste your daily tasks, meeting notes, or random thoughts and let AI organize them into a structured plan.
                </p>
            </header>

            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-4 lg:p-6 shadow-sm">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="E.g., Today I need to finish the login page, then I have a meeting with Sarah about the new design at 2 PM, and finally I have to review pull requests..."
                    className="w-full min-h-[150px] p-4 bg-gray-50 dark:bg-slate-800/50 border border-gray-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-transparent outline-none transition-all resize-y text-gray-800 dark:text-gray-100 placeholder:text-gray-400"
                />
                <div className="mt-4 flex justify-end">
                    <button
                        onClick={handleAnalyze}
                        disabled={!input.trim() || isAnalyzing}
                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 dark:disabled:bg-blue-800 text-white px-6 py-2.5 rounded-xl font-medium transition-all shadow-sm shadow-blue-500/20 active:scale-95"
                    >
                        {isAnalyzing ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <Sparkles className="w-5 h-5" />
                        )}
                        {isAnalyzing ? "Analyzing..." : "Analyze"}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {results && (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
                    >
                        {/* Summary & Score */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-sm">
                                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2 dark:text-white">
                                    <Target className="w-5 h-5 text-blue-500" />
                                    Task Summary
                                </h3>
                                <p className="text-gray-600 dark:text-slate-300 leading-relaxed">
                                    {results.summary}
                                </p>
                            </div>

                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-sm">
                                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 dark:text-white">
                                    <Zap className="w-5 h-5 text-yellow-500" />
                                    Priority Suggestions
                                </h3>
                                <div className="space-y-3">
                                    {results.priority.map((p, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-slate-800/50 border border-gray-100 dark:border-slate-700/50">
                                            <span className="font-medium text-gray-800 dark:text-gray-200">{p.task}</span>
                                            <span className={cn(
                                                "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider",
                                                p.level === 'High' ? "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-400" : 
                                                p.level === 'Medium' ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/20 dark:text-yellow-400" : 
                                                "bg-green-100 text-green-700 dark:bg-green-500/20 dark:text-green-400"
                                            )}>
                                                {p.level}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Side Panel: Score & Insights */}
                        <div className="space-y-6">
                            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-900/20">
                                <h3 className="text-lg font-medium opacity-90 flex items-center gap-2">
                                    <BarChart3 className="w-5 h-5" />
                                    Productivity Score
                                </h3>
                                <div className="mt-4 flex items-end gap-2">
                                    <span className="text-6xl font-bold tracking-tighter">{results.score}</span>
                                    <span className="text-xl opacity-80 mb-1.5">/100</span>
                                </div>
                                <p className="mt-3 text-sm opacity-90">
                                    Based on task density, complexity, and estimated time.
                                </p>
                            </div>

                            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-200 dark:border-slate-800 p-6 shadow-sm">
                                <h3 className="text-lg font-semibold mb-4 dark:text-white">Actionable Insights</h3>
                                <ul className="space-y-4">
                                    {results.insights.map((insight, idx) => (
                                        <li key={idx} className="flex gap-3 text-sm text-gray-600 dark:text-slate-300">
                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                                            <p>{insight}</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
