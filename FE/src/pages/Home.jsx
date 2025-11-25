import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Home = () => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    const handleVisibility = () => {
      setIsVisible(true);
    };

    window.addEventListener('scroll', handleScroll);
    setTimeout(handleVisibility, 100);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleKonsultasiClick = () => {
    if (isAuthenticated) {
      navigate('/konsultasi');
    } else {
      navigate('/login');
    }
  };

  const handleCariPsikiaterClick = () => {
    navigate('/psikiater');
  };

  const handleAIChatClick = () => {
    if (isAuthenticated) {
      navigate('/ai-chat');
    } else {
      navigate('/login');
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    {
      icon: '💼',
      title: 'Psikiater Profesional',
      description: 'Tim psikiater bersertifikat dengan pengalaman luas di bidang kesehatan mental.',
    },
    {
      icon: '🌐',
      title: 'Konsultasi Online',
      description: 'Akses layanan konsultasi dari mana saja dengan platform yang aman dan terpercaya.',
    },
    {
      icon: '🛡️',
      title: 'Privasi Terjamin',
      description: 'Data pribadi dan sesi konsultasi Anda dilindungi dengan sistem keamanan terbaik.',
    },
    {
      icon: '🤖',
      title: 'AI Assistant',
      description: 'Dukungan emosional 24/7 melalui asisten AI yang empatik dan memahami.',
    },
    {
      icon: '📅',
      title: 'Jadwal Fleksibel',
      description: 'Atur jadwal konsultasi sesuai waktu luang Anda dengan berbagai pilihan slot.',
    },
    {
      icon: '💬',
      title: 'Dukungan Penuh',
      description: 'Tim support siap membantu Anda dalam setiap langkah perjalanan kesehatan mental.',
    }
  ];

  const psikiaterList = [
    {
      id: 1,
      nama: "Dr. Sarah Wijaya, Sp.KJ",
      spesialisasi: "Depresi dan Anxiety",
      pengalaman: 8,
      biaya: 350000,
      rating: 4.8,
    },
    {
      id: 2,
      nama: "Dr. Budi Santoso, Sp.KJ",
      spesialisasi: "Trauma dan PTSD",
      pengalaman: 12,
      biaya: 400000,
      rating: 4.9,
    },
    {
      id: 3,
      nama: "Dr. Maya Sari, Sp.KJ",
      spesialisasi: "Gangguan Mood",
      pengalaman: 6,
      biaya: 300000,
      rating: 4.7,
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-500"></div>
        </div>

        <div className="container mx-auto px-6 text-center relative z-10">
          <div className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
            <h1 className="text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
              Kesehatan Mental
              <span className="block bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">
                Prioritas Utama
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
              Temukan dukungan profesional dan solusi komprehensif untuk perjalanan kesehatan mental Anda.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button
                onClick={handleCariPsikiaterClick}
                className="px-10 py-4 bg-white text-blue-600 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
              >
                Cari Psikiater
              </button>
              <button
                onClick={handleKonsultasiClick}
                className="px-10 py-4 border-2 border-white text-white rounded-2xl font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
              >
                Mulai Konsultasi
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <button 
            onClick={() => scrollToSection('layanan')}
            className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center text-white hover:bg-opacity-30 transition-all duration-300 animate-bounce"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section id="layanan" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Layanan Unggulan Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Solusi komprehensif untuk mendukung kesehatan mental dengan pendekatan personal dan profesional.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="group p-8 bg-gray-50 rounded-3xl transition-all duration-500 hover:bg-gradient-to-br hover:from-blue-50 hover:to-purple-50 hover:shadow-2xl hover:scale-105 border border-gray-100"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg">
                  <span className="text-2xl text-white">{feature.icon}</span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Psikiater Section */}
      <section id="psikiater" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Tim Psikiater Profesional
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Berpengalaman dan berdedikasi untuk memberikan perawatan terbaik bagi Anda.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {psikiaterList.map((psikiater) => (
              <div key={psikiater.id} className="group bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:scale-105 border border-gray-100">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-6 transition-transform duration-300 group-hover:scale-110">
                  <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-3 text-center">{psikiater.nama}</h3>
                <p className="text-gray-600 mb-4 text-center">{psikiater.spesialisasi}</p>
                <div className="flex justify-center items-center mb-4 space-x-4">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                    </svg>
                    <span className="ml-1 text-gray-700 font-medium">{psikiater.rating}</span>
                  </div>
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                  <span className="text-gray-600">{psikiater.pengalaman} tahun</span>
                </div>
                <p className="text-2xl font-bold text-gray-800 mb-6 text-center">Rp {psikiater.biaya.toLocaleString()}</p>
                <button
                  onClick={handleKonsultasiClick}
                  className="w-full py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  Pilih Psikiater
                </button>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <button
              onClick={handleCariPsikiaterClick}
              className="px-12 py-4 bg-white text-gray-800 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border border-gray-200"
            >
              Lihat Semua Psikiater
            </button>
          </div>
        </div>
      </section>

      {/* AI Chat Section */}
      <section id="ai-chat" className="py-24 bg-gradient-to-br from-blue-900 to-purple-900">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="text-white">
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Dukungan Emosional 24/7
              </h2>
              <p className="text-xl text-blue-200 mb-8 leading-relaxed">
                AI Assistant kami siap memberikan dukungan emosional kapan saja Anda butuhkan, dengan respons yang empatik dan memahami.
              </p>
              
              <div className="space-y-4 mb-8">
                {[
                  'Konsultasi kapan saja, 24 jam non-stop',
                  'Privasi dan kerahasiaan terjamin',
                  'Respons instan dan personal',
                  'Gratis tanpa biaya tambahan',
                  'Berdasarkan prinsip kesehatan mental'
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-4">
                    <div className="w-6 h-6 bg-green-400 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-blue-100 text-lg">{item}</span>
                  </div>
                ))}
              </div>
              
              <button
                onClick={handleAIChatClick}
                className="px-12 py-4 bg-white text-blue-600 rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
              >
                Mulai Chat dengan AI
              </button>
            </div>
            
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-80 h-80 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl flex items-center justify-center shadow-2xl">
                  <div className="w-24 h-24 bg-white bg-opacity-20 rounded-2xl flex items-center justify-center">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-green-400 rounded-full animate-ping"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Mulai Perjalanan Kesehatan Mental Anda
            </h2>
            <p className="text-xl text-gray-600 mb-12 leading-relaxed">
              Bergabunglah dengan komunitas yang peduli akan kesehatan mental dan dapatkan dukungan yang Anda butuhkan.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button
                onClick={handleCariPsikiaterClick}
                className="px-12 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Temukan Psikiater
              </button>
              <button
                onClick={handleAIChatClick}
                className="px-12 py-4 border-2 border-gray-800 text-gray-800 rounded-2xl font-semibold text-lg hover:bg-gray-800 hover:text-white transition-all duration-300 transform hover:scale-105"
              >
                Coba AI Assistant
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;