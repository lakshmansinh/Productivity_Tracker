import { LayoutDashboard, Settings } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

export function MobileNav({ activeTab, onTabChange, categories, onAddCategory }) {
    return (
        <div className="mobile-nav glass-panel" style={{ padding: '0 0.5rem' }}>
            <button
                className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => onTabChange('dashboard')}
                style={{ minWidth: '60px' }}
            >
                <LayoutDashboard size={22} />
                <span style={{ fontSize: '0.7rem' }}>Home</span>
            </button>

            <div className="nav-separator"></div>

            <div className="nav-scroll-area">
                {(categories || []).map(cat => {
                    const Icon = (LucideIcons && LucideIcons[cat.icon]) ? LucideIcons[cat.icon] : LucideIcons.Circle;
                    return (
                        <button
                            key={cat.id}
                            className={`nav-item ${activeTab === cat.id ? 'active' : ''}`}
                            onClick={() => onTabChange(cat.id)}
                            style={{ color: activeTab === cat.id ? cat.color : undefined }}
                        >
                            <Icon size={20} />
                            <span>{cat.label}</span>
                        </button>
                    );
                })}
            </div>

            <div className="nav-separator"></div>

            <button
                className="nav-item action-btn"
                onClick={() => {
                    // This is a quick hack to scroll the category manager into view or toggle a modal
                    // For now, simpler to just trigger the 'add' flow if we had a separate modal, 
                    // but the CategoryManager is in the Sidebar. 
                    // Let's scroll to top or maybe open a simple modal in future.
                    // For this iteration, we might need to expose the category manager differently on mobile.
                    // Let's just make it a "Manage" tab for now if we want simplicty, OR
                    // just allow clicking a "Settings" tab.
                    // Actually, let's just use the Sidebar for management on mobile via a drawer?
                    // No, user wants STUNNING MOBILE APP.
                    // Let's add a "Menu" button that opens a drawer.
                    // For now, let's stick to a horizontal scroll of categories.
                }}
            >
                {/* Placeholder for potential future "More" menu */}
            </button>
        </div>
    );
}
