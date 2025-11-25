import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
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
  const [streamingMessage, setStreamingMessage] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const { user } = useAuth();

 const API_KEY = 'AIzaSyBnAXCfjSAIblyM8Ud6Bx4VyNQYktXRwqs';
const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`;
  

  // Load conversations dengan useCallback untuk prevent infinite loops
  const loadUserConversations = useCallback(async () => {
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
      // Load from localStorage as fallback
      const localConversations = localStorage.getItem(`ai_conversations_${user.id}`);
      if (localConversations) {
        try {
          setConversations(JSON.parse(localConversations));
        } catch (e) {
          console.error('Error parsing local conversations:', e);
          setConversations([]);
        }
      }
    }
  }, [user]);

  // Load conversations on mount and when user changes
  useEffect(() => {
    loadUserConversations();
  }, [loadUserConversations]);

  // Enhanced AI response simulation dengan context awareness
  const simulateAIResponse = useCallback(async (userMessage, conversationHistory = []) => {
    // Simulate typing delay
    const baseDelay = 800 + Math.random() * 1200;
    await new Promise(resolve => setTimeout(resolve, baseDelay));

    // Context-aware responses
    const contextResponses = {
      greeting: [
        "Halo! Senang bisa berbicara dengan Anda. Ada yang bisa saya bantu?",
        "Hai! Saya di sini untuk mendengarkan Anda. Bagaimana kabar Anda hari ini?",
        "Selamat datang! Saya siap membantu dengan masalah kesehatan mental Anda."
      ],
      followUp: [
        "Terima kasih telah melanjutkan percakapan kita. Ada perkembangan baru?",
        "Saya ingat percakapan kita sebelumnya. Mari kita lanjutkan pembicaraan ini.",
        "Dari pembicaraan kita, saya memahami situasi Anda. Apa yang ingin Anda tambahkan?"
      ],
      emotionalSupport: [
        "Saya memahami perasaan Anda. Setiap emosi adalah valid dan penting.",
        "Terima kasih telah berbagi perasaan Anda. Mari kita eksplorasi bersama.",
        "Saya di sini untuk mendukung Anda melalui masa sulit ini."
      ],
      stress: [
        "Stres adalah hal yang wajar. Mari kita cari cara untuk mengelolanya bersama.",
        "Saya mendengar Anda sedang stres. Bisa ceritakan lebih detail?",
        "Mari kita bicarakan sumber stres Anda dan cari solusinya."
      ],
      anxiety: [
        "Kecemasan bisa sangat melelahkan. Mari kita cari teknik untuk menenangkan pikiran.",
        "Saya memahami kecemasan Anda. Pernapasan dalam bisa membantu.",
        "Kecemasan adalah respons alami. Mari kita identifikasi pemicunya."
      ],
      default: [
        "Saya mendengarkan Anda. Ceritakan lebih banyak tentang apa yang Anda rasakan.",
        "Terima kasih telah berbagi. Mari kita eksplorasi perasaan ini lebih dalam.",
        "Saya di sini untuk Anda. Apa yang sedang terjadi dalam hidup Anda?"
      ]
    };

    // Analyze message content and conversation history
    const message = userMessage.toLowerCase();
    const hasHistory = conversationHistory.length > 2;
    
    let responseCategory = 'default';
    
    if (hasHistory) {
      responseCategory = 'followUp';
    } else if (message.includes('halo') || message.includes('hai') || message.includes('hello')) {
      responseCategory = 'greeting';
    } else if (message.includes('stres') || message.includes('tekanan')) {
      responseCategory = 'stress';
    } else if (message.includes('cemas') || message.includes('khawatir') || message.includes('takut')) {
      responseCategory = 'anxiety';
    } else if (message.includes('sedih') || message.includes('marah') || message.includes('kesal')) {
      responseCategory = 'emotionalSupport';
    }

    const responses = contextResponses[responseCategory] || contextResponses.default;
    return responses[Math.floor(Math.random() * responses.length)];
  }, []);

  // Stream AI response for better UX
  const streamAIResponse = async (message, conversationHistory = []) => {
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
              Context percakapan: ${JSON.stringify(conversationHistory.slice(-6))}`
            },
            ...conversationHistory.slice(-8).map(msg => ({
              role: msg.isUser ? 'user' : 'assistant',
              content: msg.content
            })),
            {
              role: 'user',
              content: message
            }
          ],
          max_tokens: 800,
          temperature: 0.7,
          stream: false
        })
      });

      if (response.ok) {
        const data = await response.json();
        return data.choices[0].message.content;
      } else {
        throw new Error(`API Error: ${response.status}`);
      }
    } catch (error) {
      console.warn('DeepSeek API error:', error);
      throw error;
    }
  };

  // Enhanced message sending dengan real-time updates
  const sendMessage = async (message, conversationId = null) => {
    if (!user) {
      throw new Error('User must be logged in to send messages');
    }

    setIsLoading(true);
    setStreamingMessage('');
    setIsStreaming(false);
    
    try {
      console.log('🔄 Mengirim pesan...');
      
      const currentConv = conversations.find(conv => conv.id === conversationId);
      const conversationHistory = currentConv ? currentConv.messages : [];
      
      // Immediately add user message to UI
      const userMessageObj = {
        id: Date.now(),
        content: message,
        isUser: true,
        timestamp: new Date()
      };

      let updatedConversations = [...conversations];
      let currentConvId = conversationId;

      // Create or update conversation with user message
      if (!currentConvId) {
        const newConversation = {
          id: Date.now(),
          title: message.substring(0, 40) + (message.length > 40 ? '...' : ''),
          messages: [userMessageObj],
          createdAt: new Date()
        };
        updatedConversations = [newConversation, ...updatedConversations];
        currentConvId = newConversation.id;
        setCurrentConversation(currentConvId);
      } else {
        updatedConversations = updatedConversations.map(conv => 
          conv.id === currentConvId 
            ? { ...conv, messages: [...conv.messages, userMessageObj] }
            : conv
        );
      }

      setConversations(updatedConversations);
      updateLocalStorage(updatedConversations);

      // Get AI response
      let aiResponse;
      try {
        aiResponse = await streamAIResponse(message, conversationHistory);
      } catch (apiError) {
        console.warn('Using simulated response:', apiError);
        aiResponse = await simulateAIResponse(message, conversationHistory);
      }

      // Add AI response to conversation
      const aiMessageObj = {
        id: Date.now() + 1,
        content: aiResponse,
        isUser: false,
        timestamp: new Date()
      };

      const finalConversations = updatedConversations.map(conv => 
        conv.id === currentConvId 
          ? { ...conv, messages: [...conv.messages, aiMessageObj] }
          : conv
      );

      setConversations(finalConversations);
      updateLocalStorage(finalConversations);

      // Save to backend if available
      try {
        await saveToBackend(message, aiResponse, currentConvId);
      } catch (backendError) {
        console.warn('Backend save failed:', backendError);
      }

      return aiResponse;

    } catch (error) {
      console.error('❌ Error sending message:', error);
      throw new Error('Maaf, terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsLoading(false);
      setStreamingMessage('');
      setIsStreaming(false);
    }
  };

  // Save to backend
  const saveToBackend = async (message, aiResponse, conversationId) => {
    const token = localStorage.getItem('token');
    
    if (!conversationId) {
      const title = message.substring(0, 40) + (message.length > 40 ? '...' : '');
      const response = await fetch(`${BACKEND_URL}/chat/conversations`, {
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

      if (!response.ok) throw new Error('Failed to create conversation');
    } else {
      await fetch(`${BACKEND_URL}/chat/messages`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          conversationId: conversationId,
          message: message,
          aiResponse: aiResponse
        })
      });
    }
  };

  // Update localStorage
  const updateLocalStorage = (conversations) => {
    if (user) {
      localStorage.setItem(`ai_conversations_${user.id}`, JSON.stringify(conversations));
    }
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
      console.warn('Backend delete failed:', error);
    }

    const updatedConversations = conversations.filter(conv => conv.id !== conversationId);
    setConversations(updatedConversations);
    updateLocalStorage(updatedConversations);
    
    if (currentConversation === conversationId) {
      setCurrentConversation(updatedConversations[0]?.id || null);
    }
  };

  const clearAllConversations = async () => {
    // Delete all from backend
    const deletePromises = conversations.map(conv => 
      deleteConversation(conv.id)
    );
    await Promise.all(deletePromises);
    
    setConversations([]);
    setCurrentConversation(null);
    if (user) {
      localStorage.removeItem(`ai_conversations_${user.id}`);
    }
  };

  const value = {
    conversations,
    currentConversation,
    isLoading,
    backendError,
    streamingMessage,
    isStreaming,
    sendMessage,
    startNewConversation,
    deleteConversation,
    clearAllConversations,
    setCurrentConversation,
    loadUserConversations
  };

  return (
    <AIContext.Provider value={value}>
      {children}
    </AIContext.Provider>
  );
};