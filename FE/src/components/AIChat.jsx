import React, { useState, useRef, useEffect } from 'react';
import { useAI } from '../context/AIContext'; // Pastikan path ini benar
import { useAuth } from '../context/AuthContext';

const AIChat = () => {
  const [inputMessage, setInputMessage] = useState('');
  const [error, setError] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const { 
    conversations, 
    currentConversation, 
    isLoading, 
    backendError,
    sendMessage, 
    startNewConversation,
    deleteConversation,
    clearAllConversations,
    setCurrentConversation 
  } = useAI();
  
  const { user } = useAuth();

  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const deleteTimeoutRef = useRef(null);

  const currentConv = conversations.find(conv => conv.id === currentConversation);

  // Scroll functions
  const scrollToBottom = (behavior = 'smooth') => {
    if (autoScroll && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ 
        behavior: behavior,
        block: 'end'
      });
    }
  };

  const handleScroll = () => {
    if (chatContainerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
      const isNearBottom = scrollHeight - scrollTop - clientHeight < 100;
      setAutoScroll(isNearBottom);
    }
  };

  useEffect(() => {
    scrollToBottom('auto');
  }, [currentConv?.messages]);

  useEffect(() => {
    const container = chatContainerRef.current;
    if (container) {
      container.addEventListener('scroll', handleScroll);
      return () => container.removeEventListener('scroll', handleScroll);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (deleteTimeoutRef.current) {
        clearTimeout(deleteTimeoutRef.current);
      }
    };
  }, []);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim() || isLoading) return;

    setError('');
    const messageToSend = inputMessage.trim();
    setInputMessage('');
    setAutoScroll(true);

    try {
      await sendMessage(messageToSend, currentConversation);
    } catch (error) {
      console.error('Error in handleSendMessage:', error);
      setError(error.message || 'Terjadi kesalahan saat mengirim pesan');
    }
  };

  const handleSuggestedTopic = async (topic) => {
    setError('');
    setInputMessage('');
    setAutoScroll(true);
    
    try {
      await sendMessage(topic, currentConversation);
    } catch (error) {
      console.error('Error in handleSuggestedTopic:', error);
      setError(error.message || 'Terjadi kesalahan saat mengirim pesan');
    }
  };

  const handleDeleteClick = (conversationId, e) => {
    e.stopPropagation();
    setShowDeleteConfirm(conversationId);
    
    deleteTimeoutRef.current = setTimeout(() => {
      setShowDeleteConfirm(null);
    }, 3000);
  };

  const handleConfirmDelete = (conversationId) => {
    deleteConversation(conversationId);
    setShowDeleteConfirm(null);
    clearTimeout(deleteTimeoutRef.current);
  };

  const handleCancelDelete = () => {
    setShowDeleteConfirm(null);
    clearTimeout(deleteTimeoutRef.current);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  const handleNewConversation = () => {
    startNewConversation();
    setAutoScroll(true);
  };

  const scrollToBottomButton = () => {
    setAutoScroll(true);
    scrollToBottom('smooth');
  };

  const suggestedTopics = [
    "Halo, bisa bantu saya dengan masalah kecemasan?",
    "Saya merasa sangat stres dengan pekerjaan",
    "Bagaimana cara mengatasi insomnia?",
    "Saya sering merasa sedih tanpa alasan yang jelas",
    "Tips untuk meningkatkan kesehatan mental sehari-hari",
    "Sulit berkonsentrasi dan selalu merasa lelah"
  ];

  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Login Diperlukan</h2>
            <p className="text-gray-600 mb-6">
              Silakan login terlebih dahulu untuk menggunakan fitur chat AI.
            </p>
            <a 
              href="/login" 
              className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition duration-200"
            >
              Login Sekarang
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg border border-blue-200">
            <span className="text-4xl">🧠</span>
          </div>
          <h1 className="text-4xl font-bold mb-4 text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            AI Mental Health Assistant
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Dapatkan dukungan emosional 24/7 dari asisten AI yang memahami dan peduli dengan kesehatan mental Anda.
          </p>
        </div>

        {/* Status Indicators */}
        <div className="flex justify-center gap-4 mb-6">
          {backendError && (
            <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-2 rounded-full text-sm flex items-center gap-2">
              <span>⚠️</span>
              <span>Mode Offline</span>
            </div>
          )}
          {conversations.length > 0 && (
            <div className="bg-blue-100 border border-blue-400 text-blue-700 px-4 py-2 rounded-full text-sm flex items-center gap-2">
              <span>💬</span>
              <span>{conversations.length} Percakapan</span>
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6 text-center max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2">
              <span>❌</span>
              <span>{error}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="xl:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 h-full border border-gray-200">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold text-gray-800">Percakapan</h2>
                <div className="flex gap-2">
                  <button
                    onClick={handleNewConversation}
                    className="bg-blue-500 text-white px-3 py-2 rounded-lg hover:bg-blue-600 transition duration-200 text-sm font-medium flex items-center gap-1"
                    disabled={isLoading}
                  >
                    <span>+</span>
                    <span>Baru</span>
                  </button>
                </div>
              </div>
              
              <div className="space-y-3 max-h-[500px] overflow-y-auto">
                {conversations.map(conv => (
                  <div
                    key={conv.id}
                    className={`p-4 rounded-xl cursor-pointer transition-all duration-200 border-2 ${
                      currentConversation === conv.id 
                        ? 'bg-gradient-to-r from-blue-50 to-blue-100 border-blue-500 shadow-lg transform scale-[1.02]' 
                        : 'bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300 hover:shadow-md'
                    } ${isLoading ? 'opacity-60' : ''}`}
                    onClick={() => !isLoading && setCurrentConversation(conv.id)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-800 text-sm line-clamp-2 leading-tight">
                          {conv.title}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {conv.messages?.length || 0} pesan • {new Date(conv.createdAt).toLocaleDateString('id-ID')}
                        </p>
                      </div>
                      
                      {showDeleteConfirm === conv.id ? (
                        <div className="flex gap-1 flex-shrink-0 ml-2">
                          <button
                            onClick={() => handleConfirmDelete(conv.id)}
                            className="w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition duration-200 shadow-sm"
                            title="Ya, hapus"
                          >
                            ✓
                          </button>
                          <button
                            onClick={handleCancelDelete}
                            className="w-7 h-7 bg-gray-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-gray-600 transition duration-200 shadow-sm"
                            title="Batal"
                          >
                            ×
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={(e) => handleDeleteClick(conv.id, e)}
                          className="text-gray-400 hover:text-red-500 transition duration-200 flex-shrink-0 ml-2 group relative"
                          disabled={isLoading}
                          title="Hapus percakapan"
                        >
                          <div className="w-7 h-7 rounded-full flex items-center justify-center group-hover:bg-red-50 transition duration-200">
                            🗑️
                          </div>
                        </button>
                      )}
                    </div>
                    
                    {showDeleteConfirm === conv.id && (
                      <div className="mt-2 bg-red-50 border border-red-200 rounded-lg p-2 animate-pulse">
                        <p className="text-red-700 text-xs text-center font-medium">
                          Hapus percakapan?
                        </p>
                      </div>
                    )}
                  </div>
                ))}
                
                {conversations.length === 0 && (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 border border-gray-300">
                      <span className="text-2xl">💬</span>
                    </div>
                    <p className="text-gray-500 font-medium mb-2">
                      Belum ada percakapan
                    </p>
                    <p className="text-gray-400 text-sm">
                      Mulai percakapan baru dengan AI
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="xl:col-span-3">
            <div className="bg-white rounded-2xl shadow-lg h-[600px] flex flex-col border border-gray-200">
              {/* Messages Area */}
              <div 
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto p-6 space-y-4 relative"
              >
                {!currentConv ? (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 border border-blue-200">
                      <span className="text-3xl">💭</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-gray-800">
                      Mulai Percakapan Baru
                    </h3>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto text-lg">
                      Pilih topik di bawah atau tulis keluhan Anda. Asisten AI kami siap membantu dengan masalah kesehatan mental Anda.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto">
                      {suggestedTopics.map((topic, index) => (
                        <button
                          key={index}
                          onClick={() => handleSuggestedTopic(topic)}
                          disabled={isLoading}
                          className="p-4 text-left bg-white rounded-xl hover:bg-blue-50 transition duration-200 border-2 border-blue-100 disabled:opacity-50 disabled:cursor-not-allowed group transform hover:scale-[1.02] hover:shadow-md"
                        >
                          <p className="text-gray-800 group-hover:text-blue-700 font-medium">{topic}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    {currentConv.messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl p-4 shadow-sm transition-all duration-200 ${
                            message.isUser
                              ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-br-none shadow-blue-200'
                              : 'bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800 rounded-bl-none border border-gray-200 shadow-gray-200'
                          } hover:shadow-md`}
                        >
                          <p className="whitespace-pre-wrap leading-relaxed text-[15px]">
                            {message.content}
                          </p>
                          <p className={`text-xs mt-3 font-medium ${
                            message.isUser ? 'text-blue-200' : 'text-gray-500'
                          }`}>
                            {new Date(message.timestamp).toLocaleTimeString('id-ID', {
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                    
                    {/* Loading Indicator */}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 text-gray-800 rounded-2xl rounded-bl-none p-4 border border-gray-200 shadow-sm">
                          <div className="flex items-center space-x-3">
                            <div className="flex space-x-1">
                              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
                              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                              <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                            <span className="text-sm text-gray-600 font-medium">AI sedang memproses...</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                )}
                <div ref={messagesEndRef} />
                
                {/* Scroll to bottom button */}
                {!autoScroll && (
                  <button
                    onClick={scrollToBottomButton}
                    className="fixed bottom-32 right-8 bg-blue-500 text-white p-3 rounded-full shadow-lg hover:bg-blue-600 transition duration-200 z-10"
                    title="Scroll ke bawah"
                  >
                    <span className="text-lg">⬇️</span>
                  </button>
                )}
              </div>

              {/* Input Area */}
              <div className="border-t border-gray-200 p-6 bg-gradient-to-r from-gray-50 to-blue-50 rounded-b-2xl">
                <form onSubmit={handleSendMessage} className="flex gap-4">
                  <div className="flex-1 relative">
                    <textarea
                      value={inputMessage}
                      onChange={(e) => setInputMessage(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Tulis keluhan atau pertanyaan Anda..."
                      className="w-full px-4 py-3 border border-gray-300 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none pr-24 bg-white shadow-sm"
                      disabled={isLoading}
                      rows="1"
                      style={{
                        minHeight: '52px',
                        maxHeight: '120px'
                      }}
                    />
                    <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-xs">
                      ⏎ Enter
                    </div>
                  </div>
                  <button
                    type="submit"
                    disabled={!inputMessage.trim() || isLoading}
                    className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-8 py-3 rounded-2xl hover:from-blue-600 hover:to-blue-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition duration-200 font-semibold flex items-center gap-2 min-w-[120px] justify-center shadow-lg hover:shadow-xl transform hover:scale-105 disabled:transform-none"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Mengirim...</span>
                      </>
                    ) : (
                      <>
                        <span>Kirim</span>
                        <span className="text-lg">🚀</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChat;