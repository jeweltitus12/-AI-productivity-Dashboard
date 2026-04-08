import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import MainContent from './components/layout/MainContent';
import AIPanel from './components/layout/AIPanel';
import { Menu, Sparkles } from 'lucide-react';
import { cn } from './utils/cn';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAIPanelOpen, setIsAIPanelOpen] = useState(false); // Mobile AI panel toggle

  return (
    <div className="flex h-screen w-full overflow-hidden bg-gray-50 text-gray-900 dark:bg-slate-950 dark:text-gray-100">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden transition-all duration-300">
        <header className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <button onClick={() => setIsSidebarOpen(true)} className="p-2 -ml-2 rounded-lg hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors">
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="font-semibold text-lg capitalize">{activeTab}</h1>
          <button onClick={() => setIsAIPanelOpen(!isAIPanelOpen)} className="p-2 -mr-2 text-primary hover:text-blue-600 transition-colors">
            <Sparkles className="w-6 h-6" />
          </button>
        </header>

        <div className="flex-1 overflow-auto">
          <MainContent activeTab={activeTab} />
        </div>
      </main>

      <AIPanel isOpen={isAIPanelOpen} setIsOpen={setIsAIPanelOpen} />
    </div>
  );
}

export default App;
