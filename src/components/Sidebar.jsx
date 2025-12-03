// src/components/Sidebar.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import { HomeIcon, BuildingIcon } from './Icons';

const Sidebar = ({ isOpen }) => (
  <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
    <nav>
      {/* "to" kısımlarına dikkat: Query Parameter ekledik */}
      <Link to="/" className="nav-item"><HomeIcon /><span>Tüm İlanlar</span></Link>
      <Link to="/?cat=Satılık" className="nav-item"><BuildingIcon /><span>Konut (Satılık)</span></Link>
      <Link to="/?cat=Kiralık" className="nav-item"><BuildingIcon /><span>Konut (Kiralık)</span></Link>
      <Link to="/?cat=Arsa" className="nav-item"><span>Arsa & Arazi</span></Link>
      <Link to="/?cat=İşyeri" className="nav-item"><span>İşyeri & Ofis</span></Link>
    </nav>
    <div style={{marginTop: 'auto', padding: '10px'}}>
        <Link to="/ilan-ver" style={{textDecoration:'none'}}>
            <button className="post-ad-btn" style={{width: '100%'}}>+ Ücretsiz İlan Ver</button>
        </Link>
    </div>
  </aside>
);

export default Sidebar;