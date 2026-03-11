    // src/components/Footer.jsx
    import React from 'react';
    import '../styles/Footer.css';

    const Footer = () => {
    const currentYear = new Date().getFullYear();
    
    return (
        <footer className="footer">
        <div className="footer-content">
            <div className="footer-section">
            <h3>📝 Mi Blog Personal</h3>
            <p>Compartiendo experiencias y conocimientos a través de artículos únicos.</p>
            </div>
            
            <div className="footer-section">
            <h4>Enlaces</h4>
            <ul>
                <li><a href="/">Inicio</a></li>
                <li><a href="/new">Nuevo Artículo</a></li>
            </ul>
            </div>
            
            <div className="footer-section">
            <h4>Tecnologías</h4>
            <ul>
                <li>React 18</li>
                <li>React Router</li>
                <li>LocalStorage</li>
                <li>CSS3</li>
            </ul>
            </div>
        </div>
        
        <div className="footer-bottom">
            <p>&copy; {currentYear} Mi Blog Personal - Desarrollo Web Avanzado</p>
        </div>
        </footer>
    );
    };

    export default Footer;