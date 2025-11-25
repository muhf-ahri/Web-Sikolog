import { createConnection } from "../config/database.js";

class Psikiater {
  static async getAll() {
    const connection = await createConnection();
    try {
      const [rows] = await connection.execute("SELECT * FROM psikiater");
      return rows;
    } finally {
      await connection.end();
    }
  }

  // GET psikiater by ID
  static async getById(id) {
    const connection = await createConnection();
    try {
      const [rows] = await connection.execute(
        "SELECT * FROM psikiater WHERE id = ?",
        [id]
      );
      return rows[0];
    } finally {
      await connection.end();
    }
  }

  // CREATE psikiater baru
  static async create(psikiaterData) {
    const connection = await createConnection();
    try {
      const {
        nama,
        spesialisasi,
        pengalaman,
        email,
        telepon,
        alamat,
        jadwal,
        biaya,
        rating,
      } = psikiaterData;

      const [result] = await connection.execute(
        "INSERT INTO psikiater (nama, spesialisasi, pengalaman, email, telepon, alamat, jadwal, biaya, rating) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
        [
          nama,
          spesialisasi,
          pengalaman,
          email,
          telepon,
          alamat,
          JSON.stringify(jadwal),
          biaya,
          rating || 0,
        ]
      );

      return this.getById(result.insertId);
    } finally {
      await connection.end();
    }
  }

  // UPDATE psikiater
  static async update(id, psikiaterData) {
    const connection = await createConnection();
    try {
      const {
        nama,
        spesialisasi,
        pengalaman,
        email,
        telepon,
        alamat,
        jadwal,
        biaya,
        rating,
      } = psikiaterData;

      await connection.execute(
        "UPDATE psikiater SET nama=?, spesialisasi=?, pengalaman=?, email=?, telepon=?, alamat=?, jadwal=?, biaya=?, rating=? WHERE id=?",
        [
          nama,
          spesialisasi,
          pengalaman,
          email,
          telepon,
          alamat,
          JSON.stringify(jadwal),
          biaya,
          rating,
          id,
        ]
      );

      return this.getById(id);
    } finally {
      await connection.end();
    }
  }

  // DELETE psikiater
  static async delete(id) {
    const connection = await createConnection();
    try {
      const [result] = await connection.execute(
        "DELETE FROM psikiater WHERE id = ?",
        [id]
      );
      return result.affectedRows > 0;
    } finally {
      await connection.end();
    }
  }
}

export default Psikiater;
