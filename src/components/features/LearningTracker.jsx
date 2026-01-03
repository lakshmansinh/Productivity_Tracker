import { useState } from 'react';
import { BookOpen, Plus } from 'lucide-react';

export function LearningTracker({ data, onAdd, onDelete }) {
    const [topic, setTopic] = useState('');
    const [hours, setHours] = useState('');
    const [minutes, setMinutes] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const totalDuration = (parseInt(hours) || 0) * 60 + (parseInt(minutes) || 0);
        if (!topic || totalDuration === 0) return;
        onAdd({ topic, duration: totalDuration });
        setTopic('');
        setHours('');
        setMinutes('');
    };

    return (
        <div className="glass-panel" style={{ padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', flexShrink: 0 }}>
                <BookOpen size={24} className="text-accent" />
                New Learning
            </h2>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr auto', gap: '1rem', marginBottom: '2rem', flexShrink: 0 }}>
                <input
                    type="text"
                    placeholder="What are you learning?"
                    value={topic}
                    onChange={e => setTopic(e.target.value)}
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
                        background: 'var(--primary)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        borderRadius: '0.5rem',
                        fontWeight: 600
                    }}
                >
                    Add
                </button>
            </form>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1rem', overflowY: 'auto', alignContent: 'start', paddingRight: '0.5rem' }}>
                {(data || []).map((item, idx) => (
                    <div key={item.id || idx} style={{
                        background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
                        padding: '1.5rem',
                        borderRadius: '1rem',
                        border: '1px solid rgba(255,255,255,0.05)',
                        position: 'relative'
                    }}>
                        <button
                            onClick={() => onDelete(item.id)}
                            style={{
                                position: 'absolute',
                                top: '0.5rem',
                                right: '0.5rem',
                                color: 'var(--text-secondary)',
                                opacity: 0.5,
                                padding: '0.25rem'
                            }}
                            onMouseEnter={e => { e.currentTarget.style.color = 'var(--danger)'; e.currentTarget.style.opacity = 1; }}
                            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.opacity = 0.5; }}
                        >
                            <Plus size={16} style={{ transform: 'rotate(45deg)' }} />
                        </button>
                        <div style={{ fontWeight: 600, marginBottom: '0.5rem', paddingRight: '1rem' }}>{item.topic}</div>
                        <div style={{ color: 'var(--text-accent)', fontSize: '0.9rem' }}>{item.duration} mins</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
