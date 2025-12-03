import React from 'react';
import { Link } from 'react-router-dom';
import { MenuIcon } from './Icons';

const Header = ({ toggleSidebar }) => (
    <header className="header">
        <div className="logo-area">
            <button className="hamburger-btn" onClick={toggleSidebar}><MenuIcon /></button>
            <Link to="/" className="brand" style={{ textDecoration: 'none' }}>Emlakcim</Link>
        </div>
        <div className="search-bar"><input type="text" placeholder="Arama yapın..." /></div>
        <div className="user-actions"><Link to="/login" className="icon-btn">Giriş Yap</Link></div>
    </header>
);

export default Header;