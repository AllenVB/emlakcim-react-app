import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useProducts } from '../context/ProductContext'; // <--- YENİ IMPORT
import { MapPinIcon, BedIcon, RulerIcon } from '../components/Icons';

const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.3 }
};

const HomePage = () => {
  const { products } = useProducts(); // <--- ARTIK VERİYİ BURADAN ALIYORUZ
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('cat');

  const filteredProducts = categoryFilter 
    ? products.filter(p => p.category === categoryFilter)
    : products;

  // ... (Geri kalan return kısmı AYNI kalacak, sadece PRODUCTS yerine products kullanıldığına emin ol)
  return (
    <motion.div {...pageTransition} className="content-area">
      {/* ... FilterSection kodu buraya ... */}
      
      {/* Önceki kodların aynısı devam ediyor... */}
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.8rem', fontWeight:'700', color: '#1e293b' }}>
        {categoryFilter ? `${categoryFilter} İlanları` : "Tüm İlanlar"}
      </h2>
       {/* ... */}
       <div className="product-grid">
        {filteredProducts.map(product => (
           // ... Kart kodları aynen kalacak
           <Link to={`/ilan/${product.id}`} key={product.id} style={{textDecoration:'none', color:'inherit'}}>
            <div className="card">
              <div className="card-image">
                <img src={product.images[0]} alt={product.title} />
                 {/* ... */}
              </div>
              <div className="card-details">
                <div className="card-price">{product.price}</div>
                <h3 className="card-title">{product.title}</h3>
                <div style={{display:'flex', alignItems:'center', gap:'5px', color:'#6b7280', fontSize:'13px', marginBottom:'12px'}}>
                    <MapPinIcon /> {product.loc}
                </div>
                <div style={{
                    display:'flex', justifyContent:'space-between', borderTop:'1px solid #f3f4f6', 
                    paddingTop:'12px', marginTop:'auto', color:'#4b5563', fontSize:'13px', fontWeight:'500'
                }}>
                    <div style={{display:'flex', alignItems:'center', gap:'4px'}}><BedIcon /> {product.rooms}</div>
                    <div style={{display:'flex', alignItems:'center', gap:'4px'}}><RulerIcon /> {product.sqm}</div>
                    <div>{product.floor}</div>
                </div>
              </div>
            </div>
          </Link>
        ))}
       </div>
    </motion.div>
  );
};
export default HomePage;