const API_URL = 'http://localhost:3000/api';

export const postJson = async (path, body) => {
    const res = await fetch(`${API_URL}${path}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Ndodhi një gabim.');
    return data;
};
