import { useEffect, useState } from 'react';
import { getJson, postJson } from '../../lib/api';
import { AuthContext } from './useAuth';

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getJson('/auth/me')
            .then(setUser)
            .catch(() => setUser(null))
            .finally(() => setLoading(false));
    }, []);

    // The splash screen is in index.html and covers the app until we know who is logged in
    useEffect(() => {
        if (!loading) document.getElementById('splash')?.remove();
    }, [loading]);

    const login = (user) => setUser(user);

    const updateUser = (user) => setUser(user);

    const logout = async () => {
        await postJson('/auth/logout');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, updateUser, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
