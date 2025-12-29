import React, { useEffect, useState } from 'react';
import { Activity, Database, Cpu, Zap } from 'lucide-react';
import { fetchStats } from '../services/api';

const MetricCard = ({ label, value, icon: Icon, color }) => (
    <div style={{
        background: 'var(--bg-card)',
        border: '1px solid var(--border)',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
        position: 'relative',
        overflow: 'hidden'
    }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem', letterSpacing: '1px' }}>{label}</span>
            <Icon size={20} color={color} />
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--text-highlight)', textShadow: `0 0 10px ${color}` }}>
            {value}
        </div>
        {/* Decorative corner */}
        <div style={{
            position: 'absolute', bottom: 0, right: 0,
            width: '10px', height: '10px',
            borderBottom: `2px solid ${color}`,
            borderRight: `2px solid ${color}`
        }} />
    </div>
);

const Analytics = () => {
    const [stats, setStats] = useState({
        totalQueries: 0,
        avgLatency: '0ms',
        successfulQueries: 0
    });

    useEffect(() => {
        fetchStats().then(setStats).catch(console.error);
    }, []);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
                <h1>TELEMETRY DATA</h1>
                <p style={{ color: 'var(--text-muted)' }}>SYSTEM PERFORMANCE METRICS</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                <MetricCard label="TOTAL QUERIES" value={stats.totalQueries} icon={Database} color="var(--neon-cyan)" />
                <MetricCard label="SUCCESSFUL" value={stats.successfulQueries} icon={Cpu} color="var(--neon-pink)" />
                <MetricCard label="AVG LATENCY" value={stats.avgLatency} icon={Zap} color="var(--neon-yellow)" />
                <MetricCard label="SYSTEM STATUS" value="ONLINE" icon={Activity} color="var(--neon-green)" />
            </div>

            <div style={{
                background: 'var(--bg-card)',
                border: 'var(--border-retro)',
                padding: '1.5rem'
            }}>
                <h3 style={{ borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
                    LIVE FEED
                </h3>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', opacity: 0.8, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {[
                        '[22:15:02] QUERY_RECEIVED: "pricing model"',
                        '[22:15:03] RAG_RETRIEVAL: Found 3 chunks',
                        '[22:15:05] AI_GENERATION: Response sent (45 tokens)',
                        '[22:16:10] WIDGET_INIT: Client ID #4922 connected'
                    ].map((log, i) => (
                        <div key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.25rem' }}>
                            <span style={{ color: 'var(--neon-cyan)' }}>&gt;</span> {log}
                        </div>
                    ))}
                    <div style={{ color: 'var(--primary)', animation: 'pulse 1s infinite' }}>_</div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
