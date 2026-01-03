import { useState } from 'react';
import { Plus, X } from 'lucide-react';

export function FitnessTracker({ data, onAdd, onDelete }) {
    const [activity, setActivity] = useState('');
    const [hours, setHours] = useState('');
    const [minutes, setMinutes] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const totalDuration = (parseInt(hours) || 0) * 60 + (parseInt(minutes) || 0);
        if (!activity || totalDuration === 0) return;
        onAdd({ activity, duration: totalDuration, type: 'workout' });
        setActivity('');
        setHours('');
        setMinutes('');
    };

    const totalMinutes = (data || []).reduce((acc, curr) => acc + curr.duration, 0);

    return (
        <div className="glass-panel" style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ marginBottom: '1.5rem', flexShrink: 0 }}>Fitness & Health</h2>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', flex: 1, minHeight: 0 }}>
                {/* Form */}
                <div style={{ overflowY: 'auto' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        <input
                            type="text"
                            placeholder="Activity (e.g., Running, Yoga)"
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
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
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
                                    color: 'white',
                                    width: '100%'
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
                                    color: 'white',
                                    width: '100%'
                                }}
                            />
                        </div>
                        <button
                            type="submit"
                            style={{
                                background: 'var(--secondary)',
                                color: 'white',
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                fontWeight: 600,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <Plus size={18} /> Log Activity
                        </button>
                    </form>
                </div>

                {/* Stats & List */}
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 0 }}>
                    <div style={{
                        marginBottom: '1rem',
                        fontSize: '1.1rem',
                        fontWeight: 600,
                        color: 'var(--text-accent)',
                        flexShrink: 0
                    }}>
                        Total Today: {Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m
                    </div>

                    <div style={{ flex: 1, overflowY: 'auto', paddingRight: '0.5rem' }}>
                        {(data || []).map((item, idx) => (
                            <div key={item.id || idx} style={{
                                background: 'rgba(255,255,255,0.03)',
                                padding: '0.75rem',
                                borderRadius: '0.5rem',
                                marginBottom: '0.5rem',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center'
                            }}>
                                <span>{item.activity}</span>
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
                                        <X size={16} />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {(data || []).length === 0 && (
                            <div style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>
                                No activities logged today.
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
