const API_URL = 'http://localhost:3000/api';

const request = async (path, options) => {
    const res = await fetch(`${API_URL}${path}`, { credentials: 'include', ...options }).catch(
        () => {
            throw new Error('Nuk u arrit lidhja me serverin. Provo përsëri.');
        },
    );

    // A server error page is HTML, not JSON, so there may be no data to read
    const data = await res.json().catch(() => null);
    if (!res.ok || !data) throw new Error(data?.message || 'Ndodhi një gabim. Provo përsëri.');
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
