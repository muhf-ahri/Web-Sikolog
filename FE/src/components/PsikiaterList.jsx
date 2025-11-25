import React, { useState, useEffect } from "react";
import { psikiaterAPI } from "../services/api";

const PsikiaterList = ({ onEdit, refresh }) => {
  const [psikiater, setPsikiater] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPsikiater();
  }, [refresh]);

  const fetchPsikiater = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log("🔄 Fetching data psikiater...");

      const response = await psikiaterAPI.getAll();
      console.log("✅ Data received:", response.data);
      setPsikiater(response.data);
    } catch (err) {
      console.error("❌ Error fetching psikiater:", err);
      setError("Gagal memuat data psikiater. Pastikan backend server berjalan.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Apakah Anda yakin ingin menghapus psikiater ini?")) {
      try {
        await psikiaterAPI.delete(id);
        fetchPsikiater();
      } catch (error) {
        console.error("Error deleting psikiater:", error);
        alert("Gagal menghapus psikiater: " + (error.response?.data?.message || error.message));
      }
    }
  };

  // Debug: Log ketika tombol edit diklik
  const handleEditClick = (psikiater) => {
    console.log("🖱️ Tombol edit diklik:", psikiater);
    if (onEdit) {
      onEdit(psikiater);
    } else {
      console.error("❌ onEdit prop tidak tersedia");
    }
  };

  if (loading) {
    return (
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Memuat data psikiater...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <div className="text-red-500 text-4xl mb-4">!</div>
        <h3 className="text-xl font-semibold text-red-600 mb-2">Error</h3>
        <p className="text-gray-600 mb-4">{error}</p>
        <button
          onClick={fetchPsikiater}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition duration-200"
        >
          Coba Lagi
        </button>
      </div>
    );
  }

  if (psikiater.length === 0) {
    return (
      <div className="bg-white shadow-lg rounded-lg p-8 text-center">
        <div className="text-gray-400 text-4xl mb-4">i</div>
        <h3 className="text-xl font-semibold text-gray-600 mb-2">Belum ada data psikiater</h3>
        <p className="text-gray-500">Klik tombol "Tambah Psikiater" untuk menambahkan data pertama.</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden">
      <div className="px-6 py-4 bg-gray-50 border-b">
        <h2 className="text-xl font-bold text-gray-800">Daftar Psikiater</h2>
        <p className="text-gray-600 text-sm">
          {psikiater.length} psikiater ditemukan
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Psikiater
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Spesialisasi
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Pengalaman
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Biaya
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Rating
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {psikiater.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-gray-50 transition duration-150"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-medium text-sm">
                        {item.nama?.charAt(0) || "P"}
                      </span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {item.nama}
                      </div>
                      <div className="text-sm text-gray-500">{item.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">{item.spesialisasi}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {item.pengalaman} tahun
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900">
                    Rp {item.biaya?.toLocaleString("id-ID")}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center">
                    <span className="text-sm font-medium text-gray-900 mr-2">
                      {item.rating}
                    </span>
                    <div className="flex text-yellow-400">
                      <span>★</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleEditClick(item)}
                      className="inline-flex items-center px-3 py-1.5 border border-blue-600 text-blue-600 rounded-md text-sm hover:bg-blue-50 transition duration-200 cursor-pointer"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="inline-flex items-center px-3 py-1.5 border border-red-600 text-red-600 rounded-md text-sm hover:bg-red-50 transition duration-200 cursor-pointer"
                    >
                      Hapus
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PsikiaterList;