    // src/components/ArticleList.jsx
    import React from 'react';
    import ArticleCard from './ArticleCard';
    import '../styles/ArticleList.css';

    const ArticleList = ({ articles, deleteArticle }) => {
    if (articles.length === 0) {
        return (
        <div className="article-list">
            <div className="no-articles">
            <h2>No hay artículos</h2>
            <p>¡Crea tu primer artículo para comenzar!</p>
            </div>
        </div>
        );
    }

    return (
        <div className="article-list">
        <h2 className="list-title">
            Artículos del Blog ({articles.length})
        </h2>
        
        <div className="articles-grid">
            {articles.map(article => (
            <ArticleCard 
                key={article.id} 
                article={article} 
                deleteArticle={deleteArticle}
            />
            ))}
        </div>
        </div>
    );
    };

    export default ArticleList;