module.exports = [
"[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("react/jsx-dev-runtime", () => require("react/jsx-dev-runtime"));

module.exports = mod;
}),
"[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
;
const SiswaList = ({ siswas, onEdit, onDelete })=>{
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("table", {
        style: {
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '15px'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("thead", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("tr", {
                    style: {
                        backgroundColor: '#f2f2f2'
                    },
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                            style: tableHeaderStyle,
                            children: "ID"
                        }, void 0, false, {
                            fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                            lineNumber: 6,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                            style: tableHeaderStyle,
                            children: "Nama"
                        }, void 0, false, {
                            fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                            lineNumber: 7,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                            style: tableHeaderStyle,
                            children: "Kelas"
                        }, void 0, false, {
                            fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                            lineNumber: 8,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                            style: tableHeaderStyle,
                            children: "Kamar"
                        }, void 0, false, {
                            fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                            lineNumber: 9,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0)),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("th", {
                            style: tableHeaderStyle,
                            children: "Aksi"
                        }, void 0, false, {
                            fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                            lineNumber: 10,
                            columnNumber: 11
                        }, ("TURBOPACK compile-time value", void 0))
                    ]
                }, void 0, true, {
                    fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                    lineNumber: 5,
                    columnNumber: 9
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                lineNumber: 4,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("tbody", {
                children: siswas.length > 0 ? siswas.map((siswa)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("tr", {
                        style: {
                            borderBottom: '1px solid #ddd'
                        },
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                style: tableCellStyle,
                                children: siswa.id
                            }, void 0, false, {
                                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                                lineNumber: 17,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                style: tableCellStyle,
                                children: siswa.nama
                            }, void 0, false, {
                                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                                lineNumber: 18,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                style: tableCellStyle,
                                children: siswa.kelas
                            }, void 0, false, {
                                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                                lineNumber: 19,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                style: tableCellStyle,
                                children: siswa.kamar
                            }, void 0, false, {
                                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                                lineNumber: 20,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                                style: tableCellStyle,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        onClick: ()=>onEdit(siswa),
                                        style: {
                                            marginRight: '5px',
                                            backgroundColor: '#2196F3',
                                            color: 'white',
                                            border: 'none',
                                            padding: '5px 10px',
                                            cursor: 'pointer',
                                            borderRadius: '4px'
                                        },
                                        children: "Edit"
                                    }, void 0, false, {
                                        fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                                        lineNumber: 22,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0)),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                                        onClick: ()=>onDelete(siswa.id),
                                        style: {
                                            backgroundColor: '#f44336',
                                            color: 'white',
                                            border: 'none',
                                            padding: '5px 10px',
                                            cursor: 'pointer',
                                            borderRadius: '4px'
                                        },
                                        children: "Delete"
                                    }, void 0, false, {
                                        fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                                        lineNumber: 28,
                                        columnNumber: 17
                                    }, ("TURBOPACK compile-time value", void 0))
                                ]
                            }, void 0, true, {
                                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                                lineNumber: 21,
                                columnNumber: 15
                            }, ("TURBOPACK compile-time value", void 0))
                        ]
                    }, siswa.id, true, {
                        fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                        lineNumber: 16,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("tr", {
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("td", {
                        colSpan: "5",
                        style: {
                            textAlign: 'center',
                            padding: '10px',
                            fontStyle: 'italic'
                        },
                        children: "Tidak ada data siswa. Silakan tambahkan."
                    }, void 0, false, {
                        fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                        lineNumber: 39,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                }, void 0, false, {
                    fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                    lineNumber: 38,
                    columnNumber: 11
                }, ("TURBOPACK compile-time value", void 0))
            }, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
                lineNumber: 13,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js",
        lineNumber: 3,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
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
const __TURBOPACK__default__export__ = SiswaList;
}),
"[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaForm.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
;
;
const SiswaForm = ({ currentSiswa, onSave, onCancelEdit })=>{
    const [siswaData, setSiswaData] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])({
        id: null,
        nama: '',
        kelas: '',
        kamar: ''
    });
    // Efek untuk mengisi formulir ketika ada data yang di-edit
    (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useEffect"])(()=>{
        if (currentSiswa) {
            setSiswaData(currentSiswa);
        } else {
            // Reset formulir jika tidak ada yang di-edit
            setSiswaData({
                id: null,
                nama: '',
                kelas: '',
                kamar: ''
            });
        }
    }, [
        currentSiswa
    ]);
    const handleChange = (e)=>{
        const { name, value } = e.target;
        setSiswaData({
            ...siswaData,
            [name]: value
        });
    };
    const handleSubmit = (e)=>{
        e.preventDefault();
        if (siswaData.nama && siswaData.kelas) {
            onSave(siswaData);
        // Form akan otomatis di-reset oleh useEffect saat onSave(null) dipanggil dari parent
        } else {
            alert('Nama dan Kelas wajib diisi!');
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("form", {
        onSubmit: handleSubmit,
        style: {
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '15px',
            border: '1px solid #ddd',
            borderRadius: '5px'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                type: "text",
                name: "nama",
                placeholder: "Nama Siswa",
                value: siswaData.nama,
                onChange: handleChange,
                required: true,
                style: inputStyle
            }, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaForm.js",
                lineNumber: 38,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                type: "text",
                name: "kelas",
                placeholder: "Kelas",
                value: siswaData.kelas,
                onChange: handleChange,
                required: true,
                style: inputStyle
            }, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaForm.js",
                lineNumber: 47,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("input", {
                type: "text",
                name: "kamar",
                placeholder: "Nomor Kamar Asrama (Opsional)",
                value: siswaData.kamar,
                onChange: handleChange,
                style: inputStyle
            }, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaForm.js",
                lineNumber: 56,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
                style: {
                    display: 'flex',
                    gap: '10px',
                    marginTop: '5px'
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                        type: "submit",
                        style: saveButtonStyle,
                        children: siswaData.id ? 'Simpan Perubahan' : 'Tambah Siswa'
                    }, void 0, false, {
                        fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaForm.js",
                        lineNumber: 66,
                        columnNumber: 9
                    }, ("TURBOPACK compile-time value", void 0)),
                    siswaData.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("button", {
                        type: "button",
                        onClick: onCancelEdit,
                        style: cancelButtonStyle,
                        children: "Batal"
                    }, void 0, false, {
                        fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaForm.js",
                        lineNumber: 72,
                        columnNumber: 13
                    }, ("TURBOPACK compile-time value", void 0))
                ]
            }, void 0, true, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaForm.js",
                lineNumber: 65,
                columnNumber: 7
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaForm.js",
        lineNumber: 37,
        columnNumber: 5
    }, ("TURBOPACK compile-time value", void 0));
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
const __TURBOPACK__default__export__ = SiswaForm;
}),
"[project]/Documents/project-data-siswa1/project-data-siswa/pages/index.js [ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Home
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react/jsx-dev-runtime [external] (react/jsx-dev-runtime, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/react [external] (react, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$project$2d$data$2d$siswa1$2f$project$2d$data$2d$siswa$2f$components$2f$SiswaList$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaList.js [ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$project$2d$data$2d$siswa1$2f$project$2d$data$2d$siswa$2f$components$2f$SiswaForm$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/Documents/project-data-siswa1/project-data-siswa/components/SiswaForm.js [ssr] (ecmascript)");
;
;
;
;
// Data Awal untuk contoh
const initialData = [
    {
        id: 1,
        nama: 'Budi Santoso',
        kelas: 'X RPL',
        kamar: 'A-101'
    },
    {
        id: 2,
        nama: 'Citra Dewi',
        kelas: 'XI TKJ',
        kamar: 'B-205'
    }
];
function Home() {
    const [siswas, setSiswas] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(initialData);
    const [editingSiswa, setEditingSiswa] = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react__$5b$external$5d$__$28$react$2c$__cjs$29$__["useState"])(null);
    // CREATE / UPDATE
    const saveSiswa = (siswa)=>{
        if (siswa.id) {
            // Logika Update (U - Update)
            setSiswas(siswas.map((s)=>s.id === siswa.id ? siswa : s));
        } else {
            // Logika Create (C - Create)
            const newSiswa = {
                ...siswa,
                id: Date.now()
            }; // ID unik sementara
            setSiswas([
                ...siswas,
                newSiswa
            ]);
        }
        setEditingSiswa(null); // Reset formulir edit
    };
    // DELETE
    const deleteSiswa = (id)=>{
        // Logika Delete (D - Delete)
        setSiswas(siswas.filter((siswa)=>siswa.id !== id));
    };
    // Untuk memulai proses Edit
    const startEdit = (siswa)=>{
        setEditingSiswa(siswa);
    };
    const cancelEdit = ()=>{
        setEditingSiswa(null);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("div", {
        style: {
            padding: '20px',
            maxWidth: '800px',
            margin: '0 auto',
            fontFamily: 'Arial, sans-serif'
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h1", {
                children: "Manajemen Data Siswa/Asrama (Next.js Local State CRUD)"
            }, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/pages/index.js",
                lineNumber: 45,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("hr", {}, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/pages/index.js",
                lineNumber: 46,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                style: {
                    color: '#0070f3'
                },
                children: editingSiswa ? 'Edit Data Siswa' : 'Tambah Siswa Baru'
            }, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/pages/index.js",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$project$2d$data$2d$siswa1$2f$project$2d$data$2d$siswa$2f$components$2f$SiswaForm$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                currentSiswa: editingSiswa,
                onSave: saveSiswa,
                onCancelEdit: cancelEdit
            }, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/pages/index.js",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("hr", {}, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/pages/index.js",
                lineNumber: 55,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])("h2", {
                style: {
                    color: '#0070f3'
                },
                children: "Daftar Siswa"
            }, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/pages/index.js",
                lineNumber: 58,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$externals$5d2f$react$2f$jsx$2d$dev$2d$runtime__$5b$external$5d$__$28$react$2f$jsx$2d$dev$2d$runtime$2c$__cjs$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$Documents$2f$project$2d$data$2d$siswa1$2f$project$2d$data$2d$siswa$2f$components$2f$SiswaList$2e$js__$5b$ssr$5d$__$28$ecmascript$29$__["default"], {
                siswas: siswas,
                onEdit: startEdit,
                onDelete: deleteSiswa
            }, void 0, false, {
                fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/pages/index.js",
                lineNumber: 59,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/Documents/project-data-siswa1/project-data-siswa/pages/index.js",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__a9dbfde4._.js.map