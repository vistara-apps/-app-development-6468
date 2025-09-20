import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import Button from './Button';
import Input from './Input';

const AgentChat = ({ variant = 'withInput', onComplete, className = '' }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi! I'm your AI adoption assistant. I'll help you find the perfect furry friend! 🐾",
      sender: 'bot',
      timestamp: new Date(),
    },
    {
      id: 2,
      text: "Let's start with some questions about your lifestyle and preferences. What type of pet are you looking for?",
      sender: 'bot',
      timestamp: new Date(),
    }
  ]);
  
  const [currentInput, setCurrentInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [preferences, setPreferences] = useState({});
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const messagesEndRef = useRef(null);
  
  const questions = [
    {
      key: 'species',
      text: "What type of pet are you looking for?",
      options: ['Dog', 'Cat', 'Either']
    },
    {
      key: 'energyLevel',
      text: "What energy level would you prefer?",
      options: ['Low', 'Medium', 'High']
    },
    {
      key: 'hasKids',
      text: "Do you have children at home?",
      options: ['Yes', 'No']
    },
    {
      key: 'hasOtherPets',
      text: "Do you have other pets?",
      options: ['Yes', 'No']
    },
    {
      key: 'livingSpace',
      text: "What's your living situation?",
      options: ['Apartment', 'House with yard', 'House without yard']
    }
  ];
  
  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };
  
  const addMessage = (text, sender = 'user') => {
    const newMessage = {
      id: Date.now(),
      text,
      sender,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
  };
  
  const handleQuickReply = (option, questionKey) => {
    addMessage(option);
    
    const newPrefs = { ...preferences };
    if (questionKey === 'species') {
      newPrefs.species = option === 'Either' ? null : option;
    } else if (questionKey === 'energyLevel') {
      newPrefs.energyLevel = option.toLowerCase();
    } else if (questionKey === 'hasKids') {
      newPrefs.hasKids = option === 'Yes';
    } else if (questionKey === 'hasOtherPets') {
      newPrefs.hasOtherPets = option === 'Yes';
    } else if (questionKey === 'livingSpace') {
      newPrefs.livingSpace = option;
    }
    
    setPreferences(newPrefs);
    
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        addMessage(questions[currentQuestion + 1].text, 'bot');
      } else {
        addMessage("Perfect! Based on your preferences, I'll find your ideal matches. Let me search our database... 🔍", 'bot');
        setTimeout(() => {
          onComplete?.(newPrefs);
        }, 2000);
      }
    }, 1000);
  };
  
  const handleSendMessage = () => {
    if (!currentInput.trim()) return;
    
    addMessage(currentInput);
    setCurrentInput('');
    
    // Simple bot response logic
    setTimeout(() => {
      if (currentQuestion < questions.length) {
        addMessage(questions[currentQuestion].text, 'bot');
      }
    }, 1000);
  };
  
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };
  
  if (variant === 'static') {
    return (
      <div className={`bg-app-surface rounded-app-lg p-4 ${className}`}>
        <div className="flex items-center space-x-2 mb-3">
          <div className="w-8 h-8 bg-app-primary rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-medium text-app-text-primary">AI Assistant</p>
            <p className="text-xs text-app-text-secondary">Ready to help</p>
          </div>
        </div>
        <p className="app-body text-sm">Start a conversation to find your perfect pet match using our AI-powered recommendations!</p>
      </div>
    );
  }
  
  return (
    <div className={`bg-app-surface rounded-app-lg shadow-app-card ${className}`}>
      {/* Chat Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-app-primary rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-app-text-primary">AI Adoption Assistant</h3>
            <p className="text-sm text-app-text-secondary">Finding your perfect match</p>
          </div>
        </div>
      </div>
      
      {/* Messages */}
      <div className="h-80 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-xs ${
              message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
            }`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.sender === 'user' ? 'bg-app-accent' : 'bg-app-primary'
              }`}>
                {message.sender === 'user' ? 
                  <User className="w-4 h-4 text-white" /> : 
                  <Bot className="w-4 h-4 text-white" />
                }
              </div>
              <div className={`px-3 py-2 rounded-app-md ${
                message.sender === 'user' 
                  ? 'bg-app-accent text-white' 
                  : 'bg-gray-100 text-app-text-primary'
              }`}>
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          </div>
        ))}
        
        {/* Quick Reply Options */}
        {currentQuestion < questions.length && (
          <div className="flex justify-start">
            <div className="flex flex-col space-y-2 max-w-xs">
              {questions[currentQuestion].options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleQuickReply(option, questions[currentQuestion].key)}
                  className="px-3 py-2 text-sm bg-white border border-app-primary text-app-primary rounded-app-md hover:bg-app-primary hover:text-white transition-colors text-left"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>
      
      {/* Input */}
      {variant === 'withInput' && (
        <div className="p-4 border-t border-gray-200">
          <div className="flex space-x-2">
            <Input
              placeholder="Type your message..."
              value={currentInput}
              onChange={(e) => setCurrentInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!currentInput.trim()}
              className="px-3"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentChat;