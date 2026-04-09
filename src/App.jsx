import { useState } from 'react';
import Sidebar from './components/layout/Sidebar';
import MainContent from './components/layout/MainContent';
import AIPanel from './components/layout/AIPanel';
import TopNavbar from './components/layout/TopNavbar';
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
        <TopNavbar 
            activeTab={activeTab} 
            setIsSidebarOpen={setIsSidebarOpen} 
            setIsAIPanelOpen={setIsAIPanelOpen} 
        />

        <div className="flex-1 overflow-auto">
          <MainContent activeTab={activeTab} />
        </div>
      </main>

      <AIPanel isOpen={isAIPanelOpen} setIsOpen={setIsAIPanelOpen} />
    </div>
  );
}

export default App;
