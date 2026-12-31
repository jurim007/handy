const API_URL = 'http://localhost:3000/api';

const request = async (path, options) => {
    const res = await fetch(`${API_URL}${path}`, { credentials: 'include', ...options });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Ndodhi një gabim.');
    return data;
};

export const getJson = (path) => request(path);

export const postJson = (path, body) =>
    request(path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

export const patchJson = (path) => request(path, { method: 'PATCH' });
