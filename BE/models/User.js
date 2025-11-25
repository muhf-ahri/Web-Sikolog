import { createConnection } from '../config/database.js';
import bcrypt from 'bcryptjs';

class User {
  // CREATE user baru
  static async create(userData) {
    const connection = await createConnection();
    try {
      const { nama, email, password, role } = userData;
      
      // Hash password
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(password, saltRounds);
      
      const [result] = await connection.execute(
        'INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)',
        [nama, email, hashedPassword, role || 'user']
      );
      
      return this.getById(result.insertId);
    } finally {
      await connection.end();
    }
  }

  // GET user by email
  static async getByEmail(email) {
    const connection = await createConnection();
    try {
      const [rows] = await connection.execute(
        'SELECT * FROM users WHERE email = ?', 
        [email]
      );
      return rows[0] || null;
    } finally {
      await connection.end();
    }
  }

  // GET user by ID
  static async getById(id) {
    const connection = await createConnection();
    try {
      const [rows] = await connection.execute(
        'SELECT id, nama, email, role, created_at FROM users WHERE id = ?', 
        [id]
      );
      return rows[0] || null;
    } finally {
      await connection.end();
    }
  }

  // VERIFY password
  static async verifyPassword(plainPassword, hashedPassword) {
    return await bcrypt.compare(plainPassword, hashedPassword);
  }
}

// Create users table
export const initializeUsersTable = async () => {
  const connection = await createConnection();
  try {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(255) NOT NULL,
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        role ENUM('admin', 'user') DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;
    
    await connection.execute(createTableQuery);
    console.log('✅ Users table ready');

    // Create default admin user jika belum ada
    const [users] = await connection.execute("SELECT COUNT(*) as count FROM users WHERE role = 'admin'");
    if (users[0].count === 0) {
      const adminUser = {
        nama: 'Administrator',
        email: 'admin@psikiater.com',
        password: 'admin123',
        role: 'admin'
      };
      
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(adminUser.password, saltRounds);
      
      await connection.execute(
        'INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)',
        [adminUser.nama, adminUser.email, hashedPassword, adminUser.role]
      );
      console.log('✅ Default admin user created: admin@psikiater.com / admin123');
    }
  } catch (error) {
    console.error('Error initializing users table:', error.message);
  } finally {
    await connection.end();
  }
};

export default User;