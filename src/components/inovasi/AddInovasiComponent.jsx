
import React, {useEffect, useState} from "react";
import {
    addInovasi,
    getInovasiById,
    updateInovasi,
} from "../../services/InovasiService";
import {Link, useParams } from "react-router-dom";

function AddInovasiComponent() {
    const [judulInovasi, setJudulInovasi] = useState("");
    const [deskripsiInovasi, setDeskripsiInovasi] = useState("");
    const [kategoriInovasi, setKategoriInovasi] = useState("");
    const [tanggalInovasi, setTanggalInovasi] = useState("");
    const [pengusulInovasi, setPengusulInovasi] = useState("");
    const [unitInovasi, setUnitInovasi] = useState("");
    const [manfaatInovasi, setManfaatInovasi] = useState("");
    const [potensiInovasi, setPotensiInovasi] = useState("");
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);

    const {id} = useParams();

    const formatDateForInput = (dateValue) => {
        if (!dateValue) return "";
        
        try {
            const d = new Date(dateValue);
            if (!isNaN(d.getTime())) {
                const yyyy = d.getFullYear();
                const mm = String(d.getMonth() + 1).padStart(2, "0");
                const dd = String(d.getDate()).padStart(2, "0");
                return `${yyyy}-${mm}-${dd}`;
            }
        } catch (err) {
            console.error("Error formatting date:", err);
        }
        return String(dateValue).slice(0, 10);
    };

    useEffect(() => {
        if (id) {
            const fetchInovasi = async () => {
                try {
                    const response = await getInovasiById(id);
                    const data = response.data;

                    setJudulInovasi(data.ino_judul || "");
                    setDeskripsiInovasi(data.ino_deskripsi || "");
                    setKategoriInovasi(data.ino_kategori || "");
                    setTanggalInovasi(formatDateForInput(data.ino_tanggalsubmit) );
                    setPengusulInovasi(data.ino_pengusul || "");
                    setUnitInovasi(data.ino_unit || "");
                    setManfaatInovasi(data.ino_manfaat || "");
                    setPotensiInovasi(data.ino_potensi_savings || "");
                } catch (error) {
                    console.error("Error fetching inovasi data:", error);
                    setError("Gagal saat mengambil data inovasi.");
                }
            };
            fetchInovasi();
        }
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);
        setSuccessMessage(null);

        try {
            if (id) {
                const updatedInovasi = {
                    ino_id: id,
                    ino_judul: judulInovasi,
                    ino_deskripsi: deskripsiInovasi,
                    ino_kategori: kategoriInovasi,
                    ino_tanggalsubmit: tanggalInovasi,
                    ino_pengusul: pengusulInovasi,
                    ino_unit: unitInovasi,
                    ino_manfaat: manfaatInovasi,
                    ino_potensi_savings: potensiInovasi,
                };
                
                await updateInovasi(updatedInovasi);
                setSuccessMessage("Inovasi berhasil diperbarui.");
            } else {
                const newInovasi = {
                    ino_judul: judulInovasi,
                    ino_deskripsi: deskripsiInovasi,
                    ino_kategori: kategoriInovasi,
                    ino_tanggalsubmit: tanggalInovasi,
                    ino_pengusul: pengusulInovasi,
                    ino_unit: unitInovasi,
                    ino_manfaat: manfaatInovasi,
                    ino_potensi_savings: potensiInovasi,
                };
                
                await addInovasi(newInovasi);
                setSuccessMessage("Inovasi berhasil ditambahkan.");
            }

            // Reset form setelah berhasil
            setJudulInovasi("");
            setDeskripsiInovasi("");
            setKategoriInovasi("");
            setTanggalInovasi("");
            setPengusulInovasi("");
            setUnitInovasi("");
            setManfaatInovasi("");
            setPotensiInovasi("");

        } catch (error) {
            console.error("Error saat menyimpan inovasi:", error);
            setError("Gagal saat menyimpan data inovasi.");
        }
    };

    return (
        <div className="container mt-4">
            {id ? <h2>Edit Inovasi</h2> : <h2>Tambah Inovasi</h2>}
            {error && <div className="alert alert-danger">{error}</div>}
            {successMessage && <div className="alert alert-success">{successMessage}</div>}

            <form onSubmit={handleSubmit}>
                <div className="mb-3">
                    <label htmlFor="judulInovasi" className="form-label">Judul Inovasi</label>
                    <input
                        type="text"
                        className="form-control"
                        id="judulInovasi"
                        value={judulInovasi}
                        onChange={(e) => setJudulInovasi(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="deskripsiInovasi" className="form-label">Deskripsi Inovasi</label>
                    <textarea
                        className="form-control"
                        id="deskripsiInovasi"
                        value={deskripsiInovasi}
                        onChange={(e) => setDeskripsiInovasi(e.target.value)}
                        required
                    ></textarea>
                </div>
                <div className="mb-3">
                    <label htmlFor="kategoriInovasi" className="form-label">Kategori Inovasi</label>
                    <select
                        className="form-control"
                        id="kategoriInovasi"
                        value={kategoriInovasi}
                        onChange={(e) => setKategoriInovasi(e.target.value)}
                        required
                    >
                        <option value="">Pilih Kategori</option>
                        <option value="SS">SS</option>
                        <option value="Non-SS">Non-SS</option>
                    </select>
                </div>
                <div className="mb-3">
                    <label htmlFor="tanggalInovasi" className="form-label">Tanggal Inovasi</label>
                    <input
                        type="date"
                        className="form-control"
                        id="tanggalInovasi"
                        value={tanggalInovasi}
                        onChange={(e) => setTanggalInovasi(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="pengusulInovasi" className="form-label">Pengusul Inovasi</label>
                    <input
                        type="text"
                        className="form-control"
                        id="pengusulInovasi"
                        value={pengusulInovasi}
                        onChange={(e) => setPengusulInovasi(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="unitInovasi" className="form-label">Unit Inovasi</label>
                    <input
                        type="text"
                        className="form-control"
                        id="unitInovasi"
                        value={unitInovasi}
                        onChange={(e) => setUnitInovasi(e.target.value)}
                        required
                    />
                </div>
                <div className="mb-3">
                    <label htmlFor="manfaatInovasi" className="form-label">Manfaat Inovasi</label>
                    <textarea
                        className="form-control"
                        id="manfaatInovasi"
                        value={manfaatInovasi}
                        onChange={(e) => setManfaatInovasi(e.target.value)}
                        required
                    ></textarea>
                </div>
                <div className="mb-3">
                    <label htmlFor="potensiInovasi" className="form-label">Potensi Savings</label>
                    <input 
                        type="number"
                        className="form-control"
                        id="potensiInovasi"
                        value={potensiInovasi}
                        onChange={(e) => setPotensiInovasi(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary">
                    {id ? "Update Inovasi" : "Tambah Inovasi"}
                </button>
                <Link to="/list-inovasi" className="btn btn-secondary ms-2">
                    Kembali Ke List Inovasi
                </Link>
            </form>        
        </div>
    );
}

export default AddInovasiComponent;
    
