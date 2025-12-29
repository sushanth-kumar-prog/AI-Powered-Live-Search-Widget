import React from 'react';
import { Terminal, User, Activity } from 'lucide-react';

const Header = () => {
    return (
        <header style={{
            height: '64px',
            borderBottom: 'var(--border-retro)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 2rem',
            background: 'var(--bg-card)',
            boxShadow: '0 4px 10px rgba(0,0,0,0.5)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <Terminal size={24} color="var(--primary)" />
                <h2 style={{ margin: 0, fontSize: '1.2rem' }}>AI_SEARCH_WIDGET_V1.0</h2>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--neon-green)' }}>
                    <Activity size={16} />
                    <span style={{ fontSize: '0.8rem', letterSpacing: '1px' }}>SYSTEM: ONLINE</span>
                </div>
                <div style={{
                    width: '32px',
                    height: '32px',
                    border: '1px solid var(--primary)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '2px',
                    cursor: 'pointer'
                }}>
                    <User size={20} color="var(--primary)" />
                </div>
            </div>
        </header>
    );
};

export default Header;
