    // src/components/ArticleForm.jsx
    import React, { useState, useEffect } from 'react';
    import { useNavigate, useParams } from 'react-router-dom';
    import { generateId, categories } from '../utils/storage';
    import '../styles/ArticleForm.css';

    const ArticleForm = ({ addArticle, updateArticle, articles = [] }) => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditing = Boolean(id);
    
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        category: 'personal',
        author: ''
    });
    
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Cargar datos para edición
    useEffect(() => {
        if (isEditing) {
        const article = articles.find(a => a.id === id);
        if (article) {
            setFormData({
            title: article.title,
            content: article.content,
            category: article.category,
            author: article.author
            });
        } else {
            navigate('/');
        }
        }
    }, [id, articles, isEditing, navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
        ...prev,
        [name]: value
        }));
        
        // Limpiar errores al escribir
        if (errors[name]) {
        setErrors(prev => ({
            ...prev,
            [name]: ''
        }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!formData.title.trim()) {
        newErrors.title = 'El título es obligatorio';
        } else if (formData.title.length < 3) {
        newErrors.title = 'El título debe tener al menos 3 caracteres';
        }
        
        if (!formData.content.trim()) {
        newErrors.content = 'El contenido es obligatorio';
        } else if (formData.content.length < 50) {
        newErrors.content = 'El contenido debe tener al menos 50 caracteres';
        }
        
        if (!formData.author.trim()) {
        newErrors.author = 'El nombre del autor es obligatorio';
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validateForm()) return;
        
        setIsSubmitting(true);
        
        try {
        if (isEditing) {
            const updatedArticle = {
            ...articles.find(a => a.id === id),
            ...formData,
            updatedAt: new Date().toISOString()
            };
            updateArticle(updatedArticle);
        } else {
            const newArticle = {
            ...formData,
            id: generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
            };
            addArticle(newArticle);
        }
        
        // Simular delay de envío
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        navigate('/');
        } catch (error) {
        console.error('Error saving article:', error);
        } finally {
        setIsSubmitting(false);
        }
    };

    return (
        <div className="article-form-container">
        <div className="form-header">
            <h2>{isEditing ? 'Editar Artículo' : 'Nuevo Artículo'}</h2>
            <button 
            type="button" 
            onClick={() => navigate('/')}
            className="btn-back"
            >
            ← Volver al inicio
            </button>
        </div>

        <form onSubmit={handleSubmit} className="article-form">
            <div className="form-group">
            <label htmlFor="title">Título del Artículo *</label>
            <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className={errors.title ? 'error' : ''}
                placeholder="Escribe un título atractivo..."
            />
            {errors.title && <span className="error-message">{errors.title}</span>}
            </div>

            <div className="form-row">
            <div className="form-group">
                <label htmlFor="author">Autor *</label>
                <input
                type="text"
                id="author"
                name="author"
                value={formData.author}
                onChange={handleChange}
                className={errors.author ? 'error' : ''}
                placeholder="Tu nombre..."
                />
                {errors.author && <span className="error-message">{errors.author}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="category">Categoría</label>
                <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                >
                {categories.slice(1).map(cat => (
                    <option key={cat.value} value={cat.value}>
                    {cat.label}
                    </option>
                ))}
                </select>
            </div>
            </div>

            <div className="form-group">
            <label htmlFor="content">
                Contenido del Artículo * 
                <span className="char-counter">
                ({formData.content.length} caracteres)
                </span>
            </label>
            <textarea
                id="content"
                name="content"
                value={formData.content}
                onChange={handleChange}
                className={errors.content ? 'error' : ''}
                placeholder="Escribe aquí el contenido de tu artículo..."
                rows={12}
            />
            {errors.content && <span className="error-message">{errors.content}</span>}
            </div>

            <div className="form-actions">
            <button 
                type="button" 
                onClick={() => navigate('/')}
                className="btn btn-secondary"
                disabled={isSubmitting}
            >
                Cancelar
            </button>
            <button 
                type="submit" 
                className="btn btn-primary"
                disabled={isSubmitting}
            >
                {isSubmitting 
                ? (isEditing ? 'Actualizando...' : 'Creando...') 
                : (isEditing ? 'Actualizar Artículo' : 'Crear Artículo')
                }
            </button>
            </div>
        </form>
        </div>
    );
    };

    export default ArticleForm;