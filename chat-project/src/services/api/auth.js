import { api } from './client';
import { saveToken, saveRefreshToken, getRefreshToken, removeToken, removeRefreshToken, removeCurrentUser, saveCurrentUser } from '../storage';

export async function login(username, password) {
    const { data } = await api.post('/api/auth/login', { username, password });
    saveToken(data.access_token);
    if (data.refresh_token) saveRefreshToken(data.refresh_token);
    saveCurrentUser(data.user);
    return data.user;
}

export async function register({ username, password, first_name, last_name }) {
    const form = new FormData();
    form.append('username', username);
    form.append('password', password);
    if (first_name) form.append('first_name', first_name);
    if (last_name) form.append('last_name', last_name);

    const { data } = await api.post('/api/auth/register', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });

    saveToken(data.access_token);
    if (data.refresh_token) saveRefreshToken(data.refresh_token);
    saveCurrentUser(data.user);
    return data.user;
}

export async function logout() {
    const refreshToken = getRefreshToken();
    try {
        if (refreshToken) {
            await api.post('/api/auth/logout', { refresh_token: refreshToken });
        }
    } catch {}
    removeToken();
    removeRefreshToken();
    removeCurrentUser();
}