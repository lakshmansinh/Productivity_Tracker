import { useState } from 'react';
import { Play, Pause, Plus } from 'lucide-react';

export function WorkTracker({ data, onUpdate }) {
    const [isTimerRunning, setIsTimerRunning] = useState(false);

    // Progress calculation (target 8 hours = 480 minutes)
    const targetMinutes = 480;
    const currentMinutes = data.duration || 0;
    const progress = Math.min((currentMinutes / targetMinutes) * 100, 100);

    const formatTime = (mins) => {
        const h = Math.floor(mins / 60);
        const m = mins % 60;
        return `${h}h ${m}m`;
    };

    const addTime = (mins) => {
        onUpdate((data.duration || 0) + mins);
    };

    return (
        <div className="glass-panel" style={{ padding: '2rem' }}>
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                Office Work Target
                <span style={{ fontSize: '0.8rem', opacity: 0.6, fontWeight: 'normal' }}>
                    (8 Hours / Day)
                </span>
            </h2>

            {/* Progress Circle or Bar */}
            <div style={{ marginBottom: '2rem' }}>
                <div style={{
                    height: '24px',
                    background: 'rgba(255,255,255,0.1)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    position: 'relative'
                }}>
                    <div style={{
                        width: `${progress}%`,
                        height: '100%',
                        background: 'linear-gradient(90deg, var(--primary), var(--text-accent))',
                        transition: 'width 0.5s ease',
                        borderRadius: '12px'
                    }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem', fontSize: '0.9rem' }}>
                    <span>Current: {formatTime(currentMinutes)}</span>
                    <span>Target: 8h 0m</span>
                </div>
            </div>

            {/* Quick Add Buttons */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', marginBottom: '2rem' }}>
                {[15, 30, 60, 120].map(mins => (
                    <button
                        key={mins}
                        onClick={() => addTime(mins)}
                        style={{
                            padding: '1rem',
                            background: 'rgba(59, 130, 246, 0.15)',
                            color: 'var(--primary)',
                            borderRadius: '0.5rem',
                            border: '1px solid rgba(59, 130, 246, 0.3)',
                            fontWeight: 600,
                            transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.25)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(59, 130, 246, 0.15)'}
                    >
                        +{mins}m
                    </button>
                ))}
            </div>

            {/* Status */}
            <div style={{
                padding: '1rem',
                borderRadius: '0.5rem',
                background: progress >= 100 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(255,255,255,0.05)',
                border: progress >= 100 ? '1px solid var(--success)' : '1px solid transparent',
                textAlign: 'center'
            }}>
                {progress >= 100 ? (
                    <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>daily Goal Achieved! 🎉</span>
                ) : (
                    <span style={{ color: 'var(--text-secondary)' }}>Keep going, you have {formatTime(targetMinutes - currentMinutes)} left!</span>
                )}
            </div>
            {/* Manual Override */}
            <div style={{ marginTop: '2rem', padding: '1rem', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-secondary)' }}>Manual Adjustment</h3>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                    <input
                        type="number"
                        placeholder="Hrs"
                        defaultValue={Math.floor(currentMinutes / 60)}
                        onBlur={(e) => {
                            const h = parseInt(e.target.value) || 0;
                            const m = currentMinutes % 60;
                            onUpdate(h * 60 + m);
                        }}
                        min="0"
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            color: 'white',
                            width: '80px'
                        }}
                    />
                    <span style={{ color: 'var(--text-secondary)' }}>h</span>

                    <input
                        type="number"
                        placeholder="Mins"
                        defaultValue={currentMinutes % 60}
                        onBlur={(e) => {
                            const h = Math.floor(currentMinutes / 60);
                            const m = parseInt(e.target.value) || 0;
                            onUpdate(h * 60 + m);
                        }}
                        min="0"
                        max="59"
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(255,255,255,0.1)',
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            color: 'white',
                            width: '80px'
                        }}
                    />
                    <span style={{ color: 'var(--text-secondary)' }}>m</span>

                    <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginLeft: '1rem' }}>
                        Set exact time
                    </span>
                </div>
            </div>
        </div>
    );
}
