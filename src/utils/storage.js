    // src/utils/storage.js
    const STORAGE_KEY = 'blog-articles';

    export const loadArticles = () => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored ? JSON.parse(stored) : getDefaultArticles();
    } catch (error) {
        console.error('Error loading articles:', error);
        return getDefaultArticles();
    }
    };

    export const saveArticles = (articles) => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(articles));
    } catch (error) {
        console.error('Error saving articles:', error);
    }
    };

    const getDefaultArticles = () => [
    {
        id: '1',
        title: 'Mi primer artículo',
        content: 'Este es el contenido de mi primer artículo en el blog. Aquí compartiré mis experiencias y aprendizajes sobre desarrollo web.',
        category: 'personal',
        author: 'Mi Nombre',
        createdAt: new Date('2026-03-01').toISOString(),
        updatedAt: new Date('2026-03-01').toISOString()
    },
    {
        id: '2', 
        title: 'Aprendiendo React',
        content: 'React es una biblioteca increíble para crear interfaces de usuario. En este artículo exploraremos sus conceptos fundamentales.',
        category: 'tecnologia',
        author: 'Mi Nombre',
        createdAt: new Date('2026-03-05').toISOString(),
        updatedAt: new Date('2026-03-05').toISOString()
    }
    ];

    export const generateId = () => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
    };

    export const categories = [
    { value: 'all', label: 'Todas las categorías' },
    { value: 'personal', label: 'Personal' },
    { value: 'tecnologia', label: 'Tecnología' },
    { value: 'viajes', label: 'Viajes' },
    { value: 'cocina', label: 'Cocina' },
    { value: 'libros', label: 'Libros' },
    { value: 'otros', label: 'Otros' }
    ];