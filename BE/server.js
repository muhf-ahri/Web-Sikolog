import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { initializeDatabase } from './config/database.js';
import psikiaterRoutes from './routes/psikiaterRoutes.js';
import authRoutes from './routes/authRoutes.js';
import chatRoutes from './routes/chatRoutes.js'; // Tambahkan ini

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'], // Allow frontend URLs
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(bodyParser.json());
app.use(express.json());

// Handle preflight requests
app.options('*', cors());

// Logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api/psikiater', psikiaterRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/chat', chatRoutes); // Tambahkan ini

// Home route
app.get('/', (req, res) => {
  res.json({ 
    message: 'API Psikiater Berjalan!',
    timestamp: new Date().toISOString(),
    endpoints: {
      auth: '/api/auth',
      psikiater: '/api/psikiater',
      chat: '/api/chat'
    }
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    database: 'Connected',
    services: ['auth', 'psikiater', 'chat']
  });
});

// API status
app.get('/api', (req, res) => {
  res.json({
    message: 'Psikiater API Services',
    version: '1.0.0',
    endpoints: {
      auth: {
        login: 'POST /api/auth/login',
        register: 'POST /api/auth/register',
        profile: 'GET /api/auth/profile'
      },
      psikiater: {
        list: 'GET /api/psikiater',
        create: 'POST /api/psikiater',
        update: 'PUT /api/psikiater/:id',
        delete: 'DELETE /api/psikiater/:id'
      },
      chat: {
        conversations: 'GET /api/chat/conversations',
        createConversation: 'POST /api/chat/conversations',
        addMessage: 'POST /api/chat/messages',
        deleteConversation: 'DELETE /api/chat/conversations/:id'
      }
    }
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error Stack:', error.stack);
  res.status(500).json({ 
    message: 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? error.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    message: 'Route not found',
    path: req.originalUrl,
    availableEndpoints: ['/api/auth', '/api/psikiater', '/api/chat']
  });
});

// Initialize and start server
const startServer = async () => {
  try {
    console.log('🔄 Starting server...');
    
    await initializeDatabase();
    console.log('✅ Database initialized');
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📍 Local: http://localhost:${PORT}`);
      console.log(`📍 Health: http://localhost:${PORT}/health`);
      console.log(`📍 API Docs: http://localhost:${PORT}/api`);
      console.log('📋 Available Services:');
      console.log('   🔐 Auth: /api/auth');
      console.log('   👨‍⚕️ Psikiater: /api/psikiater');
      console.log('   💬 Chat: /api/chat');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error.message);
    console.error('Error details:', error);
    process.exit(1);
  }
};

// Handle uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('💥 Uncaught Exception:', error);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (reason, promise) => {
  console.error('💥 Unhandled Rejection at:', promise, 'reason:', reason);
  process.exit(1);
});

startServer();