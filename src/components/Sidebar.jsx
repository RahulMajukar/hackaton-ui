import { 
  MessageSquare, Lightbulb, Users, HeartHandshake, FileCheck, 
  Briefcase, Clock, Plane, Shield, DollarSign, X, ChevronRight 
} from 'lucide-react';
import { useState } from 'react';

// Expanded policy questions categorized by department
const suggestedQuestions = [
  // HR Policies
  {
    category: "HR Policies",
    questions: [
      { id: 1, text: "How much parental leave do I get as a full-time employee?", icon: HeartHandshake },
      { id: 2, text: "What's our policy on remote work?", icon: Users },
      { id: 3, text: "How do I request annual leave?", icon: FileCheck },
      { id: 4, text: "Explain FMLA eligibility requirements", icon: Shield },
      { id: 5, text: "What bereavement leave am I entitled to?", icon: Clock }
    ]
  },
  // Benefits
  {
    category: "Benefits",
    questions: [
      { id: 6, text: "What health insurance plans are available?", icon: Shield },
      { id: 7, text: "How does our 401(k) matching work?", icon: DollarSign },
      { id: 8, text: "What wellness programs does NovaTech offer?", icon: HeartHandshake },
      { id: 9, text: "Explain our tuition reimbursement policy", icon: Briefcase }
    ]
  },
  // Workplace
  {
    category: "Workplace",
    questions: [
      { id: 10, text: "What is the equipment allowance for remote workers?", icon: Briefcase },
      { id: 11, text: "How do I report a workplace safety concern?", icon: Shield },
      { id: 12, text: "What are the office hours and core collaboration times?", icon: Clock },
      { id: 13, text: "Can I bring my pet to the office?", icon: Users }
    ]
  },
  // Time Off
  {
    category: "Time Off",
    questions: [
      { id: 14, text: "How do I carry over unused vacation days?", icon: Plane },
      { id: 15, text: "What happens to my PTO when I leave the company?", icon: FileCheck },
      { id: 16, text: "How do I request time off for jury duty?", icon: Shield },
      { id: 17, text: "What holidays does NovaTech observe?", icon: Clock }
    ]
  }
];

export default function Sidebar({ onQuestionSelect, onClose }) {
  const [activeQuestion, setActiveQuestion] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState({
    "HR Policies": true,
    "Benefits": true,
    "Workplace": true,
    "Time Off": true
  });

  const toggleCategory = (category) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const handleQuestionClick = (question) => {
    setActiveQuestion(question.id);
    onQuestionSelect(question.text);
    
    // Reset active state after animation
    setTimeout(() => setActiveQuestion(null), 300);
  };

  return (
    <div className="w-full md:w-80 bg-gray-800 text-white flex flex-col h-full border-r border-gray-700">
      {/* Header with close button for mobile */}
      <div className="p-4 md:p-5 border-b border-gray-700 flex justify-between items-center">
        <div className="flex items-center">
          <Lightbulb className="w-6 h-6 mr-2 text-amber-400" />
          <h2 className="text-xl font-bold">Policy Assistant</h2>
        </div>
        <button 
          onClick={onClose}
          className="md:hidden text-gray-400 hover:text-white p-1"
          aria-label="Close menu"
        >
          <X className="w-6 h-6" />
        </button>
      </div>
      
      <div className="p-4 overflow-y-auto flex-1">
        <div className="space-y-4">
          {suggestedQuestions.map((category) => (
            <div key={category.category} className="bg-gray-700/50 rounded-xl p-3">
              <button
                onClick={() => toggleCategory(category.category)}
                className="flex justify-between items-center w-full text-left px-2 py-2 rounded-lg hover:bg-gray-700 transition-colors"
              >
                <div className="flex items-center">
                  <span className="font-bold text-indigo-300 mr-2">•</span>
                  <span className="font-medium">{category.category}</span>
                </div>
                {expandedCategories[category.category] ? (
                  <ChevronRight className="w-4 h-4 transform rotate-90 text-gray-400" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                )}
              </button>
              
              {expandedCategories[category.category] && (
                <div className="mt-2 space-y-2 pl-2 border-l-2 border-indigo-500/30">
                  {category.questions.map((question) => {
                    const Icon = question.icon;
                    return (
                      <button
                        key={question.id}
                        onClick={() => handleQuestionClick(question)}
                        disabled={activeQuestion === question.id}
                        className={`w-full text-left p-3 rounded-lg flex items-start transition-all ${
                          activeQuestion === question.id
                            ? 'bg-indigo-600 transform scale-[0.99] shadow-md'
                            : 'bg-gray-700 hover:bg-gray-600/80'
                        } border border-gray-600 disabled:opacity-70 group`}
                      >
                        <div className="mr-3 mt-1 flex-shrink-0">
                          <Icon className={`w-4 h-4 ${
                            activeQuestion === question.id 
                              ? 'text-white' 
                              : 'text-indigo-300 group-hover:text-indigo-200'
                          }`} />
                        </div>
                        <span className={`text-sm ${
                          activeQuestion === question.id ? 'text-white' : 'text-gray-200'
                        }`}>{question.text}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      
      <div className="p-4 border-t border-gray-700 bg-gray-900">
        <div className="flex items-center text-sm text-gray-300">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
          <span>Policy Assistant • Online</span>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Answers based on NovaTech policies updated May 2024 • v2.1
        </p>
      </div>
    </div>
  );
}