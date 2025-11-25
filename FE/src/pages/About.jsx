import React from 'react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-center mb-8 text-gray-800">Tentang PsikiaterPro</h1>
          
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-semibold mb-4 text-blue-600">Visi Kami</h2>
            <p className="text-gray-700 mb-6">
              Menjadi platform terdepan dalam menyediakan layanan kesehatan mental yang mudah diakses, 
              terjangkau, dan profesional bagi masyarakat Indonesia.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;