// Online, the server that sends this app also answers the API, so no domain is needed
const SERVER_URL = import.meta.env.DEV ? 'http://localhost:3000' : '';
const API_URL = `${SERVER_URL}/api`;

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

const sendJson = (method, path, body) =>
    request(path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
    });

export const postJson = (path, body) => sendJson('POST', path, body);

export const patchJson = (path, body) => sendJson('PATCH', path, body);

export const deleteJson = (path) => request(path, { method: 'DELETE' });

export const putPhoto = (path, photo) =>
    request(path, { method: 'PUT', headers: { 'Content-Type': 'image/jpeg' }, body: photo });

// Uploaded photos come from the server, and the sample ones are files of the app
export const photoUrl = (photo) => (photo.startsWith('/api/') ? SERVER_URL + photo : photo);
