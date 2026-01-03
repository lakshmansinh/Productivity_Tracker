import { useState } from 'react';
import { Heart, Plus } from 'lucide-react';

export function FamilyTracker({ data, onAdd, onDelete }) {
    const [activity, setActivity] = useState('');
    const [hours, setHours] = useState('');
    const [minutes, setMinutes] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const totalDuration = (parseInt(hours) || 0) * 60 + (parseInt(minutes) || 0);
        if (!activity || totalDuration === 0) return;
        onAdd({ activity, duration: totalDuration });
        setActivity('');
        setHours('');
        setMinutes('');
    };

    return (
        <div className="glass-panel" style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary)', flexShrink: 0 }}>
                <Heart size={24} fill="var(--secondary)" />
                Family & Personal Time
            </h2>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: '1rem', marginBottom: '2rem', flexShrink: 0 }}>
                <input
                    type="text"
                    placeholder="Activity (e.g., Dinner, Movie, Playing)"
                    value={activity}
                    onChange={e => setActivity(e.target.value)}
                    style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        padding: '0.75rem',
                        borderRadius: '0.5rem',
                        color: 'white'
                    }}
                />
                <input
                    type="number"
                    placeholder="Hrs"
                    value={hours}
                    onChange={e => setHours(e.target.value)}
                    min="0"
                    style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        padding: '0.75rem',
                        borderRadius: '0.5rem',
                        color: 'white'
                    }}
                />
                <input
                    type="number"
                    placeholder="Mins"
                    value={minutes}
                    onChange={e => setMinutes(e.target.value)}
                    min="0"
                    max="59"
                    style={{
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        padding: '0.75rem',
                        borderRadius: '0.5rem',
                        color: 'white'
                    }}
                />
                <button
                    type="submit"
                    style={{
                        background: 'var(--secondary)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '0.5rem',
                        fontWeight: 600
                    }}
                >
                    Add
                </button>
            </form>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', overflowY: 'auto', paddingRight: '0.5rem' }}>
                {(data || []).map((item, idx) => (
                    <div key={item.id || idx} style={{
                        background: 'rgba(255,255,255,0.03)',
                        padding: '1rem 1.5rem',
                        borderRadius: '0.75rem',
                        borderLeft: '4px solid var(--secondary)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                    }}>
                        <span style={{ fontWeight: 500 }}>{item.activity}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span style={{ color: 'var(--text-secondary)' }}>{item.duration}m</span>
                            <button
                                onClick={() => onDelete(item.id)}
                                style={{
                                    color: 'var(--danger)',
                                    padding: '0.25rem',
                                    borderRadius: '0.25rem',
                                    opacity: 0.7,
                                    transition: 'opacity 0.2s'
                                }}
                                onMouseEnter={e => e.currentTarget.style.opacity = 1}
                                onMouseLeave={e => e.currentTarget.style.opacity = 0.7}
                            >
                                <Plus size={16} style={{ transform: 'rotate(45deg)' }} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
