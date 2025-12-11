import { useState } from 'react';
import SiswaList from '../components/SiswaList';
import SiswaForm from '../components/SiswaForm';

// Data Awal untuk contoh
const initialData = [
  { id: 1, nama: 'Budi Santoso', kelas: 'X RPL', kamar: 'A-101' },
  { id: 2, nama: 'Citra Dewi', kelas: 'XI TKJ', kamar: 'B-205' },
];

export default function Home() {
  const [siswas, setSiswas] = useState(initialData);
  const [editingSiswa, setEditingSiswa] = useState(null);

  // CREATE / UPDATE
  const saveSiswa = (siswa) => {
    if (siswa.id) {
      // Logika Update (U - Update)
      setSiswas(siswas.map(s => (s.id === siswa.id ? siswa : s)));
    } else {
      // Logika Create (C - Create)
      const newSiswa = { ...siswa, id: Date.now() }; // ID unik sementara
      setSiswas([...siswas, newSiswa]);
    }
    setEditingSiswa(null); // Reset formulir edit
  };

  // DELETE
  const deleteSiswa = (id) => {
    // Logika Delete (D - Delete)
    setSiswas(siswas.filter(siswa => siswa.id !== id));
  };

  // Untuk memulai proses Edit
  const startEdit = (siswa) => {
    setEditingSiswa(siswa);
  };

  const cancelEdit = () => {
    setEditingSiswa(null);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Manajemen Data Siswa/Asrama (Next.js Local State CRUD)</h1>
      <hr />

      {/* Formulir Create/Update */}
      <h2 style={{ color: '#0070f3' }}>{editingSiswa ? 'Edit Data Siswa' : 'Tambah Siswa Baru'}</h2>
      <SiswaForm 
        currentSiswa={editingSiswa} 
        onSave={saveSiswa} 
        onCancelEdit={cancelEdit}
      />
      <hr />

      {/* Daftar Siswa (Read) */}
      <h2 style={{ color: '#0070f3' }}>Daftar Siswa</h2>
      <SiswaList 
        siswas={siswas} 
        onEdit={startEdit} 
        onDelete={deleteSiswa} 
      />
    </div>
  );
}