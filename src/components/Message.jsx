import { Bot, User, FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

export default function Message({ message }) {
  const [showSources, setShowSources] = useState(false);
  
  return (
    <div className={`flex mb-6 ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[85%] rounded-2xl p-4 shadow-md ${
        message.sender === 'user' 
          ? 'bg-indigo-600 text-white rounded-br-none' 
          : 'bg-gray-50 border border-gray-200 rounded-bl-none'
      }`}>
        <div className="flex items-start">
          {message.sender === 'bot' ? (
            <Bot className="w-5 h-5 text-indigo-600 mt-1 mr-2 flex-shrink-0" />
          ) : (
            <User className="w-5 h-5 text-white mt-1 mr-2 flex-shrink-0" />
          )}
          <div className="flex-1">
            <p className={`text-sm font-medium mb-1 ${
              message.sender === 'user' ? 'text-indigo-200' : 'text-gray-500'
            }`}>
              {message.sender === 'user' ? 'You' : 'NovaTech Assistant'}
            </p>
            <div 
              className={`prose prose-sm ${
                message.sender === 'bot' ? 'text-gray-800' : 'text-white'
              }`}
              dangerouslySetInnerHTML={{ __html: message.text.replace(/\n/g, '<br/>') }}
            />
            
            {/* Sources section for bot messages */}
            {message.sender === 'bot' && message.sources && message.sources.length > 0 && (
              <div className="mt-3 border-t border-gray-200 pt-3">
                <button
                  onClick={() => setShowSources(!showSources)}
                  className="flex items-center text-xs text-indigo-600 hover:text-indigo-800 font-medium"
                >
                  {showSources ? (
                    <>
                      <ChevronUp className="w-3 h-3 mr-1" />
                      Hide Sources
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-3 h-3 mr-1" />
                      View {message.sources.length} Source{message.sources.length > 1 ? 's' : ''}
                    </>
                  )}
                </button>
                
                {showSources && (
                  <div className="mt-2 space-y-2 max-h-48 overflow-y-auto pr-2">
                    {message.sources.map((source, index) => (
                      <div 
                        key={index} 
                        className="flex items-start p-2 bg-gray-50 rounded-lg border border-gray-200"
                      >
                        <FileText className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                        <div className="ml-2 text-xs">
                          <p className="font-medium text-gray-800">
                            {source.fileName.replace('.md.pdf', '').replace(/_/g, ' ')}
                          </p>
                          <p className="text-gray-500">
                            {source.folder.replace('-', ' ')} • Chunk {source.chunkNumber}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
            
            <p className={`text-xs mt-2 text-right ${
              message.sender === 'user' ? 'text-indigo-200' : 'text-gray-400'
            }`}>
              {new Date(message.timestamp).toLocaleTimeString([], { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}