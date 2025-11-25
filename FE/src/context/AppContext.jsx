import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const AIContext = createContext();

export const useAI = () => {
  const context = useContext(AIContext);
  if (!context) {
    throw new Error('useAI must be used within an AIProvider');
  }
  return context;
};

export const AIProvider = ({ children }) => {
  const [conversations, setConversations] = useState([]);
  const [currentConversation, setCurrentConversation] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [backendError, setBackendError] = useState(false);
  const { user } = useAuth();

  const API_KEY = 'sk-63df07bde8824895a1e5ff3bb3f8a748';
  const API_URL = 'https://api.deepseek.com/chat/completions';
  const BACKEND_URL = 'http://localhost:5000/api';

  // Load user conversations on component mount
  useEffect(() => {
    if (user) {
      loadUserConversations();
    } else {
      setConversations([]);
      setCurrentConversation(null);
    }
  }, [user]);

  const loadUserConversations = async () => {
    if (!user) return;
    
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${BACKEND_URL}/chat/conversations`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        setConversations(data.conversations || []);
        setBackendError(false);
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error loading conversations:', error);
      setBackendError(true);
      const localConversations = localStorage.getItem(`ai_conversations_${user.id}`);
      if (localConversations) {
        setConversations(JSON.parse(localConversations));
      }
    }
  };

  // Simulate AI response dengan context percakapan
  const simulateAIResponse = async (userMessage, conversationHistory = []) => {
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    const contextAwareResponses = [
      "Saya mendengar Anda. Mari kita lanjutkan pembicaraan ini. Apa lagi yang ingin Anda ceritakan?",
      "Terima kasih telah melanjutkan percakapan kita. Bagaimana perasaan Anda sekarang?",
      "Saya ingat percakapan kita sebelumnya. Ada perkembangan baru yang ingin Anda bagikan?",
      "Saya di sini terus mendengarkan Anda. Ceritakan lebih lanjut tentang apa yang Anda rasakan.",
      "Dari percakapan kita, saya memahami Anda sedang melalui masa sulit. Apa ada hal baru yang terjadi?",
      "Mari kita terus eksplorasi perasaan Anda bersama-sama. Ada yang ingin Anda tambahkan?"
    ];
    
    const firstTimeResponses = [
      "Halo! Saya di sini untuk mendengarkan Anda. Bagaimana perasaan Anda hari ini?",
      "Terima kasih telah memulai percakapan. Bisa ceritakan apa yang sedang Anda alami?",
      "Saya siap mendengarkan Anda. Apa yang membuat Anda ingin berbicara hari ini?",
      "Selamat datang! Sebagai asisten kesehatan mental, saya di sini untuk mendukung Anda.",
      "Hai! Mari kita bicara tentang apa yang sedang terjadi dalam hidup Anda."
    ];

    // Jika ada history, gunakan response yang melanjutkan percakapan
    if (conversationHistory.length > 2) {
      return contextAwareResponses[Math.floor(Math.random() * contextAwareResponses.length)];
    } else {
      return firstTimeResponses[Math.floor(Math.random() * firstTimeResponses.length)];
    }
  };

  const sendMessage = async (message, conversationId = null) => {
    if (!user) {
      throw new Error('User must be logged in to send messages');
    }

    setIsLoading(true);
    
    try {
      console.log('Mengirim pesan...');
      
      let aiResponse;
      let currentConv = conversations.find(conv => conv.id === conversationId);
      let conversationHistory = currentConv ? currentConv.messages : [];

      // Prepare messages history for context
      const messageHistory = conversationHistory.map(msg => ({
        role: msg.isUser ? 'user' : 'assistant',
        content: msg.content
      }));

      try {
        const response = await fetch(API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${API_KEY}`
          },
          body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [
              {
                role: 'system',
                content: `Anda adalah asisten kesehatan mental yang empatik dan profesional. 
                Berikan dukungan emosional, saran yang membangun, dan informasi yang akurat 
                tentang kesehatan mental. Gunakan bahasa Indonesia yang santun dan mudah dipahami.
                Jika masalah serius, sarankan untuk konsultasi dengan profesional.
                
                Context percakapan sebelumnya: ${JSON.stringify(messageHistory.slice(-6))}`
              },
              ...messageHistory.slice(-10), // Kirim 10 pesan terakhir sebagai context
              {
                role: 'user',
                content: message
              }
            ],
            max_tokens: 500,
            temperature: 0.7,
            stream: false
          })
        });

        if (response.ok) {
          const data = await response.json();
          aiResponse = data.choices[0].message.content;
        } else {
          throw new Error(`API Error: ${response.status}`);
        }
      } catch (apiError) {
        console.warn('DeepSeek API error, using fallback:', apiError);
        aiResponse = await simulateAIResponse(message, conversationHistory);
      }

      let currentConvId = conversationId;

      // Try to save to backend first
      try {
        const token = localStorage.getItem('token');
        
        if (!currentConvId) {
          // Create new conversation in backend
          const title = message.substring(0, 30) + (message.length > 30 ? '...' : '');
          const convResponse = await fetch(`${BACKEND_URL}/chat/conversations`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              title: title,
              message: message,
              aiResponse: aiResponse
            })
          });

          if (convResponse.ok) {
            const data = await convResponse.json();
            currentConvId = data.conversationId;
          } else {
            throw new Error('Backend save failed');
          }
        } else {
          // Add messages to existing conversation in backend
          await fetch(`${BACKEND_URL}/chat/messages`, {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              conversationId: currentConvId,
              message: message,
              aiResponse: aiResponse
            })
          });
        }

        await loadUserConversations();
        
      } catch (backendError) {
        console.warn('Backend save failed, using local storage:', backendError);
        saveToLocalStorage(message, aiResponse, currentConvId);
      }

      setCurrentConversation(currentConvId);
      return aiResponse;

    } catch (error) {
      console.error('Error sending message:', error);
      throw new Error('Maaf, terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const saveToLocalStorage = (message, aiResponse, conversationId = null) => {
    const newMessage = {
      id: Date.now(),
      content: message,
      isUser: true,
      timestamp: new Date()
    };

    const newAIResponse = {
      id: Date.now() + 1,
      content: aiResponse,
      isUser: false,
      timestamp: new Date()
    };

    let updatedConversations = [...conversations];
    let currentConvId = conversationId;

    if (!currentConvId) {
      const newConversation = {
        id: Date.now(),
        title: message.substring(0, 30) + (message.length > 30 ? '...' : ''),
        messages: [newMessage, newAIResponse],
        createdAt: new Date()
      };
      updatedConversations = [newConversation, ...updatedConversations];
      currentConvId = newConversation.id;
    } else {
      updatedConversations = updatedConversations.map(conv => 
        conv.id === currentConvId 
          ? { ...conv, messages: [...conv.messages, newMessage, newAIResponse] }
          : conv
      );
    }

    setConversations(updatedConversations);
    
    if (user) {
      localStorage.setItem(`ai_conversations_${user.id}`, JSON.stringify(updatedConversations));
    }

    return currentConvId;
  };

  const startNewConversation = () => {
    setCurrentConversation(null);
  };

  const deleteConversation = async (conversationId) => {
    try {
      const token = localStorage.getItem('token');
      await fetch(`${BACKEND_URL}/chat/conversations/${conversationId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
    } catch (error) {
      console.warn('Backend delete failed, deleting locally:', error);
    }

    const updatedConversations = conversations.filter(conv => conv.id !== conversationId);
    setConversations(updatedConversations);
    
    if (user) {
      localStorage.setItem(`ai_conversations_${user.id}`, JSON.stringify(updatedConversations));
    }
    
    if (currentConversation === conversationId) {
      setCurrentConversation(null);
    }
  };

  const value = {
    conversations,
    currentConversation,
    isLoading,
    backendError,
    sendMessage,
    startNewConversation,
    deleteConversation,
    setCurrentConversation,
    loadUserConversations
  };

  return (
    <AIContext.Provider value={value}>
      {children}
    </AIContext.Provider>
  );
};