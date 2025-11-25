import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';

const Konsultasi = () => {
  const { user } = useAuth();
  const [psikiater, setPsikiater] = useState([]);
  const [selectedPsikiater, setSelectedPsikiater] = useState(null);
  const [formData, setFormData] = useState({
    tanggal: '',
    jam: '',
    keluhan: '',
    metodeKonsultasi: 'online'
  });
  const [loading, setLoading] = useState(false);

  // Mock data psikiater
  useEffect(() => {
    const mockPsikiater = [
      {
        id: 1,
        nama: "Dr. Sarah Wijaya, Sp.KJ",
        spesialisasi: "Depresi dan Anxiety",
        pengalaman: 8,
        biaya: 350000,
        rating: 4.8,
        pasien: 1200,
        gambar: "👩‍⚕️",
        deskripsi: "Spesialis dalam menangani gangguan depresi dan kecemasan dengan pendekatan terintegrasi",
        keahlian: ["Cognitive Behavioral Therapy", "Mindfulness", "Terapi Keluarga"]
      },
      {
        id: 2,
        nama: "Dr. Budi Santoso, Sp.KJ",
        spesialisasi: "Trauma dan PTSD",
        pengalaman: 12,
        biaya: 400000,
        rating: 4.9,
        pasien: 1800,
        gambar: "👨‍⚕️",
        deskripsi: "Ahli dalam penanganan trauma dan PTSD dengan metode evidence-based therapy",
        keahlian: ["Trauma-Focused Therapy", "EMDR", "Terapi Eksposur"]
      },
      {
        id: 3,
        nama: "Dr. Maya Sari, Sp.KJ",
        spesialisasi: "Gangguan Mood",
        pengalaman: 6,
        biaya: 300000,
        rating: 4.7,
        pasien: 900,
        gambar: "👩‍⚕️",
        deskripsi: "Spesialis gangguan mood termasuk bipolar disorder dan emotional regulation",
        keahlian: ["Dialectical Behavior Therapy", "Interpersonal Therapy", "Psikoedukasi"]
      },
      {
        id: 4,
        nama: "Dr. Ahmad Fauzi, Sp.KJ",
        spesialisasi: "Gangguan Kecemasan",
        pengalaman: 10,
        biaya: 380000,
        rating: 4.8,
        pasien: 1500,
        gambar: "👨‍⚕️",
        deskripsi: "Berpengalaman menangani berbagai jenis gangguan kecemasan dan panic disorder",
        keahlian: ["CBT", "Exposure Therapy", "Relaxation Techniques"]
      }
    ];
    setPsikiater(mockPsikiater);
  }, []);

  const handlePsikiaterSelect = (psikiater) => {
    setSelectedPsikiater(psikiater);
    setFormData({
      tanggal: '',
      jam: '',
      keluhan: '',
      metodeKonsultasi: 'online'
    });
  };

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulasi proses booking
    setTimeout(() => {
      alert(`✅ Booking Berhasil!\n\n👨‍⚕️ Psikiater: ${selectedPsikiater.nama}\n📅 Tanggal: ${formData.tanggal}\n⏰ Jam: ${formData.jam}\n💻 Metode: ${formData.metodeKonsultasi === 'online' ? 'Konsultasi Online' : 'Konsultasi Offline'}\n💰 Biaya: Rp ${selectedPsikiater.biaya.toLocaleString()}\n\nKami akan mengirimkan konfirmasi detail via email.`);
      
      setSelectedPsikiater(null);
      setFormData({ tanggal: '', jam: '', keluhan: '', metodeKonsultasi: 'online' });
      setLoading(false);
    }, 2000);
  };

  const getTodayDate = () => {
    return new Date().toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen py-8" style={{ backgroundColor: '#F6F6F6' }}>
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4" style={{ color: '#161D6F' }}>Konsultasi dengan Psikiater</h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: '#666' }}>
            Pilih psikiater profesional dan jadwalkan konsultasi untuk kesehatan mental Anda
          </p>
        </div>

        {!selectedPsikiater ? (
          // List Psikiater
          <div>
            <div className="mb-8 text-center">
              <h2 className="text-3xl font-semibold mb-4" style={{ color: '#161D6F' }}>Pilih Psikiater Profesional</h2>
              <p className="text-lg" style={{ color: '#666' }}>Tim psikiater berpengalaman siap membantu Anda</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {psikiater.map((p) => (
                <div 
                  key={p.id} 
                  className="rounded-2xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl cursor-pointer"
                  style={{ backgroundColor: '#FFFFFF', border: '2px solid #98DED9' }}
                  onClick={() => handlePsikiaterSelect(p)}
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0 text-3xl" style={{ backgroundColor: '#C7FFD8' }}>
                      {p.gambar}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-xl font-semibold" style={{ color: '#161D6F' }}>{p.nama}</h3>
                        <span className="text-lg font-bold" style={{ color: '#161D6F' }}>Rp {p.biaya.toLocaleString()}</span>
                      </div>
                      
                      <p className="font-medium mb-2" style={{ color: '#98DED9' }}>{p.spesialisasi}</p>
                      <p className="text-gray-600 text-sm mb-3">{p.deskripsi}</p>
                      
                      <div className="flex items-center space-x-4 mb-3">
                        <div className="flex items-center">
                          <span className="text-yellow-500 mr-1">⭐</span>
                          <span className="font-semibold">{p.rating}</span>
                        </div>
                        <div className="flex items-center">
                          <span className="mr-1">📅</span>
                          <span>{p.pengalaman} tahun</span>
                        </div>
                        <div className="flex items-center">
                          <span className="mr-1">👥</span>
                          <span>{p.pasien}+ pasien</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {p.keahlian.map((skill, index) => (
                          <span 
                            key={index}
                            className="text-xs px-2 py-1 rounded-full"
                            style={{ backgroundColor: '#E8F4FD', color: '#161D6F' }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      
                      <button
                        className="w-full py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-lg"
                        style={{ backgroundColor: '#161D6F', color: '#FFFFFF' }}
                      >
                        Pilih & Jadwalkan
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Form Booking
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold" style={{ color: '#161D6F' }}>Formulir Booking Konsultasi</h2>
              <button
                onClick={() => setSelectedPsikiater(null)}
                className="flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors hover:bg-gray-100"
                style={{ color: '#161D6F' }}
              >
                <span>←</span>
                <span>Kembali ke Daftar Psikiater</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Psikiater Info Card */}
              <div className="lg:col-span-1">
                <div className="rounded-2xl p-6 sticky top-6" style={{ backgroundColor: '#FFFFFF', border: '2px solid #98DED9' }}>
                  <div className="text-center mb-6">
                    <div className="w-24 h-24 rounded-2xl flex items-center justify-center mx-auto mb-4 text-4xl" style={{ backgroundColor: '#C7FFD8' }}>
                      {selectedPsikiater.gambar}
                    </div>
                    <h3 className="text-xl font-semibold mb-2" style={{ color: '#161D6F' }}>{selectedPsikiater.nama}</h3>
                    <p className="font-medium mb-3" style={{ color: '#98DED9' }}>{selectedPsikiater.spesialisasi}</p>
                    <div className="flex items-center justify-center space-x-2 mb-3">
                      <span className="text-yellow-500">⭐ {selectedPsikiater.rating}</span>
                      <span>•</span>
                      <span>{selectedPsikiater.pengalaman} tahun</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#C7FFD8' }}>
                      <h4 className="font-semibold mb-2" style={{ color: '#161D6F' }}>Biaya Konsultasi</h4>
                      <p className="text-2xl font-bold" style={{ color: '#161D6F' }}>Rp {selectedPsikiater.biaya.toLocaleString()}</p>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2" style={{ color: '#161D6F' }}>Keahlian Khusus</h4>
                      <div className="space-y-1">
                        {selectedPsikiater.keahlian.map((skill, index) => (
                          <div key={index} className="text-sm p-2 rounded-lg" style={{ backgroundColor: '#F6F6F6' }}>
                            • {skill}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2" style={{ color: '#161D6F' }}>Tentang Psikiater</h4>
                      <p className="text-sm text-gray-600">{selectedPsikiater.deskripsi}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Booking Form */}
              <div className="lg:col-span-2">
                <div className="rounded-2xl p-8" style={{ backgroundColor: '#FFFFFF', border: '2px solid #98DED9' }}>
                  <div className="mb-6">
                    <h3 className="text-2xl font-semibold mb-2" style={{ color: '#161D6F' }}>Detail Konsultasi</h3>
                    <p className="text-gray-600">Isi formulir berikut untuk menjadwalkan konsultasi</p>
                  </div>

                  <form onSubmit={handleBooking} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold mb-3" style={{ color: '#161D6F' }}>
                          📅 Tanggal Konsultasi
                        </label>
                        <input
                          type="date"
                          name="tanggal"
                          value={formData.tanggal}
                          onChange={handleFormChange}
                          required
                          min={getTodayDate()}
                          className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300"
                          style={{ border: '2px solid #98DED9', color: '#161D6F' }}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-3" style={{ color: '#161D6F' }}>
                          ⏰ Jam Konsultasi
                        </label>
                        <input
                          type="time"
                          name="jam"
                          value={formData.jam}
                          onChange={handleFormChange}
                          required
                          className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300"
                          style={{ border: '2px solid #98DED9', color: '#161D6F' }}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-3" style={{ color: '#161D6F' }}>
                        💻 Metode Konsultasi
                      </label>
                      <div className="grid grid-cols-2 gap-4">
                        <label className="flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105" style={{ borderColor: formData.metodeKonsultasi === 'online' ? '#161D6F' : '#98DED9', backgroundColor: formData.metodeKonsultasi === 'online' ? '#E8F4FD' : 'transparent' }}>
                          <input
                            type="radio"
                            name="metodeKonsultasi"
                            value="online"
                            checked={formData.metodeKonsultasi === 'online'}
                            onChange={handleFormChange}
                            className="mr-3"
                          />
                          <div>
                            <div className="font-semibold" style={{ color: '#161D6F' }}>Konsultasi Online</div>
                            <div className="text-sm text-gray-600">Video call via platform aman</div>
                          </div>
                        </label>
                        <label className="flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105" style={{ borderColor: formData.metodeKonsultasi === 'offline' ? '#161D6F' : '#98DED9', backgroundColor: formData.metodeKonsultasi === 'offline' ? '#E8F4FD' : 'transparent' }}>
                          <input
                            type="radio"
                            name="metodeKonsultasi"
                            value="offline"
                            checked={formData.metodeKonsultasi === 'offline'}
                            onChange={handleFormChange}
                            className="mr-3"
                          />
                          <div>
                            <div className="font-semibold" style={{ color: '#161D6F' }}>Konsultasi Offline</div>
                            <div className="text-sm text-gray-600">Bertemu langsung di klinik</div>
                          </div>
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold mb-3" style={{ color: '#161D6F' }}>
                        📝 Keluhan / Permasalahan
                      </label>
                      <textarea
                        name="keluhan"
                        value={formData.keluhan}
                        onChange={handleFormChange}
                        rows="6"
                        className="w-full px-4 py-3 rounded-xl focus:outline-none focus:ring-2 transition-all duration-300 resize-none"
                        style={{ border: '2px solid #98DED9', color: '#161D6F' }}
                        placeholder="Ceritakan keluhan atau permasalahan yang Anda alami secara detail. Informasi ini akan membantu psikiater memahami kondisi Anda lebih baik..."
                      ></textarea>
                    </div>

                    {/* Payment Information */}
                    <div className="rounded-2xl p-6" style={{ backgroundColor: '#C7FFD8' }}>
                      <h4 className="font-semibold text-lg mb-4" style={{ color: '#161D6F' }}>💳 Ringkasan Pembayaran</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span style={{ color: '#161D6F' }}>Biaya Konsultasi:</span>
                          <span className="font-semibold" style={{ color: '#161D6F' }}>Rp {selectedPsikiater.biaya.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between">
                          <span style={{ color: '#161D6F' }}>Platform Fee:</span>
                          <span className="font-semibold" style={{ color: '#161D6F' }}>Rp 0</span>
                        </div>
                        <div className="border-t pt-3 mt-3" style={{ borderColor: '#98DED9' }}>
                          <div className="flex justify-between text-lg">
                            <span style={{ color: '#161D6F' }}>Total Pembayaran:</span>
                            <span className="font-bold" style={{ color: '#161D6F' }}>Rp {selectedPsikiater.biaya.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm mt-4" style={{ color: '#161D6F' }}>
                        ✅ Pembayaran dapat dilakukan via transfer bank (BCA, BNI, Mandiri) atau e-wallet (Gopay, OVO, Dana)
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{ backgroundColor: loading ? '#98DED9' : '#161D6F', color: '#FFFFFF' }}
                    >
                      {loading ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Memproses Booking...</span>
                        </div>
                      ) : (
                        '🔄 Konfirmasi & Bayar Sekarang'
                      )}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Konsultasi;