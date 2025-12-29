import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Settings, BarChart3, Code } from 'lucide-react';

const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/configuration', label: 'Config', icon: Settings },
    { path: '/install', label: 'Install', icon: Code },
];

const Sidebar = () => {
    return (
        <aside style={{
            width: '260px',
            height: '100vh',
            borderRight: 'var(--border-retro)',
            background: 'var(--bg-sidebar)',
            display: 'flex',
            flexDirection: 'column',
            padding: '1rem',
            zIndex: 10
        }}>
            <div style={{ marginBottom: '2rem', padding: '1rem', border: '1px dashed var(--text-muted)' }}>
                <small style={{ color: 'var(--text-muted)', display: 'block' }}>USER_ID: ADMIN_01</small>
                <small style={{ color: 'var(--text-muted)' }}>ACCESS_LEVEL: ROOT</small>
            </div>

            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {navItems.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        style={({ isActive }) => ({
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '0.75rem 1rem',
                            color: isActive ? 'var(--space-black)' : 'var(--text-main)',
                            background: isActive ? 'var(--primary)' : 'transparent',
                            border: isActive ? '1px solid var(--primary)' : '1px solid transparent',
                            boxShadow: isActive ? 'var(--shadow-glow)' : 'none',
                            borderRadius: '2px',
                            fontWeight: isActive ? 'bold' : 'normal'
                        })}
                    >
                        <item.icon size={20} />
                        <span>{item.label}</span>
                    </NavLink>
                ))}
            </nav>

            <div style={{ marginTop: 'auto', padding: '1rem', borderTop: 'var(--border-retro)' }}>
                <small style={{ color: 'var(--neon-pink)' }}>:: LOGOUT ::</small>
            </div>
        </aside>
    );
};

export default Sidebar;
