import { Bell, Search, User } from 'lucide-react';
import { Menu, Sparkles } from 'lucide-react';

export default function TopNavbar({ activeTab, setIsSidebarOpen, setIsAIPanelOpen }) {
    return (
        <header className="flex items-center justify-between px-6 py-4 glass z-30 sticky top-0">
            {/* Mobile Left: Menu Toggle & Title */}
            <div className="flex items-center gap-4 lg:hidden">
                <button 
                    onClick={() => setIsSidebarOpen(true)} 
                    className="p-2 -ml-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors"
                >
                    <Menu className="w-6 h-6" />
                </button>
                <h1 className="font-semibold text-lg capitalize">{activeTab}</h1>
            </div>

            {/* Desktop Left: Title & Context */}
            <div className="hidden lg:flex items-center gap-4">
                <h1 className="font-semibold text-xl capitalize dark:text-white">{activeTab}</h1>
            </div>

            {/* Right: Actions & Profile */}
            <div className="flex items-center gap-3 lg:gap-5">
                <button 
                    onClick={() => setIsAIPanelOpen(prev => !prev)} 
                    className="lg:hidden p-2 text-primary hover:text-blue-600 transition-colors"
                >
                    <Sparkles className="w-6 h-6" />
                </button>

                <div className="hidden md:flex relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search..."
                        className="pl-9 pr-4 py-2 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64 dark:text-white transition-all"
                    />
                </div>

                <button className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-600 dark:text-slate-300 transition-colors hidden sm:block">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white dark:border-slate-900"></span>
                </button>

                <div className="flex items-center gap-3 pl-2 sm:pl-4 sm:border-l border-gray-200 dark:border-slate-700">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-semibold dark:text-white">Jane Doe</p>
                        <p className="text-xs text-gray-500 dark:text-slate-400">Pro Plan</p>
                    </div>
                    <button className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/50 flex items-center justify-center text-blue-600 dark:text-blue-400 hover:ring-2 ring-blue-500 ring-offset-2 dark:ring-offset-slate-900 transition-all">
                        <User className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </header>
    );
}
