import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

export function AnalyticsSection({ allData }) {
    // Helper to get last 7 days
    const getLast7Days = () => {
        const days = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            const dateKey = d.toISOString().split('T')[0];
            const dayName = d.toLocaleDateString('en-US', { weekday: 'short' });

            const dayData = allData[dateKey] || {
                work: { duration: 0 },
                fitness: [],
                learning: [],
                family: []
            };

            days.push({
                name: dayName,
                Work: Math.round((dayData.work?.duration || 0) / 60 * 10) / 10, // hours
                Fitness: Math.round((dayData.fitness || []).reduce((a, c) => a + c.duration, 0) / 60 * 10) / 10,
                Learning: Math.round((dayData.learning || []).reduce((a, c) => a + c.duration, 0) / 60 * 10) / 10,
                Family: Math.round((dayData.family || []).reduce((a, c) => a + c.duration, 0) / 60 * 10) / 10,
            });
        }
        return days;
    };

    const data = getLast7Days();

    // Pie Chart Data: Total distribution across last 7 days
    const totalWork = data.reduce((acc, curr) => acc + curr.Work, 0);
    const totalFitness = data.reduce((acc, curr) => acc + curr.Fitness, 0);
    const totalLearning = data.reduce((acc, curr) => acc + curr.Learning, 0);
    const totalFamily = data.reduce((acc, curr) => acc + curr.Family, 0);

    const pieData = [
        { name: 'Work', value: totalWork, color: '#3b82f6' },
        { name: 'Fitness', value: totalFitness, color: '#10b981' },
        { name: 'Learning', value: totalLearning, color: '#f59e0b' },
        { name: 'Family', value: totalFamily, color: '#ec4899' },
    ].filter(d => d.value > 0);

    // Line Chart Data: Total productive hours per day
    const lineData = data.map(d => ({
        name: d.name,
        TotalHours: Math.round((d.Work + d.Fitness + d.Learning + d.Family) * 10) / 10
    }));

    const ChartCard = ({ title, children, flex = 1 }) => (
        <div className="glass-panel" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', flex: flex, minHeight: 0 }}>
            <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)', fontSize: '0.9rem' }}>{title}</h3>
            <div style={{ flex: 1, minHeight: 0 }}>
                <ResponsiveContainer width="100%" height="100%">
                    {children}
                </ResponsiveContainer>
            </div>
        </div>
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', height: '100%' }}>
            {/* Row 1: Weekly Breakdown (Bar Chart) - Takes 40% height */}
            <div className="glass-panel" style={{ padding: '1rem', flex: '0 0 40%' }}>
                <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)', fontSize: '0.9rem' }}>Weekly Activity (Hours)</h3>
                <div style={{ width: '100%', height: 'calc(100% - 1.5rem)' }}>
                    <ResponsiveContainer>
                        <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                            <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                            <YAxis stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'var(--bg-card)',
                                    border: 'var(--glass-border)',
                                    borderRadius: '0.5rem',
                                    color: 'var(--text-primary)'
                                }}
                                cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                            />
                            <Legend wrapperStyle={{ fontSize: '12px' }} />
                            <Bar dataKey="Work" fill="#3b82f6" radius={[4, 4, 0, 0]} stackId="a" />
                            <Bar dataKey="Fitness" fill="#10b981" radius={[4, 4, 0, 0]} stackId="a" />
                            <Bar dataKey="Learning" fill="#f59e0b" radius={[4, 4, 0, 0]} stackId="a" />
                            <Bar dataKey="Family" fill="#ec4899" radius={[4, 4, 0, 0]} stackId="a" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Row 2: Pie & Line Charts - Takes remaining height */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', flex: 1, minHeight: 0 }}>
                {/* Pie Chart */}
                <ChartCard title="Activity Distribution">
                    <PieChart>
                        <Pie
                            data={pieData}
                            innerRadius={40}
                            outerRadius={60}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{ backgroundColor: 'var(--bg-card)', border: 'var(--glass-border)', borderRadius: '0.5rem', color: 'var(--text-primary)' }}
                        />
                        <Legend layout="vertical" verticalAlign="middle" align="right" wrapperStyle={{ fontSize: '12px' }} />
                    </PieChart>
                </ChartCard>

                {/* Line Chart */}
                <ChartCard title="Consistency Trend (Total Hours)">
                    <LineChart data={lineData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
                        <XAxis dataKey="name" stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                        <YAxis stroke="var(--text-secondary)" tick={{ fill: 'var(--text-secondary)', fontSize: 12 }} />
                        <Tooltip
                            contentStyle={{ backgroundColor: 'var(--bg-card)', border: 'var(--glass-border)', borderRadius: '0.5rem', color: 'var(--text-primary)' }}
                        />
                        <Line type="monotone" dataKey="TotalHours" stroke="var(--text-accent)" strokeWidth={3} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                    </LineChart>
                </ChartCard>
            </div>
        </div>
    );
}
