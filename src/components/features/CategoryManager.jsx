import { useState } from 'react';
import { Plus, X, Briefcase, Dumbbell, BookOpen, Heart, Star, Music, Coffee, Code, Gamepad2, Zap, Settings, Trash2, Edit2, Check, ArrowUp, ArrowDown } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import { Modal } from '../Modal';

const AVAILABLE_ICONS = [
    { name: 'Star', icon: Star },
    { name: 'Music', icon: Music },
    { name: 'Coffee', icon: Coffee },
    { name: 'Code', icon: Code },
    { name: 'Gamepad2', icon: Gamepad2 },
    { name: 'Zap', icon: Zap },
    { name: 'Briefcase', icon: Briefcase },
    { name: 'Dumbbell', icon: Dumbbell },
    { name: 'BookOpen', icon: BookOpen },
    { name: 'Heart', icon: Heart },
];

const AVAILABLE_COLORS = [
    '#3b82f6', // Blue
    '#10b981', // Green
    '#f59e0b', // Amber
    '#ec4899', // Pink
    '#8b5cf6', // Violet
    '#ef4444', // Red
    '#06b6d4', // Cyan
    '#f97316', // Orange
];

export function CategoryManager({ categories, onAdd, onDelete, onUpdate, onReorder }) {
    const [mode, setMode] = useState('view'); // view, add, edit, manage
    const [editingId, setEditingId] = useState(null);
    const [label, setLabel] = useState('');
    const [selectedIcon, setSelectedIcon] = useState('Star');
    const [selectedColor, setSelectedColor] = useState('#3b82f6');

    const resetForm = () => {
        setLabel('');
        setSelectedIcon('Star');
        setSelectedColor('#3b82f6');
        setEditingId(null);
        setMode('view');
    };

    const startEdit = (category) => {
        setLabel(category.label);
        setSelectedIcon(category.icon);
        setSelectedColor(category.color);
        setEditingId(category.id);
        setMode('edit');
    };

    const moveUp = (index) => {
        if (index === 0) return;
        const newCategories = [...categories];
        [newCategories[index - 1], newCategories[index]] = [newCategories[index], newCategories[index - 1]];
        onReorder(newCategories);
    };

    const moveDown = (index) => {
        if (index === categories.length - 1) return;
        const newCategories = [...categories];
        [newCategories[index + 1], newCategories[index]] = [newCategories[index], newCategories[index + 1]];
        onReorder(newCategories);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!label) return;

        if (mode === 'add') {
            const id = label.toLowerCase().replace(/\s+/g, '_');
            if (categories.some(c => c.id === id)) {
                alert('Category already exists!');
                return;
            }
            onAdd({
                id,
                label,
                type: 'activity',
                icon: selectedIcon,
                color: selectedColor
            });
        } else if (mode === 'edit' && editingId) {
            onUpdate(editingId, {
                label,
                icon: selectedIcon,
                color: selectedColor
            });
        }

        resetForm();
    };

    const IconSelector = () => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(40px, 1fr))', gap: '0.75rem' }}>
            {AVAILABLE_ICONS.map(({ name, icon: Icon }) => (
                <button
                    key={name}
                    type="button"
                    onClick={() => setSelectedIcon(name)}
                    style={{
                        padding: '0.75rem',
                        borderRadius: '0.5rem',
                        background: selectedIcon === name ? `${selectedColor}20` : 'rgba(255,255,255,0.03)',
                        border: selectedIcon === name ? `2px solid ${selectedColor}` : '1px solid transparent',
                        display: 'flex',
                        justifyContent: 'center',
                        color: selectedIcon === name ? selectedColor : 'var(--text-secondary)',
                        transition: 'all 0.2s',
                        cursor: 'pointer'
                    }}
                >
                    <Icon size={20} />
                </button>
            ))}
        </div>
    );

    const ColorSelector = () => (
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {AVAILABLE_COLORS.map(color => (
                <button
                    key={color}
                    type="button"
                    onClick={() => setSelectedColor(color)}
                    style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        background: color,
                        border: selectedColor === color ? '3px solid white' : '2px solid transparent',
                        boxShadow: selectedColor === color ? `0 0 0 2px ${color}` : 'none',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}
                >
                    {selectedColor === color && <Check size={14} color="white" strokeWidth={3} />}
                </button>
            ))}
        </div>
    );

    // Render Buttons in Sidebar (View Mode)
    if (mode === 'view') {
        return (
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem' }}>
                <button
                    onClick={() => setMode('add')}
                    className="glass-panel"
                    style={{
                        flex: 1,
                        padding: '0.75rem',
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px dashed rgba(255,255,255,0.2)',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.5rem',
                        transition: 'all 0.2s',
                    }}
                >
                    <Plus size={16} /> New Category
                </button>
                <button
                    onClick={() => setMode('manage')}
                    className="glass-panel"
                    style={{
                        padding: '0.75rem',
                        background: 'rgba(255,255,255,0.03)',
                        color: 'var(--text-secondary)',
                    }}
                    title="Manage Categories"
                >
                    <Settings size={16} />
                </button>
            </div>
        );
    }

    // Modal Content
    return (
        <Modal
            title={mode === 'manage' ? 'Manage Categories' : (mode === 'edit' ? 'Edit Category' : 'Create Category')}
            onClose={resetForm}
        >
            {mode === 'manage' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <button
                        onClick={() => setMode('add')}
                        style={{
                            width: '100%',
                            padding: '1rem',
                            borderRadius: '0.5rem',
                            border: '1px dashed rgba(255,255,255,0.2)',
                            background: 'rgba(255,255,255,0.02)',
                            color: 'var(--text-accent)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.5rem',
                            marginBottom: '1rem'
                        }}
                    >
                        <Plus size={18} /> Add New Category
                    </button>

                    {categories.map(cat => (
                        <div key={cat.id} className="glass-panel" style={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '1rem',
                            background: 'rgba(255,255,255,0.03)',
                            marginBottom: '0.25rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{
                                    width: '32px', height: '32px', borderRadius: '8px',
                                    background: `${cat.color}20`, color: cat.color,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                                }}>
                                    {(() => {
                                        const Icon = (LucideIcons && LucideIcons[cat.icon]) ? LucideIcons[cat.icon] : LucideIcons.Circle;
                                        return <Icon size={18} />;
                                    })()}
                                </div>
                                <span style={{ fontWeight: 500 }}>{cat.label}</span>
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', marginRight: '0.5rem' }}>
                                    <button
                                        onClick={() => moveUp(categories.indexOf(cat))}
                                        disabled={categories.indexOf(cat) === 0}
                                        style={{
                                            padding: '2px',
                                            color: categories.indexOf(cat) === 0 ? 'var(--text-secondary)' : 'var(--text-primary)',
                                            opacity: categories.indexOf(cat) === 0 ? 0.3 : 1,
                                            cursor: categories.indexOf(cat) === 0 ? 'default' : 'pointer',
                                            background: 'transparent',
                                            border: 'none',
                                            display: 'flex'
                                        }}
                                        title="Move Up"
                                    >
                                        <ArrowUp size={14} />
                                    </button>
                                    <button
                                        onClick={() => moveDown(categories.indexOf(cat))}
                                        disabled={categories.indexOf(cat) === categories.length - 1}
                                        style={{
                                            padding: '2px',
                                            color: categories.indexOf(cat) === categories.length - 1 ? 'var(--text-secondary)' : 'var(--text-primary)',
                                            opacity: categories.indexOf(cat) === categories.length - 1 ? 0.3 : 1,
                                            cursor: categories.indexOf(cat) === categories.length - 1 ? 'default' : 'pointer',
                                            background: 'transparent',
                                            border: 'none',
                                            display: 'flex'
                                        }}
                                        title="Move Down"
                                    >
                                        <ArrowDown size={14} />
                                    </button>
                                </div>
                                <button
                                    onClick={() => startEdit(cat)}
                                    style={{ padding: '0.5rem', color: 'var(--text-secondary)', background: 'rgba(255,255,255,0.05)', borderRadius: '0.35rem' }}
                                    title="Edit"
                                >
                                    <Edit2 size={16} />
                                </button>
                                <button
                                    onClick={() => {
                                        if (confirm(`Delete category "${cat.label}"? This cannot be undone.`)) onDelete(cat.id);
                                    }}
                                    style={{ padding: '0.5rem', color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '0.35rem' }}
                                    title="Delete"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Name</label>
                        <input
                            type="text"
                            placeholder="e.g. Meditation, Side Project"
                            value={label}
                            onChange={e => setLabel(e.target.value)}
                            autoFocus
                            style={{
                                width: '100%',
                                padding: '1rem',
                                borderRadius: '0.5rem',
                                background: 'rgba(0,0,0,0.2)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                color: 'white',
                                fontSize: '1rem',
                                outline: 'none'
                            }}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Color</label>
                        <ColorSelector />
                    </div>

                    <div>
                        <label style={{ display: 'block', fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>Icon</label>
                        <IconSelector />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                        {mode === 'edit' && (
                            <button
                                type="button"
                                onClick={() => setMode('manage')}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    background: 'transparent',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    color: 'var(--text-secondary)',
                                    borderRadius: '0.5rem',
                                    fontWeight: 600
                                }}
                            >
                                Cancel
                            </button>
                        )}
                        <button
                            type="submit"
                            style={{
                                flex: 1,
                                padding: '0.75rem',
                                background: 'var(--primary)',
                                color: 'white',
                                borderRadius: '0.5rem',
                                fontWeight: 600,
                                boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                            }}
                        >
                            {mode === 'edit' ? 'Save Changes' : 'Create Category'}
                        </button>
                    </div>
                </form>
            )}
        </Modal>
    );
}
