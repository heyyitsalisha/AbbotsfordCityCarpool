/**
 * ============================================
 * MESSAGES PAGE
 * ============================================
 * 
 * Full-featured messaging with:
 * - Conversation list
 * - Real-time chat
 * - Message read status
 */

import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FiSend, 
  FiArrowLeft,
  FiCheck,
  FiCheckCircle,
  FiMoreVertical,
  FiPhone,
  FiInfo
} from 'react-icons/fi';
import { FaGraduationCap } from 'react-icons/fa';

export default function Messages() {
  const { conversationId } = useParams();
  const navigate = useNavigate();
  const { 
    getUserConversations, 
    getConversationMessages, 
    sendMessage,
    markMessagesAsRead,
    demoUserId,
    getDemoProfile
  } = useAuth();

  const [selectedConvo, setSelectedConvo] = useState(conversationId || null);
  const [newMessage, setNewMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

  // Get conversations
  const conversations = getUserConversations();

  // Load messages when conversation changes
  useEffect(() => {
    if (selectedConvo) {
      const convoMessages = getConversationMessages(selectedConvo);
      setMessages(convoMessages);
      markMessagesAsRead(selectedConvo);
    }
  }, [selectedConvo, getConversationMessages, markMessagesAsRead]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Poll for new messages
  useEffect(() => {
    if (!selectedConvo) return;

    const interval = setInterval(() => {
      const convoMessages = getConversationMessages(selectedConvo);
      if (convoMessages.length !== messages.length) {
        setMessages(convoMessages);
        markMessagesAsRead(selectedConvo);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [selectedConvo, messages.length, getConversationMessages, markMessagesAsRead]);

  // Handle send message
  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !selectedConvo) return;

    sendMessage(selectedConvo, newMessage.trim());
    setNewMessage('');
    
    // Refresh messages
    const convoMessages = getConversationMessages(selectedConvo);
    setMessages(convoMessages);
  };

  // Get selected conversation details
  const selectedConversation = conversations.find(c => c.id === selectedConvo);

  // Format time
  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays === 1) {
      return 'Yesterday';
    } else if (diffDays < 7) {
      return date.toLocaleDateString([], { weekday: 'short' });
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="h-[calc(100vh-64px)] bg-gray-50 flex">
      {/* Conversation List */}
      <div className={`w-full md:w-80 lg:w-96 bg-white border-r border-gray-200 flex flex-col ${
        selectedConvo ? 'hidden md:flex' : 'flex'
      }`}>
        {/* Header */}
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-800">Messages</h1>
        </div>

        {/* Conversations */}
        <div className="flex-1 overflow-y-auto">
          {conversations.length === 0 ? (
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FiSend className="text-2xl text-gray-400" />
              </div>
              <p className="text-gray-600 mb-2">No conversations yet</p>
              <p className="text-sm text-gray-500">
                Accept a match to start chatting!
              </p>
            </div>
          ) : (
            conversations.map((convo) => (
              <div
                key={convo.id}
                onClick={() => setSelectedConvo(convo.id)}
                className={`p-4 border-b border-gray-100 cursor-pointer transition-colors ${
                  selectedConvo === convo.id 
                    ? 'bg-primary-50' 
                    : 'hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={convo.otherUser?.photoURL || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
                      alt={convo.otherUser?.firstName}
                      className="w-12 h-12 rounded-xl object-cover"
                    />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-800 truncate">
                        {convo.otherUser?.firstName} {convo.otherUser?.lastName}
                      </h3>
                      <span className="text-xs text-gray-500">
                        {formatTime(convo.lastMessageTime)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-sm text-gray-600 truncate">
                        {convo.lastMessage}
                      </p>
                      {convo.unreadCount > 0 && (
                        <span className="ml-2 px-2 py-0.5 bg-primary-500 text-white text-xs rounded-full">
                          {convo.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className={`flex-1 flex flex-col ${
        selectedConvo ? 'flex' : 'hidden md:flex'
      }`}>
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="bg-white border-b border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setSelectedConvo(null)}
                    className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                  >
                    <FiArrowLeft />
                  </button>
                  <img
                    src={selectedConversation.otherUser?.photoURL}
                    alt={selectedConversation.otherUser?.firstName}
                    className="w-10 h-10 rounded-xl object-cover"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="font-semibold text-gray-800">
                        {selectedConversation.otherUser?.firstName} {selectedConversation.otherUser?.lastName}
                      </h2>
                      {selectedConversation.otherUser?.isVerified && (
                        <FiCheckCircle className="text-green-500 text-sm" />
                      )}
                      {selectedConversation.otherUser?.isUFVStudent && (
                        <FaGraduationCap className="text-blue-500 text-sm" />
                      )}
                    </div>
                    <p className="text-xs text-green-500 flex items-center gap-1">
                      <span className="w-2 h-2 bg-green-500 rounded-full" />
                      Online
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                    <FiPhone />
                  </button>
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                    <FiInfo />
                  </button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 bg-gray-50" style={{ maxHeight: 'calc(100vh - 200px)' }}>
              <div className="max-w-3xl mx-auto space-y-4">
                {messages.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-gray-500">
                      No messages yet. Say hi to start the conversation!
                    </p>
                  </div>
                ) : (
                  messages.map((message) => {
                    const isOwn = message.senderId === demoUserId;
                    return (
                      <div
                        key={message.id}
                        className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[75%] px-4 py-3 rounded-2xl ${
                            isOwn
                              ? 'bg-primary-500 text-white rounded-br-md'
                              : 'bg-white text-gray-800 rounded-bl-md shadow-sm'
                          }`}
                        >
                          <p className="leading-relaxed">{message.text}</p>
                          <div className={`flex items-center justify-end gap-1 mt-1 text-xs ${
                            isOwn ? 'text-white/70' : 'text-gray-400'
                          }`}>
                            <span>{formatTime(message.timestamp)}</span>
                            {isOwn && (
                              <FiCheck className={message.read ? 'text-blue-300' : ''} />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Message Input */}
            <div className="bg-white border-t border-gray-200 p-4">
              <form onSubmit={handleSend} className="max-w-3xl mx-auto flex gap-3">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  disabled={!newMessage.trim()}
                  className="px-6 py-3 bg-primary-500 text-white rounded-xl font-medium hover:bg-primary-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FiSend />
                </button>
              </form>
            </div>
          </>
        ) : (
          // No conversation selected
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FiSend className="text-3xl text-gray-400" />
              </div>
              <h2 className="text-xl font-semibold text-gray-800 mb-2">
                Select a Conversation
              </h2>
              <p className="text-gray-600">
                Choose a chat from the list to start messaging
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
