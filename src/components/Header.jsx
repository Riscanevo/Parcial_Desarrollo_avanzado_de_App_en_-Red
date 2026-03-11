        // src/components/Header.jsx
        import React, { useState } from 'react';
        import { Link } from 'react-router-dom';
        import { categories } from '../utils/storage';
    import '../styles/Header.css';

    const Header = ({ selectedCategory, setSelectedCategory }) => {
    const [searchTerm, setSearchTerm] = useState('');
        return (
            <header className="header">
            <div className="header-content">
                <h1 className="logo">
                <Link to="/">📝 Mi Blog Personal</Link>
                </h1>
                
                <nav className="main-nav">
                <Link to="/" className="nav-link">Inicio</Link>
                <Link to="/new" className="nav-link btn-primary">Nuevo Artículo</Link>
                </nav>
            </div>
            
            <div className="filters">
                <label htmlFor="category-filter">Filtrar por categoría:</label>
                <select 
                id="category-filter"
                value={selectedCategory} 
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="category-select"
                >
                {categories.map(category => (
                    <option key={category.value} value={category.value}>
                    {category.label}
                    </option>
                ))}
                </select>
                
                <div className="search-bar">
                <input
                    type="text"
                    placeholder="Buscar artículos..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                />
                </div>
            </div>
            </header>
        );
        };

        export default Header;