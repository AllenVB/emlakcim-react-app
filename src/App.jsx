// src/App.jsx
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ProductProvider } from './context/ProductContext'; // <--- YENİ EKLENDİ
import './App.css';

import Header from './components/Header.jsx';
import Sidebar from './components/Sidebar.jsx';
import HomePage from './pages/HomePage.jsx';
import ProductDetailPage from './pages/ProductDetailPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import PostAdPage from './pages/PostAdPage.jsx';

const AnimatedRoutes = () => {
  const location = useLocation();
  return (
    <AnimatePresence mode='wait'>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<HomePage />} />
        <Route path="/ilan/:id" element={<ProductDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/ilan-ver" element={<PostAdPage />} />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <ProductProvider> {/* <--- UYGULAMAYI SARMALADIK */}
      <Router>
        <div className="app-container">
          <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
          <div className="main-wrapper">
            <Sidebar isOpen={sidebarOpen} />
            <AnimatedRoutes />
          </div>
        </div>
      </Router>
    </ProductProvider>
  );
}

export default App;