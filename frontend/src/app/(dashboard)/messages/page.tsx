'use client';

import { useState } from 'react';

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(0);
  const [messageText, setMessageText] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Mock conversations data
  const conversations = [
    {
      id: 1,
      user: {
        name: 'TechCorp Solutions',
        avatar: '/api/placeholder/40/40',
        online: true,
        verified: true
      },
      lastMessage: 'Hi! I really liked your proposal for the e-commerce project. Can we discuss the timeline?',
      lastMessageTime: '2 hours ago',
      unreadCount: 2,
      project: 'E-commerce Website Development',
      projectBudget: '₹45,000 - ₹80,000'
    },
    {
      id: 2,
      user: {
        name: 'StartupXYZ',
        avatar: '/api/placeholder/40/40',
        online: false,
        verified: false
      },
      lastMessage: 'The design looks great! When can you start working on the mobile app?',
      lastMessageTime: '1 day ago',
      unreadCount: 0,
      project: 'Mobile App UI/UX Design',
      projectBudget: '₹25,000 - ₹45,000'
    },
    {
      id: 3,
      user: {
        name: 'Enterprise Ltd',
        avatar: '/api/placeholder/40/40',
        online: true,
        verified: true
      },
      lastMessage: 'Thanks for the database optimization work. The performance has improved significantly!',
      lastMessageTime: '3 days ago',
      unreadCount: 0,
      project: 'Database Optimization & Migration',
      projectBudget: '₹35,000 - ₹60,000'
    },
    {
      id: 4,
      user: {
        name: 'Architect Studio',
        avatar: '/api/placeholder/40/40',
        online: false,
        verified: true
      },
      lastMessage: 'The 3D renders are exactly what we were looking for. Great work!',
      lastMessageTime: '1 week ago',
      unreadCount: 0,
      project: '3D Architectural Visualization',
      projectBudget: '₹80,000 - ₹1,50,000'
    }
  ];

  // Mock messages data
  const messages = [
    {
      id: 1,
      sender: 'client',
      text: 'Hi! I really liked your proposal for the e-commerce project. Can we discuss the timeline?',
      time: '2 hours ago',
      status: 'read'
    },
    {
      id: 2,
      sender: 'me',
      text: 'Thank you! I\'m glad you liked the proposal. I can start working on this project next week. What\'s your preferred timeline?',
      time: '1 hour ago',
      status: 'read'
    },
    {
      id: 3,
      sender: 'client',
      text: 'That sounds perfect! We\'re looking to launch in about 2-3 months. Is that realistic with your schedule?',
      time: '45 minutes ago',
      status: 'read'
    },
    {
      id: 4,
      sender: 'me',
      text: 'Yes, 2-3 months is definitely achievable. I can break it down into phases: Phase 1 (UI/UX) - 3 weeks, Phase 2 (Frontend) - 4 weeks, Phase 3 (Backend) - 4 weeks, Phase 4 (Testing & Deployment) - 2 weeks.',
      time: '30 minutes ago',
      status: 'read'
    },
    {
      id: 5,
      sender: 'client',
      text: 'That breakdown looks great! Can you send me a detailed project plan with milestones and deliverables?',
      time: '15 minutes ago',
      status: 'delivered'
    },
    {
      id: 6,
      sender: 'client',
      text: 'Also, what payment terms do you prefer? We can do milestone-based payments.',
      time: '10 minutes ago',
      status: 'delivered'
    }
  ];

  const filteredConversations = conversations.filter(conversation =>
    conversation.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    conversation.project.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendMessage = () => {
    if (messageText.trim()) {
      // TODO: Implement message sending logic
      console.log('Sending message:', messageText);
      setMessageText('');
    }
  };

  const selectedConv = conversations[selectedConversation];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
              <p className="text-sm text-gray-600">Communicate with clients and manage your projects</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-soft overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-3 h-[600px]">
            {/* Conversations List */}
            <div className="lg:col-span-1 border-r border-gray-200">
              {/* Search */}
              <div className="p-4 border-b border-gray-200">
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search conversations..."
                    className="input w-full pl-10"
                  />
                  <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Conversations */}
              <div className="overflow-y-auto h-[calc(600px-80px)]">
                {filteredConversations.map((conversation, index) => (
                  <div
                    key={conversation.id}
                    onClick={() => setSelectedConversation(index)}
                    className={`p-4 border-b border-gray-100 cursor-pointer transition-colors hover:bg-gray-50 ${
                      selectedConversation === index ? 'bg-primary-50 border-primary-200' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="relative">
                        <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                          <span className="text-primary-700 font-medium text-sm">
                            {conversation.user.name.charAt(0)}
                          </span>
                        </div>
                        {conversation.user.online && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success-500 border-2 border-white rounded-full"></div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          <h3 className="font-medium text-gray-900 truncate">
                            {conversation.user.name}
                          </h3>
                          {conversation.user.verified && (
                            <span className="text-success-600 text-sm">✓</span>
                          )}
                        </div>
                        
                        <p className="text-sm text-gray-600 truncate mb-1">
                          {conversation.lastMessage}
                        </p>
                        
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>{conversation.lastMessageTime}</span>
                          {conversation.unreadCount > 0 && (
                            <span className="bg-primary-600 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                              {conversation.unreadCount}
                            </span>
                          )}
                        </div>
                        
                        <div className="mt-2 text-xs text-gray-500">
                          <div className="truncate">{conversation.project}</div>
                          <div className="font-medium text-primary-600">{conversation.projectBudget}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="lg:col-span-2 flex flex-col">
              {selectedConv ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200 bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-primary-700 font-medium text-sm">
                              {selectedConv.user.name.charAt(0)}
                            </span>
                          </div>
                          {selectedConv.user.online && (
                            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-success-500 border-2 border-white rounded-full"></div>
                          )}
                        </div>
                        
                        <div>
                          <h3 className="font-medium text-gray-900">{selectedConv.user.name}</h3>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <span>{selectedConv.user.online ? 'Online' : 'Offline'}</span>
                            {selectedConv.user.verified && (
                              <>
                                <span>•</span>
                                <span className="text-success-600">Verified Client</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                        </button>
                        <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.sender === 'me'
                              ? 'bg-primary-600 text-white'
                              : 'bg-gray-100 text-gray-900'
                          }`}
                        >
                          <p className="text-sm">{message.text}</p>
                          <div className={`flex items-center justify-between mt-2 text-xs ${
                            message.sender === 'me' ? 'text-primary-100' : 'text-gray-500'
                          }`}>
                            <span>{message.time}</span>
                            {message.sender === 'me' && (
                              <span className="flex items-center space-x-1">
                                {message.status === 'sent' && (
                                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                )}
                                {message.status === 'delivered' && (
                                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                )}
                                {message.status === 'read' && (
                                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                )}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-gray-200">
                    <div className="flex items-center space-x-3">
                      <button className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                        </svg>
                      </button>
                      
                      <div className="flex-1">
                        <input
                          type="text"
                          value={messageText}
                          onChange={(e) => setMessageText(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                          placeholder="Type your message..."
                          className="input w-full"
                        />
                      </div>
                      
                      <button
                        onClick={handleSendMessage}
                        disabled={!messageText.trim()}
                        className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-gray-400 text-6xl mb-4">💬</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                    <p className="text-gray-600">
                      Choose a conversation from the list to start messaging
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}





