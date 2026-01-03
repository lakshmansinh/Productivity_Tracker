import * as LucideIcons from 'lucide-react';

const StatCard = ({ icon: Icon, title, value, subtext, color }) => (
    <div className="glass-panel stat-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: color, marginBottom: '0.25rem' }}>
            <Icon size={20} className="stat-icon" />
            <span style={{ fontWeight: 600, fontSize: '0.9rem' }} className="stat-title">{title}</span>
        </div>
        <div className="stat-value">{value}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{subtext}</div>
    </div>
);

import { AnalyticsSection } from './AnalyticsSection';

export function Dashboard({ data, allData, categories }) {
    // Helper to calculate minutes for a section
    const getMinutes = (sectionData, type) => {
        if (!sectionData) return 0;
        if (type === 'work') return sectionData.duration || 0;
        if (Array.isArray(sectionData)) return sectionData.reduce((acc, curr) => acc + curr.duration, 0);
        return 0;
    };

    const totalProductiveMinutes = (categories || []).reduce((acc, cat) => {
        return acc + getMinutes(data[cat.id], cat.type);
    }, 0);

    const formatTime = (m) => `${Math.floor(m / 60)}h ${m % 60}m`;

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
            {/* Top Section: KPIs (Stats + Balance) */}
            <div className="stats-grid-responsive" style={{ paddingBottom: '0.5rem' }}>
                {/* Total Hours Card */}
                <StatCard
                    icon={LucideIcons.Clock}
                    title="Total Tracked"
                    value={formatTime(totalProductiveMinutes)}
                    subtext="All categories combined"
                    color="var(--text-accent)"
                />

                {(categories || []).map(cat => {
                    const Icon = (LucideIcons && LucideIcons[cat.icon]) ? LucideIcons[cat.icon] : LucideIcons.Activity;
                    const mins = getMinutes(data[cat.id], cat.type);
                    const count = Array.isArray(data[cat.id]) ? data[cat.id].length : 0;

                    let subtext = '';
                    if (cat.type === 'work') subtext = mins >= 480 ? 'Goal Met' : 'Target: 8h';
                    else subtext = `${count} entries`;

                    return (
                        <StatCard
                            key={cat.id}
                            icon={Icon}
                            title={cat.label}
                            value={formatTime(mins)}
                            subtext={subtext}
                            color={cat.color}
                        />
                    );
                })}

                {/* Balance Score as a Stat Card */}
                <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', justifyContent: 'center', position: 'relative', overflow: 'hidden', minHeight: '140px' }}>
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(to right, var(--primary), var(--secondary))' }}></div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Balance Score</div>
                    <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text-accent)' }}>
                        {(() => {
                            // Simplified dynamic score: based on total productive hours
                            // Ideal: 8h work + 2h other stuff = 10h total
                            const totalHours = totalProductiveMinutes / 60;
                            let score = Math.min((totalHours / 10) * 100, 100);
                            return Math.round(score);
                        })()}
                        <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginLeft: '4px' }}>/100</span>
                    </div>
                </div>
            </div>

            {/* Bottom Section: Analytics */}
            <div style={{ flex: 1, minHeight: 0 }}>
                {allData && <AnalyticsSection allData={allData} />}
            </div>
        </div>
    );
}
