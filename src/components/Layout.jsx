import { ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

export function Layout({ children, onTabChange, activeTab, date, setDate, categories }) {
    const changeDate = (days) => {
        const d = new Date(date);
        d.setDate(d.getDate() + days);
        setDate(d.toISOString().split('T')[0]);
    };

    const formatDate = (dateStr) => {
        const d = new Date(dateStr);
        return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    const getTitle = () => {
        if (activeTab === 'dashboard') return 'Daily Overview';
        const category = categories?.find(c => c.id === activeTab);
        return category ? category.label : 'Habit Tracker';
    };

    return (
        <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', width: '100%' }}>
            {/* Sidebar Placeholder to offset fixed sidebar */}
            <div className="sidebar-placeholder"></div>

            <main style={{ flex: 1, padding: '1.5rem 1.5rem 1.5rem 0', height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                {/* Global Header */}
                <header className="app-header" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '1.5rem',
                    flexShrink: 0,
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <h1 style={{
                        fontSize: 'clamp(1.5rem, 4vw, 2rem)', // Responsive font size
                        fontWeight: 800,
                        background: 'linear-gradient(to right, #fff, #94a3b8)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        margin: 0
                    }}>
                        {getTitle()}
                    </h1>

                    {/* Date Controls */}
                    <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '0.5rem', gap: '0.5rem' }}>
                        <button onClick={() => changeDate(-1)} style={{ padding: '0.5rem', color: 'var(--text-secondary)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center' }}>
                            <ChevronLeft size={20} />
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0 1rem', borderLeft: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)' }}>
                            <Calendar size={18} color="var(--primary)" />
                            <span style={{ fontWeight: 600, minWidth: '100px', textAlign: 'center' }}>{formatDate(date)}</span>
                        </div>

                        <button onClick={() => changeDate(1)} style={{ padding: '0.5rem', color: 'var(--text-secondary)', borderRadius: '0.5rem', display: 'flex', alignItems: 'center' }}>
                            <ChevronRight size={20} />
                        </button>

                        <button
                            onClick={() => setDate(new Date().toISOString().split('T')[0])}
                            style={{
                                marginLeft: '0.5rem',
                                padding: '0.25rem 0.75rem',
                                background: 'var(--primary)',
                                color: 'white',
                                borderRadius: '0.25rem',
                                fontSize: '0.8rem',
                                fontWeight: 600
                            }}
                        >
                            Today
                        </button>
                    </div>
                </header>

                <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
                    {children}
                </div>
            </main>
        </div>
    );
}
