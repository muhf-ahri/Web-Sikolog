import React, { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import PsikiaterList from "../components/PsikiaterList";
import PsikiaterForm from "../components/PsikiaterForm";

const PsikiaterManagement = () => {
  const [editingPsikiater, setEditingPsikiater] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const { user, isAdmin } = useAuth();

  // Debug info
  console.log("🔧 PsikiaterManagement - isAdmin:", isAdmin);
  console.log("🔧 PsikiaterManagement - editingPsikiater:", editingPsikiater);

  // Jika user bukan admin, tampilkan pesan akses ditolak
  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="text-red-500 text-4xl mb-4">!</div>
          <h2 className="text-2xl font-semibold text-red-600 mb-4">Akses Ditolak</h2>
          <p className="text-gray-600 mb-6">
            Hanya administrator yang dapat mengakses halaman manajemen psikiater.
          </p>
          <a
            href="/konsultasi"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Kembali ke Konsultasi
          </a>
        </div>
      </div>
    );
  }

  const handleEdit = (psikiater) => {
    console.log("✏️ HandleEdit dipanggil dengan:", psikiater);
    setEditingPsikiater(psikiater);
    setShowForm(true);
  };

  const handleSave = () => {
    console.log("💾 Data disimpan");
    setEditingPsikiater(null);
    setShowForm(false);
    setRefresh((prev) => prev + 1);
  };

  const handleCancel = () => {
    console.log("❌ Form dibatalkan");
    setEditingPsikiater(null);
    setShowForm(false);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Management Psikiater</h1>
        <p className="text-gray-600">Kelola data psikiater profesional di platform</p>
      </div>

      <div className="mb-6 flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-gray-800">
          {showForm ? (editingPsikiater ? "Edit Psikiater" : "Tambah Psikiater Baru") : "Daftar Psikiater"}
        </h2>
        {!showForm && (
          <button
            onClick={() => {
              console.log("➕ Tambah Psikiater diklik");
              setEditingPsikiater(null);
              setShowForm(true);
            }}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center cursor-pointer"
          >
            <span className="mr-2">+</span> Tambah Psikiater
          </button>
        )}
      </div>

      <div className="grid gap-8">
        {showForm ? (
          <PsikiaterForm
            editingPsikiater={editingPsikiater}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        ) : (
          <PsikiaterList 
            onEdit={handleEdit} 
            refresh={refresh} 
          />
        )}
      </div>
    </div>
  );
};

export default PsikiaterManagement;