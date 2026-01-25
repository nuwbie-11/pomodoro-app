import { useState, useEffect, useCallback } from 'react';

const useList = (storageKey, initialItems = []) => {
    const [items, setItems] = useState(() => {
        const saved = localStorage.getItem(storageKey);
        return saved ? JSON.parse(saved) : initialItems;
    });

    const [editingId, setEditingId] = useState(null);
    const [editingText, setEditingText] = useState('');

    // Persist items to localStorage
    useEffect(() => {
        localStorage.setItem(storageKey, JSON.stringify(items));
    }, [items, storageKey]);

    const addItem = useCallback((text, extraProps = {}) => {
        if (!text.trim()) return;

        const newItem = {
            id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
            text: text.trim(),
            completed: false,
            createdAt: new Date().toISOString(),
            ...extraProps
        };

        setItems(prev => [...prev, newItem]);
        return true;
    }, []);

    const deleteItem = useCallback((id) => {
        setItems(prev => prev.filter(item => item.id !== id));
    }, []);

    const toggleComplete = useCallback((id) => {
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, completed: !item.completed } : item
        ));
    }, []);

    const updateItem = useCallback((id, updates) => {
        setItems(prev => prev.map(item =>
            item.id === id ? { ...item, ...updates } : item
        ));
    }, []);

    const startEditing = useCallback((id, text) => {
        setEditingId(id);
        setEditingText(text);
    }, []);

    const saveEdit = useCallback(() => {
        if (!editingText.trim()) return;

        updateItem(editingId, { text: editingText.trim() });
        setEditingId(null);
        setEditingText('');
    }, [editingId, editingText, updateItem]);

    const cancelEdit = useCallback(() => {
        setEditingId(null);
        setEditingText('');
    }, []);

    const getStats = () => {
        const total = items.length;
        const completed = items.filter(item => item.completed).length;
        return { total, completed };
    };

    return {
        items,
        setItems,
        editingId,
        editingText,
        setEditingText,
        addItem,
        deleteItem,
        toggleComplete,
        updateItem,
        startEditing,
        saveEdit,
        cancelEdit,
        getStats
    };
};

export default useList;
