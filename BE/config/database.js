import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'psikiaterdb',
  port: process.env.DB_PORT || 3306
};

const createConnection = async () => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    console.log(`✅ Connected to MySQL database: ${dbConfig.database}`);
    return connection;
  } catch (error) {
    console.error('❌ Database connection failed:', error.message);
    throw error;
  }
};

// Initialize database tables
const initializeDatabase = async () => {
  let connection;
  try {
    connection = await createConnection();
    
    // Create psikiater table
    const createPsikiaterTable = `
      CREATE TABLE IF NOT EXISTS psikiater (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(255) NOT NULL,
        spesialisasi VARCHAR(255) NOT NULL,
        pengalaman INT NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        telepon VARCHAR(20) NOT NULL,
        alamat TEXT NOT NULL,
        jadwal JSON,
        biaya DECIMAL(10,2) NOT NULL,
        rating DECIMAL(3,2) DEFAULT 0,
        foto VARCHAR(500) NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `;
    
    await connection.execute(createPsikiaterTable);
    console.log('✅ Psikiater table ready');

    // Create users table
    const createUsersTable = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'user') DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    await connection.execute(createUsersTable);
    console.log('✅ Users table ready');

    // Create conversations table
    const createConversationsTable = `
      CREATE TABLE IF NOT EXISTS conversations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        title VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `;
    
    await connection.execute(createConversationsTable);
    console.log('✅ Conversations table ready');

    // Create messages table
    const createMessagesTable = `
      CREATE TABLE IF NOT EXISTS messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        conversation_id INT NOT NULL,
        content TEXT NOT NULL,
        is_user BOOLEAN NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (conversation_id) REFERENCES conversations(id) ON DELETE CASCADE
      )
    `;
    
    await connection.execute(createMessagesTable);
    console.log('✅ Messages table ready');

    // Create default admin user if not exists
    const [adminUsers] = await connection.execute(
      "SELECT COUNT(*) as count FROM users WHERE email = 'admin@psikiater.com'"
    );
    
    if (adminUsers[0].count === 0) {
      const bcrypt = await import('bcryptjs');
      const hashedPassword = await bcrypt.default.hash('admin123', 10);
      
      await connection.execute(
        'INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)',
        ['Administrator', 'admin@psikiater.com', hashedPassword, 'admin']
      );
      console.log('✅ Default admin user created');
    }

    // Insert sample psikiater data if empty
    const [psikiaterCount] = await connection.execute('SELECT COUNT(*) as count FROM psikiater');
    if (psikiaterCount[0].count === 0) {
      const sampleData = [
        {
          nama: 'Dr. Sarah Wijaya, Sp.KJ',
          spesialisasi: 'Depresi dan Anxiety',
          pengalaman: 8,
          email: 'sarah.wijaya@example.com',
          telepon: '081234567890',
          alamat: 'Jl. Mental Health No. 123, Jakarta',
          jadwal: JSON.stringify([{ hari: 'Senin', jam: '09:00-17:00' }, { hari: 'Rabu', jam: '09:00-17:00' }]),
          biaya: 350000,
          rating: 4.8
        }
      ];
      
      for (const data of sampleData) {
        await connection.execute(
          'INSERT INTO psikiater (nama, spesialisasi, pengalaman, email, telepon, alamat, jadwal, biaya, rating) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
          [data.nama, data.spesialisasi, data.pengalaman, data.email, data.telepon, data.alamat, data.jadwal, data.biaya, data.rating]
        );
      }
      console.log('✅ Sample psikiater data inserted');
    }
    
  } catch (error) {
    console.error('❌ Database initialization error:', error.message);
    throw error;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

export { createConnection, initializeDatabase };