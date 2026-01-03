import { useState, useEffect } from 'react';

const STORAGE_KEY = 'life_balance_data';

const CATEGORIES_KEY = 'life_balance_categories';

const DEFAULT_CATEGORIES = [
    { id: 'work', label: 'Work Office', type: 'work', color: '#3b82f6', icon: 'Briefcase' },
    { id: 'fitness', label: 'Fitness', type: 'activity', color: '#10b981', icon: 'Dumbbell' },
    { id: 'learning', label: 'Learning', type: 'activity', color: '#f59e0b', icon: 'BookOpen' },
    { id: 'family', label: 'Family Time', type: 'activity', color: '#ec4899', icon: 'Heart' }
];

export function useTracker() {
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : {};
    });

    const [categories, setCategories] = useState(() => {
        try {
            const saved = localStorage.getItem(CATEGORIES_KEY);
            return saved ? (JSON.parse(saved) || DEFAULT_CATEGORIES) : DEFAULT_CATEGORIES;
        } catch (e) {
            console.error('Failed to parse categories', e);
            return DEFAULT_CATEGORIES;
        }
    });

    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }, [data]);

    useEffect(() => {
        localStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
    }, [categories]);

    const getDayData = (dateKey = date) => {
        const day = data[dateKey] || {};
        // Ensure all categories have a place in the data, even if empty
        const initializedDay = { ...day };
        categories.forEach(cat => {
            if (!initializedDay[cat.id]) {
                initializedDay[cat.id] = cat.type === 'work' ? { duration: 0, notes: '' } : [];
            }
        });
        return initializedDay;
    };

    const updateDayData = (section, value, dateKey = date) => {
        setData(prev => {
            const currentDay = prev[dateKey] || {};
            return {
                ...prev,
                [dateKey]: {
                    ...currentDay,
                    [section]: value
                }
            };
        });
    };

    const addEntry = (section, entry, dateKey = date) => {
        const dayData = getDayData(dateKey);
        const sectionData = Array.isArray(dayData[section]) ? dayData[section] : [];
        updateDayData(section, [...sectionData, { id: Date.now(), ...entry }], dateKey);
    };

    // Specific updaters
    const updateWork = (duration, dateKey = date) => {
        const dayData = getDayData(dateKey);
        updateDayData('work', { ...(dayData.work || {}), duration }, dateKey);
    };

    const deleteEntry = (section, id, dateKey = date) => {
        const dayData = getDayData(dateKey);
        const sectionData = Array.isArray(dayData[section]) ? dayData[section] : [];
        updateDayData(section, sectionData.filter(item => item.id !== id), dateKey);
    };

    const updateEntry = (section, id, newData, dateKey = date) => {
        const dayData = getDayData(dateKey);
        const sectionData = Array.isArray(dayData[section]) ? dayData[section] : [];
        updateDayData(section, sectionData.map(item => item.id === id ? { ...item, ...newData } : item), dateKey);
    };

    // Category Management
    const addCategory = (category) => {
        setCategories(prev => [...prev, { ...category, id: category.id || Date.now().toString() }]);
    };

    const updateCategory = (id, updates) => {
        setCategories(prev => prev.map(cat => cat.id === id ? { ...cat, ...updates } : cat));
    };

    const deleteCategory = (id) => {
        setCategories(prev => prev.filter(cat => cat.id !== id));
    };

    const reorderCategories = (newCategories) => {
        setCategories(newCategories);
    };

    return {
        date,
        setDate,
        dayData: getDayData(date),
        allData: data,
        categories,
        addEntry,
        updateWork,
        deleteEntry,
        updateEntry,
        addCategory,
        updateCategory,
        deleteCategory,
        reorderCategories
    };
}
