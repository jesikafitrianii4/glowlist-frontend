import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditProduk() {
    const { id } =useParams();
    const navigate = useNavigate();
    const [kategori, setKategori] = useState([]);
    const [formData, setFormData] = useState({
        judul:"",
        deskripsi:"",
        harga:"",
        id_kategori:"",
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`http://localhost:3001/produk/${id}`)
        .then((res) => res.json())
        .then((data) => {
            setFormData(data[0]); //ambil data pertama hasil query
            setLoading(false);
        })
        .catch((err) => console.error(err));
    }, [id]);

    const handleChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value });
    };

 useEffect(() => {
        const getKategori = async () => {
            try {
                const res = await fetch("http://localhost:3001/kategori");
                const data = await res.json()
                setKategori(data)
            } catch (err) {
                console.error("GAGAL MENGSNBIL KATEGORI:", err)
            }
        }
        getKategori()
    }, [])

const handleSumbit = async (e) => {
    e.preventDefault();
    await fetch(`http://localhost:3001/produk/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json" },
        body: JSON.stringify(formData),
    }),
    alert("Yakin mau menyimpan perubahan ini?");
    navigate("/produk");
};

if (loading) {
    return <div className="container mt-4">Loading...</div>;
}

return (
    <div className="container mt-4">
        <h2>Edit Produk</h2>
        <form onSubmit={handleSumbit} className="mt-3">
            <div className="mb-3">
                <label className="form-label">Judul</label>
                <input
                type="text"
                name="judul"
                value={formData.judul}
                onChange={handleChange}
                className="form-control"
                />
            </div>

            <div className="mb-3">
                    <label className="form-label">Deskripsi</label>
                    <textarea
                    name="deskripsi"
                    value={formData.deskripsi}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Masukkan deskripsi produk"
                    ></textarea>
                </div>

                <div className="mb-3">
                    <label className="form-label">Harga</label>
                    <input
                    type="number"
                    name="harga"
                    value={formData.harga}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Masukkan harga"
                    required
                    />
                </div>

                 <div className="mb-3">
                    <label className="form-label">Kategori</label>
                    <select
                    name="id_kategori"
                    value={formData.id_kategori}
                    onChange={handleChange}
                    className="form-select"
                    >
                        <option value="">--pilih kategori--</option>
                        {kategori.map((item)=> (
                            <option
                            key={item.id_kategori}
                            value={item.id_kategori}>
                                {item.kategori}
                            </option>
                        ))}
                        </select>
                </div>

            <button type="submit" className="btn btn-success me-2">
                Simpan Perubahan
            </button>
        </form>
    </div>
);
}
