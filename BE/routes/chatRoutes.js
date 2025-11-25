import express from 'express';
import { createConnection } from '../config/database.js';
import { authenticateToken } from '../middleware/authMiddleware.js'; // Sesuai dengan named export

const router = express.Router();

// Get all conversations for user
router.get('/conversations', authenticateToken, async (req, res) => {
  let connection;
  try {
    connection = await createConnection();
    
    const [conversations] = await connection.execute(
      `SELECT c.*, COUNT(m.id) as message_count 
       FROM conversations c 
       LEFT JOIN messages m ON c.id = m.conversation_id 
       WHERE c.user_id = ? 
       GROUP BY c.id 
       ORDER BY c.updated_at DESC`,
      [req.user.userId]
    );

    // Get messages for each conversation
    const conversationsWithMessages = await Promise.all(
      conversations.map(async (conv) => {
        const [messages] = await connection.execute(
          'SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at ASC',
          [conv.id]
        );
        
        return {
          id: conv.id,
          title: conv.title,
          messages: messages.map(msg => ({
            id: msg.id,
            content: msg.content,
            isUser: Boolean(msg.is_user),
            timestamp: new Date(msg.created_at)
          })),
          createdAt: new Date(conv.created_at),
          updatedAt: new Date(conv.updated_at),
          messageCount: conv.message_count
        };
      })
    );

    res.json({
      success: true,
      conversations: conversationsWithMessages
    });
  } catch (error) {
    console.error('Error getting conversations:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to load conversations'
    });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
});

// Create new conversation
router.post('/conversations', authenticateToken, async (req, res) => {
  let connection;
  try {
    const { title, message, aiResponse } = req.body;
    
    if (!title || !message || !aiResponse) {
      return res.status(400).json({
        success: false,
        message: 'Title, message, and aiResponse are required'
      });
    }

    connection = await createConnection();

    // Create conversation
    const [convResult] = await connection.execute(
      'INSERT INTO conversations (user_id, title) VALUES (?, ?)',
      [req.user.userId, title]
    );
    const conversationId = convResult.insertId;

    // Add user message
    await connection.execute(
      'INSERT INTO messages (conversation_id, content, is_user) VALUES (?, ?, ?)',
      [conversationId, message, true]
    );

    // Add AI response
    await connection.execute(
      'INSERT INTO messages (conversation_id, content, is_user) VALUES (?, ?, ?)',
      [conversationId, aiResponse, false]
    );

    res.json({
      success: true,
      conversationId: conversationId,
      message: 'Conversation created successfully'
    });
  } catch (error) {
    console.error('Error creating conversation:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create conversation'
    });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
});

// Add message to existing conversation
router.post('/messages', authenticateToken, async (req, res) => {
  let connection;
  try {
    const { conversationId, message, aiResponse } = req.body;
    
    if (!conversationId || !message || !aiResponse) {
      return res.status(400).json({
        success: false,
        message: 'conversationId, message, and aiResponse are required'
      });
    }

    connection = await createConnection();

    // Verify conversation belongs to user
    const [conversations] = await connection.execute(
      'SELECT id FROM conversations WHERE id = ? AND user_id = ?',
      [conversationId, req.user.userId]
    );

    if (conversations.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Conversation not found'
      });
    }

    // Add user message
    await connection.execute(
      'INSERT INTO messages (conversation_id, content, is_user) VALUES (?, ?, ?)',
      [conversationId, message, true]
    );

    // Add AI response
    await connection.execute(
      'INSERT INTO messages (conversation_id, content, is_user) VALUES (?, ?, ?)',
      [conversationId, aiResponse, false]
    );

    // Update conversation updated_at
    await connection.execute(
      'UPDATE conversations SET updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [conversationId]
    );

    res.json({
      success: true,
      message: 'Messages added successfully'
    });
  } catch (error) {
    console.error('Error adding messages:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add messages'
    });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
});

// Delete conversation
router.delete('/conversations/:id', authenticateToken, async (req, res) => {
  let connection;
  try {
    const { id } = req.params;
    connection = await createConnection();

    const [result] = await connection.execute(
      'DELETE FROM conversations WHERE id = ? AND user_id = ?',
      [id, req.user.userId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        success: false,
        message: 'Conversation not found'
      });
    }

    res.json({
      success: true,
      message: 'Conversation deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting conversation:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete conversation'
    });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
});

// Get single conversation with messages
router.get('/conversations/:id', authenticateToken, async (req, res) => {
  let connection;
  try {
    const { id } = req.params;
    connection = await createConnection();

    // Verify conversation belongs to user
    const [conversations] = await connection.execute(
      'SELECT * FROM conversations WHERE id = ? AND user_id = ?',
      [id, req.user.userId]
    );

    if (conversations.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Conversation not found'
      });
    }

    const conversation = conversations[0];

    // Get messages
    const [messages] = await connection.execute(
      'SELECT * FROM messages WHERE conversation_id = ? ORDER BY created_at ASC',
      [id]
    );

    const conversationWithMessages = {
      id: conversation.id,
      title: conversation.title,
      messages: messages.map(msg => ({
        id: msg.id,
        content: msg.content,
        isUser: Boolean(msg.is_user),
        timestamp: new Date(msg.created_at)
      })),
      createdAt: new Date(conversation.created_at),
      updatedAt: new Date(conversation.updated_at)
    };

    res.json({
      success: true,
      conversation: conversationWithMessages
    });
  } catch (error) {
    console.error('Error getting conversation:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to load conversation'
    });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
});

export default router;