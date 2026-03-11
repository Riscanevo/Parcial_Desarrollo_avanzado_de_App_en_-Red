// src/App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import ArticleList from './components/ArticleList';
import ArticleForm from './components/ArticleForm';
import ArticleView from './components/ArticleView';
import Footer from './components/Footer';
import { loadArticles, saveArticles } from './utils/storage';
import './styles/App.css';

function App() {
  const [articles, setArticles] = useState(() => loadArticles());
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Guardar artículos cuando cambie el estado
  useEffect(() => {
    saveArticles(articles);
  }, [articles]);

  const addArticle = (newArticle) => {
    setArticles(prev => [...prev, newArticle]);
  };

  const updateArticle = (updatedArticle) => {
    setArticles(prev => 
      prev.map(article => 
        article.id === updatedArticle.id ? updatedArticle : article
      )
    );
  };

  const deleteArticle = (id) => {
    setArticles(prev => prev.filter(article => article.id !== id));
  };

  const filteredArticles = selectedCategory === 'all' 
    ? articles 
    : articles.filter(article => article.category === selectedCategory);

  return (
    <Router>
      <div className="app">
        <Header 
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
        
        <main className="main-content">
          <Routes>
            <Route 
              path="/" 
              element={
                <ArticleList 
                  articles={filteredArticles}
                  deleteArticle={deleteArticle}
                />
              } 
            />
            <Route 
              path="/new" 
              element={
                <ArticleForm 
                  addArticle={addArticle}
                />
              } 
            />
            <Route 
              path="/edit/:id" 
              element={
                <ArticleForm 
                  articles={articles}
                  updateArticle={updateArticle}
                />
              } 
            />
            <Route 
              path="/article/:id" 
              element={
                <ArticleView 
                  articles={articles}
                />
              } 
            />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;