import React, { useState, useEffect } from 'react';
import { Save } from 'lucide-react';
import { fetchConfig, updateConfig } from '../services/api';

const Configuration = () => {
    const [config, setConfig] = useState({
        title: '',
        welcomeMsg: '',
        theme: 'cyan'
    });
    const [status, setStatus] = useState('');

    useEffect(() => {
        fetchConfig().then(setConfig).catch(e => setStatus('Error loading config'));
    }, []);

    const handleChange = (e) => {
        setConfig({ ...config, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        setStatus('Saving...');
        try {
            await updateConfig(config);
            setStatus('Configuration Saved!');
            setTimeout(() => setStatus(''), 3000);
        } catch (e) {
            setStatus('Failed to save');
        }
    };

    const inputStyle = {
        background: 'rgba(0,0,0,0.3)',
        border: '1px solid var(--border)',
        color: 'var(--text-main)',
        padding: '0.75rem',
        fontFamily: 'inherit',
        width: '100%',
        outline: 'none',
        marginBottom: '1.5rem'
    };

    return (
        <div style={{ maxWidth: '800px' }}>
            <div style={{ marginBottom: '2rem' }}>
                <h1>WIDGET CALIBRATION</h1>
                <p style={{ color: 'var(--text-muted)' }}>CONFIGURE INTERFACE PARAMETERS</p>
            </div>

            <div style={{ background: 'var(--bg-card)', padding: '2rem', border: 'var(--border-retro)' }}>
                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--neon-cyan)' }}>WIDGET TITLE</label>
                    <input
                        type="text"
                        name="title"
                        value={config.title}
                        onChange={handleChange}
                        style={inputStyle}
                    />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--neon-cyan)' }}>WELCOME MESSAGE</label>
                    <textarea
                        name="welcomeMsg"
                        value={config.welcomeMsg}
                        onChange={handleChange}
                        style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }}
                    />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--neon-cyan)' }}>CORE ENERGY (THEME)</label>
                    <div style={{ display: 'flex', gap: '1rem' }}>
                        {['cyan', 'pink', 'green'].map(color => (
                            <button
                                key={color}
                                onClick={() => setConfig({ ...config, theme: color })}
                                style={{
                                    width: '40px', height: '40px',
                                    background: `var(--neon-${color})`,
                                    border: config.theme === color ? '2px solid white' : 'none',
                                    boxShadow: config.theme === color ? `0 0 15px var(--neon-${color})` : 'none',
                                    opacity: config.theme === color ? 1 : 0.5
                                }}
                            />
                        ))}
                    </div>
                </div>

                <button
                    onClick={handleSave}
                    style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                >
                    <Save size={18} />
                    SAVE CONFIGURATION
                </button>
                {status && <span style={{ marginLeft: '1rem', color: 'var(--neon-green)' }}>{status}</span>}
            </div>
        </div>
    );
};

export default Configuration;

