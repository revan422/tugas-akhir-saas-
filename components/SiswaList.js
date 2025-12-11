const SiswaList = ({ siswas, onEdit, onDelete }) => {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
      <thead>
        <tr style={{ backgroundColor: '#f2f2f2' }}>
          <th style={tableHeaderStyle}>ID</th>
          <th style={tableHeaderStyle}>Nama</th>
          <th style={tableHeaderStyle}>Kelas</th>
          <th style={tableHeaderStyle}>Kamar</th>
          <th style={tableHeaderStyle}>Aksi</th>
        </tr>
      </thead>
      <tbody>
        {siswas.length > 0 ? (
          siswas.map((siswa) => (
            <tr key={siswa.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={tableCellStyle}>{siswa.id}</td>
              <td style={tableCellStyle}>{siswa.nama}</td>
              <td style={tableCellStyle}>{siswa.kelas}</td>
              <td style={tableCellStyle}>{siswa.kamar}</td>
              <td style={tableCellStyle}>
                <button 
                  onClick={() => onEdit(siswa)} 
                  style={{ marginRight: '5px', backgroundColor: '#2196F3', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}
                >
                  Edit
                </button>
                <button 
                  onClick={() => onDelete(siswa.id)} 
                  style={{ backgroundColor: '#f44336', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer', borderRadius: '4px' }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" style={{ textAlign: 'center', padding: '10px', fontStyle: 'italic' }}>
              Tidak ada data siswa. Silakan tambahkan.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

// Simple inline styles
const tableHeaderStyle = { 
    border: '1px solid #ddd', 
    padding: '10px', 
    textAlign: 'left',
    fontWeight: 'bold'
};
const tableCellStyle = { 
    border: '1px solid #ddd', 
    padding: '8px' 
};

export default SiswaList;