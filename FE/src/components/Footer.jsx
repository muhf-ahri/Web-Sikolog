import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-12">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">PsikiaterPro</h3>
            <p className="text-gray-400">
              Platform terpercaya untuk konsultasi kesehatan mental dengan psikiater profesional.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Layanan</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white">Konsultasi Online</a></li>
              <li><a href="#" className="hover:text-white">Terapi Rutin</a></li>
              <li><a href="#" className="hover:text-white">Konseling Grup</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Kontak</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: info@psikiaterpro.com</li>
              <li>Telepon: (021) 1234-5678</li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Alamat</h4>
            <p className="text-gray-400">
              Jl. Kesehatan Mental No. 123<br />
              Jakarta Pusat 10110
            </p>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
          <p>&copy; 2024 PsikiaterPro. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;