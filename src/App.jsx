import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import { Menu, X } from 'lucide-react';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    // Default to open on desktop, closed on mobile
    return window.innerWidth >= 768;
  });
  const [inputValue, setInputValue] = useState('');
  const [chatHistory, setChatHistory] = useState([]);

  // Handle window resize for responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && !isSidebarOpen) {
        setIsSidebarOpen(true);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isSidebarOpen]);

  const handleSidebarQuestionSelect = (question) => {
    setInputValue(question);
    setIsSidebarOpen(window.innerWidth >= 768); // Keep open on desktop after selection
    // Auto-focus input field after selection
    setTimeout(() => {
      document.querySelector('#chat-input')?.focus();
    }, 100);
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  const handleNewQuestion = (question) => {
    setChatHistory(prev => [...prev, { 
      question, 
      timestamp: new Date().toISOString() 
    }]);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar with responsive classes */}
      {isSidebarOpen && (
        <div className={`fixed md:static z-40 h-full transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 w-full md:w-80`}>
          <Sidebar 
            onQuestionSelect={handleSidebarQuestionSelect} 
            onClose={() => setIsSidebarOpen(false)} 
          />
        </div>
      )}
      
      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && window.innerWidth < 768 && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      
      {/* Chat Interface with toggle button */}
      <div className="flex-1 flex flex-col min-w-0">
        <ChatInterface 
          inputValue={inputValue}
          onInputChange={setInputValue}
          onToggleSidebar={toggleSidebar}
          isSidebarOpen={isSidebarOpen}
          onNewQuestion={handleNewQuestion}
        />
      </div>
      
      {/* Mobile sidebar toggle button */}
      {!isSidebarOpen && window.innerWidth < 768 && (
        <button
          onClick={toggleSidebar}
          className="fixed bottom-6 left-6 z-50 bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:bg-indigo-700 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-6 h-6" />
        </button>
      )}
    </div>
  );
}

export default App;