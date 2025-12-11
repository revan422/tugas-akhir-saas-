import { useState, useEffect } from 'react';

const SiswaForm = ({ currentSiswa, onSave, onCancelEdit }) => {
  const [siswaData, setSiswaData] = useState({
    id: null,
    nama: '',
    kelas: '',
    kamar: '',
  });

  // Efek untuk mengisi formulir ketika ada data yang di-edit
  useEffect(() => {
    if (currentSiswa) {
      setSiswaData(currentSiswa);
    } else {
      // Reset formulir jika tidak ada yang di-edit
      setSiswaData({ id: null, nama: '', kelas: '', kamar: '' });
    }
  }, [currentSiswa]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSiswaData({ ...siswaData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (siswaData.nama && siswaData.kelas) {
      onSave(siswaData);
      // Form akan otomatis di-reset oleh useEffect saat onSave(null) dipanggil dari parent
    } else {
        alert('Nama dan Kelas wajib diisi!');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '15px', border: '1px solid #ddd', borderRadius: '5px' }}>
      <input
        type="text"
        name="nama"
        placeholder="Nama Siswa"
        value={siswaData.nama}
        onChange={handleChange}
        required
        style={inputStyle}
      />
      <input
        type="text"
        name="kelas"
        placeholder="Kelas"
        value={siswaData.kelas}
        onChange={handleChange}
        required
        style={inputStyle}
      />
      <input
        type="text"
        name="kamar"
        placeholder="Nomor Kamar Asrama (Opsional)"
        value={siswaData.kamar}
        onChange={handleChange}
        style={inputStyle}
      />
      
      <div style={{ display: 'flex', gap: '10px', marginTop: '5px' }}>
        <button type="submit" style={saveButtonStyle}>
          {siswaData.id ? 'Simpan Perubahan' : 'Tambah Siswa'}
        </button>
        
        {/* Tombol batal edit hanya muncul saat mode edit */}
        {siswaData.id && (
            <button 
                type="button" 
                onClick={onCancelEdit} 
                style={cancelButtonStyle}
            >
                Batal
            </button>
        )}
      </div>
    </form>
  );
};

// Inline Styles untuk formulir
const inputStyle = {
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px'
};

const saveButtonStyle = {
    padding: '10px 15px',
    border: 'none',
    borderRadius: '4px',
    backgroundColor: '#0070f3',
    color: 'white',
    cursor: 'pointer',
    flexGrow: 1
};

const cancelButtonStyle = {
    padding: '10px 15px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    backgroundColor: '#fff',
    color: '#333',
    cursor: 'pointer'
};

export default SiswaForm;