import { api } from './client';
import { saveCurrentUser } from '../storage';

export async function getMe() {
    const { data } = await api.get('/api/users/me');
    return data;
}

export async function updateMe(patch) {
    const { data } = await api.patch('/api/users/me', patch);
    saveCurrentUser(data);
    return data;
}