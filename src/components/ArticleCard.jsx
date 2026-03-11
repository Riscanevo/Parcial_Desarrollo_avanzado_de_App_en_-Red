    // src/components/ArticleCard.jsx
    import React, { useState } from 'react';
    import { Link } from 'react-router-dom';
    import { format } from 'date-fns';
    import { es } from 'date-fns/locale';
    import '../styles/ArticleCard.css';

    const ArticleCard = ({ article, deleteArticle }) => {
    const [showConfirm, setShowConfirm] = useState(false);

    const handleDelete = () => {
        if (showConfirm) {
        deleteArticle(article.id);
        } else {
        setShowConfirm(true);
        setTimeout(() => setShowConfirm(false), 3000);
        }
    };

    const formatDate = (dateString) => {
        try {
        return format(new Date(dateString), 'dd MMMM yyyy', { locale: es });
        } catch {
        return 'Fecha inválida';
        }
    };

    const truncateContent = (content, maxLength = 150) => {
        if (content.length <= maxLength) return content;
        return content.substr(0, maxLength) + '...';
    };

    return (
        <article className="article-card">
        <div className="card-header">
            <span className={`category-badge category-${article.category}`}>
            {article.category}
            </span>
            <div className="card-actions">
            <Link 
                to={`/edit/${article.id}`} 
                className="btn btn-edit"
                title="Editar artículo"
            >
                ✏️
            </Link>
            <button 
                onClick={handleDelete}
                className={`btn btn-delete ${showConfirm ? 'confirm' : ''}`}
                title={showConfirm ? 'Confirmar eliminación' : 'Eliminar artículo'}
            >
                {showConfirm ? '⚠️ ¿Confirmar?' : '🗑️'}
            </button>
            </div>
        </div>

        <h3 className="article-title">
            <Link to={`/article/${article.id}`}>
            {article.title}
            </Link>
        </h3>

        <p className="article-preview">
            {truncateContent(article.content)}
        </p>

        <div className="card-footer">
            <span className="author">Por {article.author}</span>
            <span className="date">{formatDate(article.createdAt)}</span>
        </div>

        <Link to={`/article/${article.id}`} className="read-more">
            Leer completo →
        </Link>
        </article>
    );
    };

    export default ArticleCard;