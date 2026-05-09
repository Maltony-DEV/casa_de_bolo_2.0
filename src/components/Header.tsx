import React from 'react';
import { Search, ShoppingCart, User } from 'lucide-react';
import './Header.css';

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo">
          <img src="/logo.jpg" alt="Casa de Bolos Maria Alice" className="site-logo" />
        </div>

        <div className="nav-container">
          <div className="top-bar">
            <div className="search-bar">
              <Search size={18} className="search-icon" />
              <input type="text" placeholder="Search" />
            </div>
            <div className="user-actions">
              <a href="#" className="action-link">
                <User size={18} />
                <span>Login/Signup</span>
              </a>
              <a href="#" className="action-link">
                <ShoppingCart size={18} />
              </a>
            </div>
          </div>

          <nav className="main-nav">
            <ul>
              <li><a href="#">Bolos</a></li>
              <li><a href="#">Temáticos</a></li>
              <li><a href="#">Sobremesas</a></li>
              <li><a href="#">Aniversário</a></li>
              <li><a href="#">Ocasiões</a></li>
            </ul>
            <button className="btn-primary">Faça seu Pedido</button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
