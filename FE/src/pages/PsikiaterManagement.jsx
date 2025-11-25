import React, { useState, useEffect } from "react";
import { useAuth } from "./AuthContext";
import PsikiaterList from "./PsikiaterList";
import PsikiaterForm from "./PsikiaterForm";
import { Navigate } from "react-router-dom";

const PsikiaterManagement = () => {
  const [editingPsikiater, setEditingPsikiater] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [refresh, setRefresh] = useState(0);
  const { user } = useAuth();

  // Jika bukan admin, redirect ke halaman psikiater biasa
  if (user?.role !== "admin") {
    return <Navigate to="/psikiater" replace />;
  }

  const handleEdit = (psikiater) => {
    console.log("Editing psikiater:", psikiater);
    setEditingPsikiater(psikiater);
    setShowForm(true);
  };

  const handleSave = () => {
    console.log("Save completed");
    setEditingPsikiater(null);
    setShowForm(false);
    setRefresh((prev) => prev + 1);
  };

  const handleCancel = () => {
    console.log("Cancel edit");
    setEditingPsikiater(null);
    setShowForm(false);
  };

  const handleAddNew = () => {
    setEditingPsikiater(null);
    setShowForm(true);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            {showForm ? (editingPsikiater ? "Edit Psikiater" : "Tambah Psikiater Baru") : "Management Data Psikiater"}
          </h2>
          <p className="text-gray-600">
            {showForm 
              ? "Kelola data psikiater profesional" 
              : "Kelola dan edit data psikiater yang tersedia"
            }
          </p>
        </div>

        {!showForm && (
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold text-gray-700">Daftar Psikiater</h3>
              <p className="text-gray-500 text-sm">Kelola semua data psikiater di sistem</p>
            </div>
            <button
              onClick={handleAddNew}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-200 font-medium flex items-center gap-2"
            >
              <span>+</span>
              <span>Tambah Psikiater</span>
            </button>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
          {showForm ? (
            <div className="p-6">
              <PsikiaterForm
                editingPsikiater={editingPsikiater}
                onSave={handleSave}
                onCancel={handleCancel}
              />
            </div>
          ) : (
            <div className="p-6">
              <PsikiaterList 
                onEdit={handleEdit} 
                refresh={refresh}
                isManagement={true}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PsikiaterManagement;