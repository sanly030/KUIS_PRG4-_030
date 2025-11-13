import React, { useEffect, useState } from "react";
import { listInovasi, deleteInovasi } from "../../services/InovasiService";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

function ListInovasiComponent() {
    const [inovasiData, setInovasiData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterKategori, setFilterKategori] = useState("all");

    const fetchInovasi = async () => {
        try {
            const response = await listInovasi();
            setInovasiData(response.data);
        } catch (error) {
            console.error("Error fetching inovasi data:", error);
            setError("Gagal saat mengambil data inovasi.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInovasi();
    }, []);

    const handleDelete = async (idInovasi) => {
        Swal.fire({
            title: "Yakin ingin menghapus data ini?",
            text: "Kamu tidak bisa mengulang kembali!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Ya, Hapus!",
            cancelButtonText: "Batal",
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await deleteInovasi(idInovasi);
                    Swal.fire({
                        title: "Terhapus!",
                        text: "Data telah berhasil dihapus.",
                        icon: "success",
                        timer: 1500,
                        showConfirmButton: false,
                    });
                    fetchInovasi();
                } catch (error) {
                    console.error("Gagal menghapus data inovasi:", error);
                    Swal.fire({
                        title: "Gagal!",
                        text: "Terjadi kesalahan saat menghapus data inovasi.",
                        icon: "error",
                    });
                }
            }
        });
    };

    // Filter Inovasi
    const filteredInovasi = inovasiData.filter((item) => {
        const matchSearch = item.ino_judul?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.ino_unit?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchKategori = filterKategori === "all" || item.ino_kategori === filterKategori;
        return matchSearch && matchKategori;
    });

    const totalInovasi = inovasiData.length;
    const inovasiSS = inovasiData.filter(p => p.ino_kategori === "SS").length;

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "400px" }}>
                <div className="spinner-border text-primary" role="status" style={{ width: "3rem", height: "3rem" }}>
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container-fluid py-4">
            {/* Header Section */}
            <div className="row mb-4">
                <div className="col">
                    <div className="d-flex justify-content-between align-items-center">
                        <div>
                            <h2 className="fw-bold mb-1">
                                <i className="bi bi-lightbulb text-primary me-2"></i>
                                Manajemen Inovasi
                            </h2>
                            <p className="text-muted mb-0">Kelola semua inovasi dalam sistem</p>
                        </div>
                        <Link to="/tambah-inovasi" className="btn btn-primary btn-lg shadow-sm">
                            <i className="bi bi-plus-circle me-2"></i>Tambah Inovasi
                        </Link>
                    </div>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="row mb-4">
                <div className="col-md-4 mb-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="flex-shrink-0">
                                    <div className="bg-primary bg-opacity-10 rounded-3 p-3">
                                        <i className="bi bi-lightbulb text-primary fs-3"></i>
                                    </div>
                                </div>
                                <div className="flex-grow-1 ms-3">
                                    <h6 className="text-muted mb-1">Total Inovasi</h6>
                                    <h3 className="fw-bold mb-0">{totalInovasi}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="col-md-4 mb-3">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <div className="d-flex align-items-center">
                                <div className="flex-shrink-0">
                                    <div className="bg-success bg-opacity-10 rounded-3 p-3">
                                        <i className="bi bi-check-circle text-success fs-3"></i>
                                    </div>
                                </div>
                                <div className="flex-grow-1 ms-3">
                                    <h6 className="text-muted mb-1">Kategori SS</h6>
                                    <h3 className="fw-bold mb-0">{inovasiSS}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Error Alert */}
            {error && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                    <i className="bi bi-exclamation-triangle me-2"></i>
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError(null)}></button>
                </div>
            )}

            {/* Table Card */}
            <div className="card border-0 shadow-sm">
                <div className="card-header bg-white py-3">
                    <div className="row align-items-center">
                        <div className="col-md-6 mb-3 mb-md-0">
                            <div className="input-group">
                                <span className="input-group-text bg-light border-0">
                                    <i className="bi bi-search"></i>
                                </span>
                                <input
                                    type="text"
                                    className="form-control border-0 bg-light"
                                    placeholder="Cari judul atau unit..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="d-flex justify-content-md-end">
                                <select
                                    className="form-select w-auto"
                                    value={filterKategori}
                                    onChange={(e) => setFilterKategori(e.target.value)}
                                >
                                    <option value="all">Semua Kategori</option>
                                    <option value="SS">SS</option>
                                    <option value="Non-SS">Non-SS</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="card-body p-0">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0">
                            <thead className="bg-light">
                                <tr>
                                    <th className="text-center py-3 fw-semibold">ID</th>
                                    <th className="py-3 fw-semibold">Judul Inovasi</th>
                                    <th className="py-3 fw-semibold">Deskripsi</th>
                                    <th className="text-center py-3 fw-semibold">Kategori</th>
                                    <th className="text-center py-3 fw-semibold">Tanggal</th>
                                    <th className="text-center py-3 fw-semibold">Pengusul</th>
                                    <th className="text-center py-3 fw-semibold">Unit</th>
                                    <th className="text-center py-3 fw-semibold">Potensi Savings</th>
                                    <th className="text-center py-3 fw-semibold">Aksi</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredInovasi.length > 0 ? (
                                    filteredInovasi.map((item) => (
                                        <tr key={item.ino_id}>
                                            <td className="text-center">
                                                <span className="badge bg-light text-dark">{item.ino_id}</span>
                                            </td>
                                            <td>
                                                <div className="fw-semibold">{item.ino_judul}</div>
                                            </td>
                                            <td>
                                                <span className="text-muted">
                                                    {item.ino_deskripsi?.substring(0, 50)}...
                                                </span>
                                            </td>
                                            <td className="text-center">
                                                <span className={`badge ${item.ino_kategori === 'SS' ? 'bg-success' : 'bg-warning'}`}>
                                                    {item.ino_kategori}
                                                </span>
                                            </td>
                                            <td className="text-center">{item.ino_tanggalsubmit}</td>
                                            <td className="text-center">{item.ino_pengusul}</td>
                                            <td className="text-center">{item.ino_unit}</td>
                                            <td className="text-end">
                                                {Number(item.ino_potensi_savings).toLocaleString("id-ID", {
                                                    style: "currency",
                                                    currency: "IDR",
                                                })}
                                            </td>
                                            <td className="text-center">
                                                <div className="d-flex gap-2 justify-content-center">
                                                    <Link
                                                        to={`/edit-inovasi/${item.ino_id}`}
                                                        className="btn btn-sm btn-warning"
                                                    >
                                                        <i className="bi bi-pencil me-1"></i>Edit
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-danger"
                                                        onClick={() => handleDelete(item.ino_id)}
                                                    >
                                                        <i className="bi bi-trash me-1"></i>Hapus
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="text-center py-5">
                                            <div className="text-muted">
                                                <i className="bi bi-inbox fs-1 d-block mb-3"></i>
                                                <p className="mb-0">
                                                    {searchTerm || filterKategori !== "all"
                                                        ? "Tidak ada inovasi yang sesuai dengan pencarian"
                                                        : "Tidak ada inovasi ditemukan"}
                                                </p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                {filteredInovasi.length > 0 && (
                    <div className="card-footer bg-white border-top-0">
                        <div className="d-flex justify-content-between align-items-center">
                            <p className="text-muted mb-0">
                                Menampilkan {filteredInovasi.length} dari {totalInovasi} inovasi
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default ListInovasiComponent;