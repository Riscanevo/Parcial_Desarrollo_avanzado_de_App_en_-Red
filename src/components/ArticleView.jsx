    // src/components/ArticleView.jsx
    import React from 'react';
    import { useParams, useNavigate, Link } from 'react-router-dom';
    import { format } from 'date-fns';
    import { es } from 'date-fns/locale';
    import '../styles/ArticleView.css';

    const ArticleView = ({ articles }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    
    const article = articles.find(a => a.id === id);
    
    if (!article) {
        return (
        <div className="article-view-container">
            <div className="not-found">
            <h2>Artículo no encontrado</h2>
            <p>El artículo que buscas no existe o ha sido eliminado.</p>
            <button onClick={() => navigate('/')} className="btn btn-primary">
                Volver al inicio
            </button>
            </div>
        </div>
        );
    }

    const formatDate = (dateString) => {
        try {
        return format(new Date(dateString), 'dd MMMM yyyy \'a las\' HH:mm', { locale: es });
        } catch {
        return 'Fecha inválida';
        }
    };

    return (
        <div className="article-view-container">
        <div className="article-view">
            <header className="article-header">
            <button 
                onClick={() => navigate('/')} 
                className="btn-back"
            >
                ← Volver al blog
            </button>
            
            <div className="article-meta">
                <span className={`category-badge category-${article.category}`}>
                {article.category}
                </span>
                <div className="article-actions">
                <Link to={`/edit/${article.id}`} className="btn btn-edit">
                    ✏️ Editar
                </Link>
                </div>
            </div>
            </header>

            <article className="article-content">
            <h1 className="article-title">{article.title}</h1>
            
            <div className="article-info">
                <span className="author">
                📝 Por <strong>{article.author}</strong>
                </span>
                <span className="date">
                🕒 Publicado el {formatDate(article.createdAt)}
                </span>
                {article.updatedAt !== article.createdAt && (
                <span className="updated">
                    ✏️ Actualizado el {formatDate(article.updatedAt)}
                </span>
                )}
            </div>

            <div className="article-body">
                {article.content.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
                ))}
            </div>
            </article>

            <footer className="article-footer">
            <div className="reading-stats">
                <span>📊 {article.content.split(' ').length} palabras</span>
                <span>⏱️ ~{Math.ceil(article.content.split(' ').length / 200)} min de lectura</span>
            </div>
            
            <div className="article-navigation">
                <Link to="/" className="btn btn-secondary">
                Ver todos los artículos
                </Link>
            </div>
            </footer>
        </div>
        </div>
    );
    };

    export default ArticleView;