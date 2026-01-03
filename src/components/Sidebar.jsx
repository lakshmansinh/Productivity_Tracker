import { CategoryManager } from './features/CategoryManager';
import * as LucideIcons from 'lucide-react';

const NavItem = ({ icon: Icon, label, active, onClick, color }) => (
    <button
        onClick={onClick}
        style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            width: '100%',
            padding: '0.75rem 1rem',
            borderRadius: '0.5rem',
            backgroundColor: active ? (color ? `${color}30` : 'rgba(59, 130, 246, 0.2)') : 'transparent',
            color: active ? (color || 'var(--text-accent)') : 'var(--text-secondary)',
            transition: 'all 0.2s ease',
            marginBottom: '0.5rem',
            textAlign: 'left'
        }}
        onMouseEnter={(e) => {
            if (!active) {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                e.currentTarget.style.color = 'var(--text-primary)';
            }
        }}
        onMouseLeave={(e) => {
            if (!active) {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'var(--text-secondary)';
            }
        }}
    >
        <Icon size={20} />
        <span className="sidebar-label">{label}</span>
    </button>
);

export function Sidebar({ activeTab, onTabChange, categories, onAddCategory, onDeleteCategory, onUpdateCategory, onReorderCategory }) {
    return (
        <aside className="glass-panel sidebar">
            <div className="sidebar-header" style={{ marginBottom: '2rem', paddingLeft: '0.5rem' }}>
                <h2 style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    background: 'linear-gradient(to right, #38bdf8, #3b82f6)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    LifeBalance
                </h2>
            </div>

            <nav style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem' }}>
                <NavItem
                    icon={LucideIcons.LayoutDashboard}
                    label="Dashboard"
                    active={activeTab === 'dashboard'}
                    onClick={() => onTabChange('dashboard')}
                />

                <div style={{ margin: '1rem 0 0.5rem 0', fontSize: '0.8rem', color: 'var(--text-secondary)', paddingLeft: '0.5rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Trackers
                </div>

                {(categories || []).map(cat => {
                    const Icon = (LucideIcons && LucideIcons[cat.icon]) ? LucideIcons[cat.icon] : LucideIcons.Circle;
                    return (
                        <NavItem
                            key={cat.id}
                            icon={Icon}
                            label={cat.label}
                            active={activeTab === cat.id}
                            onClick={() => onTabChange(cat.id)}
                            color={cat.color}
                        />
                    );
                })}

                <CategoryManager
                    categories={categories}
                    onAdd={onAddCategory}
                    onDelete={onDeleteCategory}
                    onUpdate={onUpdateCategory}
                    onReorder={onReorderCategory}
                />
            </nav>

            <div className="sidebar-footer" style={{
                marginTop: 'auto',
                paddingTop: '1rem',
                borderTop: '1px solid rgba(255,255,255,0.05)',
                color: 'var(--text-secondary)',
                fontSize: '0.8rem'
            }}>
                By Antigravity
            </div>
        </aside>
    );
}
