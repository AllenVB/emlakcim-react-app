import React, { createContext, useState, useContext, useEffect } from 'react';
import { PRODUCTS as initialData } from '../data';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  // 1. BAŞLANGIÇ: Önce tarayıcının hafızasına (localStorage) bak, orada veri var mı?
  // Varsa onu kullan, yoksa bizim standart 'initialData'yı kullan.
  const [products, setProducts] = useState(() => {
    const savedProducts = localStorage.getItem('emlakcim_products');
    return savedProducts ? JSON.parse(savedProducts) : initialData;
  });

  // 2. TAKİP: 'products' listesi her değiştiğinde (yeni ilan eklendiğinde),
  // güncel halini tarayıcı hafızasına (localStorage) kaydet.
  useEffect(() => {
    localStorage.setItem('emlakcim_products', JSON.stringify(products));
  }, [products]);

  const addProduct = (newProduct) => {
    // ID oluşturma mantığı (Eğer liste boşsa 1'den başla)
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    
    const defaultImages = [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80",
      "https://images.unsplash.com/photo-1484154218962-a1c00207099b?w=800&q=80",
      "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80",
      "https://images.unsplash.com/photo-1502005229766-52835791e802?w=800&q=80"
    ];

    const productWithId = { 
        ...newProduct, 
        id: newId,
        images: newProduct.images && newProduct.images.length > 0 ? newProduct.images : defaultImages 
    };

    // Yeni listeyi oluştur
    setProducts([productWithId, ...products]);
  };

  return (
    <ProductContext.Provider value={{ products, addProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);