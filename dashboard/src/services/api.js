const API_URL = 'http://localhost:4000/api/admin';

export const fetchStats = async () => {
    const res = await fetch(`${API_URL}/stats`);
    if (!res.ok) throw new Error('Failed to fetch stats');
    return res.json();
};

export const fetchConfig = async () => {
    const res = await fetch(`${API_URL}/config`);
    if (!res.ok) throw new Error('Failed to fetch config');
    return res.json();
};

export const updateConfig = async (config) => {
    const res = await fetch(`${API_URL}/config`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
    });
    if (!res.ok) throw new Error('Failed to update config');
    return res.json();
};
