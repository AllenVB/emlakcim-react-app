import React from 'react';
import { motion } from 'framer-motion';

const pageTransition = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -10 },
    transition: { duration: 0.3 }
};

const LoginPage = () => (
    <motion.div {...pageTransition} className="content-area" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
        <div style={{ background: 'white', padding: '3rem', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)', width: '100%', maxWidth: '400px' }}>
            <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>Giriş Yap</h2>
            <input type="text" placeholder="E-posta" className="filter-input" style={{ width: '100%', marginBottom: '1rem' }} />
            <input type="password" placeholder="Şifre" className="filter-input" style={{ width: '100%', marginBottom: '1.5rem' }} />
            <button className="post-ad-btn" style={{ width: '100%' }}>Giriş</button>
        </div>
    </motion.div>
);

export default LoginPage;