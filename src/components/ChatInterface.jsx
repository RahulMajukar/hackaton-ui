import { useState, useRef, useEffect } from 'react';
import Message from './Message';
import Loader from './Loader';
import { Send, Menu, X as CloseIcon } from 'lucide-react';
import { askQuestion } from '../services/api';

export default function ChatInterface({ 
  inputValue, 
  onInputChange, 
  onToggleSidebar,
  isSidebarOpen,
  onNewQuestion 
}) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Initialize welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: 'welcome',
        text: "Hello! I'm your NovaTech Policy Assistant. How can I help you today? You can ask about parental leave, benefits, remote work policies, and more.",
        sender: 'bot',
        timestamp: new Date()
      }]);
    }
  }, [messages]);

  // Auto-scroll to bottom
  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Focus input when sidebar question is selected
  useEffect(() => {
    if (inputValue && inputRef.current) {
      inputRef.current.focus();
    }
  }, [inputValue]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;
    
    const userMessage = {
      id: Date.now(),
      text: inputValue.trim(),
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    onInputChange(''); // Clear input immediately
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await askQuestion(userMessage.text);
      
      const botMessage = {
        id: Date.now() + 1,
        text: response.answer,
        sender: 'bot',
        sources: response.sources,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
      onNewQuestion(userMessage.text);
    } catch (err) {
      setError(err.message || 'Failed to get response. Please try again.');
      // Re-add user message since we cleared it
      setMessages(prev => prev.slice(0, -1));
      onInputChange(userMessage.text); // Restore input on error
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const clearError = () => setError(null);
  const clearChat = () => {
    setMessages([{
      id: 'welcome',
      text: "Hello! I'm your NovaTech Policy Assistant. How can I help you today? You can ask about parental leave, benefits, remote work policies, and more.",
      sender: 'bot',
      timestamp: new Date()
    }]);
    onInputChange('');
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Chat Header with sidebar toggle */}
      <div className="bg-white border-b border-gray-200 p-3 md:p-4 flex items-center justify-between">
        <div className="flex items-center min-w-0">
          {/* Mobile sidebar toggle */}
          <button
            onClick={onToggleSidebar}
            className="md:hidden text-gray-600 hover:text-indigo-600 p-1.5 mr-2"
            aria-label={isSidebarOpen ? "Close menu" : "Open menu"}
          >
            {isSidebarOpen ? (
              <CloseIcon className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
          
          <div className="flex items-center min-w-0">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2 flex-shrink-0"></div>
            <h1 className="font-bold text-base md:text-lg truncate">NovaTech Policy Assistant</h1>
          </div>
        </div>
        
        <button 
          onClick={clearChat}
          className="text-gray-500 hover:text-red-500 text-xs md:text-sm flex items-center transition-colors"
          aria-label="Clear chat"
        >
          <CloseIcon className="w-3.5 h-3.5 md:w-4 md:h-4 mr-1" />
          <span>Clear Chat</span>
        </button>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-3 md:p-4 space-y-3 md:space-y-4 bg-gray-50">
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        
        {isLoading && <Loader />}
        
        {error && (
          <div className="bg-red-50 text-red-700 p-3 rounded-lg flex justify-between items-start text-sm">
            <span>{error}</span>
            <button 
              onClick={clearError} 
              className="text-red-500 hover:text-red-700 ml-2 flex-shrink-0"
              aria-label="Dismiss error"
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 p-3 md:p-4">
        <form onSubmit={handleSubmit} className="flex flex-col space-y-2">
          <div className="flex space-x-2">
            <div className="flex-1 relative">
              <textarea
                id="chat-input"
                ref={inputRef}
                value={inputValue}
                onChange={(e) => onInputChange(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about policies, benefits, or company procedures... (e.g., 'How much parental leave do I get?')"
                className="w-full border border-gray-300 rounded-xl p-3 md:p-4 pr-10 md:pr-12 focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none max-h-36 text-sm md:text-base"
                rows="1"
                disabled={isLoading}
                aria-label="Question input"
              />
              {inputValue && (
                <button
                  type="button"
                  onClick={() => onInputChange('')}
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                  aria-label="Clear input"
                >
                  <CloseIcon className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className={`p-2.5 md:p-3 rounded-xl transition-colors flex-shrink-0 ${
                isLoading || !inputValue.trim()
                  ? 'bg-gray-200 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
              aria-label="Send message"
            >
              <Send className={`w-4 h-4 md:w-5 md:h-5 ${
                isLoading || !inputValue.trim() ? 'text-gray-400' : 'text-white'
              }`} />
            </button>
          </div>
          <p className="text-[0.65rem] md:text-xs text-gray-500 text-center leading-tight">
            Answers are generated based on official NovaTech policies. For complex situations, 
            consult HR directly at <span className="font-medium">hr@novatech.com</span>
          </p>
        </form>
      </div>
    </div>
  );
}