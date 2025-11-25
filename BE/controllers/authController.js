import { createConnection } from '../config/database.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'psikiater-secret-key-2024';

// REGISTER user baru
export const register = async (req, res) => {
  let connection;
  try {
    const { nama, email, password } = req.body;

    console.log('Register attempt:', { nama, email });

    // Basic validation
    if (!nama || !email || !password) {
      return res.status(400).json({ message: 'Semua field harus diisi' });
    }

    connection = await createConnection();

    // Check if user already exists
    const [existingUsers] = await connection.execute(
      'SELECT * FROM users WHERE email = ?', 
      [email]
    );
    
    if (existingUsers.length > 0) {
      return res.status(400).json({ message: 'Email sudah terdaftar' });
    }

    // Hash password and create user
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const [result] = await connection.execute(
      'INSERT INTO users (nama, email, password, role) VALUES (?, ?, ?, ?)',
      [nama, email, hashedPassword, 'user']
    );

    // Generate JWT token
    const token = jwt.sign(
      { userId: result.insertId, email: email, role: 'user' },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      message: 'User berhasil dibuat',
      user: {
        id: result.insertId,
        nama: nama,
        email: email,
        role: 'user'
      },
      token
    });

  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server: ' + error.message });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

// LOGIN user
export const login = async (req, res) => {
  let connection;
  try {
    const { email, password } = req.body;

    console.log('Login attempt:', { email });

    if (!email || !password) {
      return res.status(400).json({ message: 'Email dan password harus diisi' });
    }

    connection = await createConnection();

    // Check if user exists
    const [users] = await connection.execute(
      'SELECT * FROM users WHERE email = ?', 
      [email]
    );
    
    if (users.length === 0) {
      return res.status(401).json({ message: 'Email atau password salah' });
    }

    const user = users[0];

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: 'Email atau password salah' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login berhasil',
      user: {
        id: user.id,
        nama: user.nama,
        email: user.email,
        role: user.role
      },
      token
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server: ' + error.message });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};

// GET current user profile
export const getProfile = async (req, res) => {
  let connection;
  try {
    const userId = req.user.userId;
    
    connection = await createConnection();

    const [users] = await connection.execute(
      'SELECT id, nama, email, role, created_at FROM users WHERE id = ?', 
      [userId]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ message: 'User tidak ditemukan' });
    }

    res.json(users[0]);

  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Terjadi kesalahan server' });
  } finally {
    if (connection) {
      await connection.end();
    }
  }
};