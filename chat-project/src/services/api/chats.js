import { api } from './client';

export async function getChats() {
    const { data } = await api.get('/api/chats');
    return data;
}

export async function getChat(chatId) {
    const { data } = await api.get(`/api/chats/${chatId}`);
    return data;
}

export async function createGroupChat(title, memberIds = []) {
    const form = new FormData();
    form.append('title', title);
    memberIds.forEach((id) => form.append('member_ids', id));

    const { data } = await api.post('/api/chats/group', form, {
        headers: { 'Content-Type': 'multipart/form-data' }
    });
    return data;
}

export async function getMessages(chatId) {
    const { data } = await api.get(`/api/chats/${chatId}/messages`, {
        params: { limit: 50 }
    });
    return data;
}

export async function sendMessage(chatId, text) {
    const { data } = await api.post(`/api/chats/${chatId}/messages`, { text });
    return data;
}