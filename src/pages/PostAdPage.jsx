import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext'; // Context'i çağır

const PostAdPage = () => {
    const { addProduct } = useProducts();
    const navigate = useNavigate();

    // Form verilerini tutan state
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        category: 'Satılık',
        type: 'Daire',
        rooms: '1+1',
        sqm: '',
        floor: '',
        heating: 'Kombi',
        age: '',
        loc: '',
        desc: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Fiyatı formatla (örn: 5000 -> 5.000 TL)
        const formattedPrice = new Intl.NumberFormat('tr-TR').format(formData.price) + " TL";

        const newAd = {
            ...formData,
            price: formattedPrice,
            sqm: formData.sqm + " m²",
            floor: formData.floor + ". Kat",
            age: formData.age + " Yıl"
        };

        addProduct(newAd); // Context'e ekle
        alert("İlanınız başarıyla yayınlandı!");
        navigate("/"); // Anasayfaya yönlendir
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="content-area">
            <div style={{ maxWidth: '800px', margin: '0 auto', background: 'white', padding: '40px', borderRadius: '16px', border: '1px solid #e5e7eb' }}>
                <h2 style={{ marginBottom: '30px', fontSize: '1.8rem', color: '#1e293b' }}>Ücretsiz İlan Ver</h2>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

                    <div className="form-group">
                        <label style={labelStyle}>İlan Başlığı</label>
                        <input name="title" onChange={handleChange} required type="text" placeholder="Örn: Sahibinden Satılık Lüks Daire" style={inputStyle} />
                    </div>

                    <div style={{ display: 'flex', gap: '20px' }}>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Fiyat (TL)</label>
                            <input name="price" onChange={handleChange} required type="number" placeholder="Örn: 5000000" style={inputStyle} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Şehir / İlçe</label>
                            <input name="loc" onChange={handleChange} required type="text" placeholder="Örn: İstanbul, Kadıköy" style={inputStyle} />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '20px' }}>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Kategori</label>
                            <select name="category" onChange={handleChange} style={inputStyle}>
                                <option value="Satılık">Satılık</option>
                                <option value="Kiralık">Kiralık</option>
                            </select>
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Emlak Tipi</label>
                            <select name="type" onChange={handleChange} style={inputStyle}>
                                <option value="Daire">Daire</option>
                                <option value="Villa">Villa</option>
                                <option value="Arsa">Arsa</option>
                                <option value="İşyeri">İşyeri</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '20px' }}>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Oda Sayısı</label>
                            <select name="rooms" onChange={handleChange} style={inputStyle}>
                                <option>1+1</option>
                                <option>2+1</option>
                                <option>3+1</option>
                                <option>4+1</option>
                                <option>Villa</option>
                            </select>
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Metrekare (m²)</label>
                            <input name="sqm" onChange={handleChange} required type="number" placeholder="120" style={inputStyle} />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: '20px' }}>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Bulunduğu Kat</label>
                            <input name="floor" onChange={handleChange} required type="number" placeholder="3" style={inputStyle} />
                        </div>
                        <div style={{ flex: 1 }}>
                            <label style={labelStyle}>Bina Yaşı</label>
                            <input name="age" onChange={handleChange} required type="number" placeholder="5" style={inputStyle} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label style={labelStyle}>Açıklama</label>
                        <textarea name="desc" onChange={handleChange} required rows="5" placeholder="İlan detaylarını buraya yazınız..." style={inputStyle}></textarea>
                    </div>

                    <button type="submit" style={{ marginTop: '10px', padding: '15px', background: '#0f766e', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: '600', cursor: 'pointer' }}>
                        İlanı Yayınla
                    </button>
                </form>
            </div>
        </motion.div>
    );
};

const labelStyle = { display: 'block', marginBottom: '8px', fontWeight: '600', fontSize: '0.9rem', color: '#374151' };
const inputStyle = { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #d1d5db', fontSize: '1rem', outline: 'none' };

export default PostAdPage;