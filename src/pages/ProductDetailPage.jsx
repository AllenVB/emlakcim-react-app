// src/pages/ProductDetailPage.jsx
import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, MapPinIcon, BedIcon, RulerIcon } from '../components/Icons';
// DİKKAT: Artık data.js'i değil, Context'i çağırıyoruz
import { useProducts } from '../context/ProductContext';

const ProductDetailPage = () => {
    const { id } = useParams();

    // 1. Context'ten güncel ürün listesini çek
    const { products } = useProducts();

    // 2. Bu güncel liste içinde arama yap (String/Number dönüşümüne dikkat)
    const product = products.find(p => p.id === parseInt(id));

    // Galeri State'i
    const [activeImage, setActiveImage] = useState("");

    // Ürün yüklendiğinde veya değiştiğinde ilk resmi seç
    useEffect(() => {
        if (product && product.images && product.images.length > 0) {
            setActiveImage(product.images[0]);
        }
    }, [product]);

    if (!product) return <div className="content-area">İlan bulunamadı.</div>;

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="content-area">
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', textDecoration: 'none', color: '#666' }}>
                <ArrowLeft /> Listeye Dön
            </Link>

            <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap' }}>

                {/* --- SOL TARAF: FOTO GALERİ --- */}
                <div style={{ flex: '1.5', minWidth: '300px' }}>
                    {/* Büyük Resim */}
                    <div style={{ height: '400px', borderRadius: '12px', overflow: 'hidden', marginBottom: '10px', border: '1px solid #e5e7eb', background: '#f3f4f6' }}>
                        {/* Resim varsa göster, yoksa placeholder */}
                        <img src={activeImage} alt="Main" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    {/* Küçük Resimler (Thumbnail) */}
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {product.images.map((img, index) => (
                            <div
                                key={index}
                                onClick={() => setActiveImage(img)}
                                style={{
                                    width: '80px', height: '60px', borderRadius: '8px', overflow: 'hidden', cursor: 'pointer',
                                    border: activeImage === img ? '2px solid #0f766e' : '2px solid transparent',
                                    opacity: activeImage === img ? 1 : 0.6
                                }}
                            >
                                <img src={img} alt="thumb" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                        ))}
                    </div>
                </div>

                {/* --- SAĞ TARAF: DETAYLAR --- */}
                <div style={{ flex: '1', background: 'white', padding: '25px', borderRadius: '12px', border: '1px solid #e5e7eb', height: 'fit-content' }}>
                    <div style={{ fontSize: '1.8rem', fontWeight: '700', color: '#0f766e', marginBottom: '10px' }}>{product.price}</div>
                    <h1 style={{ fontSize: '1.3rem', lineHeight: '1.4', marginBottom: '15px', color: '#1f2937' }}>{product.title}</h1>

                    <div style={{ display: 'flex', gap: '5px', color: '#6b7280', marginBottom: '20px', fontSize: '0.9rem' }}>
                        <MapPinIcon /> {product.loc}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '25px' }}>
                        <div style={detailBoxStyle}><strong>Oda:</strong> {product.rooms}</div>
                        <div style={detailBoxStyle}><strong>m²:</strong> {product.sqm}</div>
                        <div style={detailBoxStyle}><strong>Kat:</strong> {product.floor}</div>
                        <div style={detailBoxStyle}><strong>Isıtma:</strong> {product.heating}</div>
                        <div style={detailBoxStyle}><strong>Yaş:</strong> {product.age}</div>
                        <div style={detailBoxStyle}><strong>Tip:</strong> {product.type}</div>
                    </div>

                    <div style={{ marginBottom: '25px' }}>
                        <h3 style={{ fontSize: '1rem', marginBottom: '10px' }}>Açıklama</h3>
                        <p style={{ lineHeight: '1.6', color: '#4b5563', fontSize: '0.9rem' }}>{product.desc}</p>
                    </div>

                    <button style={{ width: '100%', padding: '15px', background: '#1e293b', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: '600', cursor: 'pointer' }}>
                        Satıcıyı Ara: 0555 123 45 67
                    </button>
                </div>

            </div>
        </motion.div>
    );
};

const detailBoxStyle = { background: '#f3f4f6', padding: '10px', borderRadius: '6px', fontSize: '0.9rem', color: '#374151' };

export default ProductDetailPage;