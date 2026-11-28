import { create } from 'zustand';
import { getMessages, getChat, sendMessage as apiSendMessage } from '../services/api';

export const useChatStore = create((set, get) => ({
    messages: [],
    members: {},
    loading: false,
    error: '',
    pollingInterval: null,

    fetchChatData: async (chatId) => {
        set({ loading: true, error: '' });
        try {
            const [history, chatInfo] = await Promise.all([
                getMessages(chatId),
                getChat(chatId)
            ]);
            
            const membersMap = {};
            if (chatInfo.members) {
                chatInfo.members.forEach((m) => { membersMap[m.id] = m; });
            }
            
            set({ messages: history, members: membersMap, loading: false });
        } catch (err) {
            set({ error: err.message, loading: false });
        }
    },

    sendMessage: async (chatId, text) => {
        const newMsg = await apiSendMessage(chatId, text);
        set((state) => ({ messages: [...state.messages, newMsg] }));
        return newMsg;
    },

    startPolling: (chatId) => {
        const interval = setInterval(async () => {
            try {
                const fresh = await getMessages(chatId);
                set((state) => {
                    
                    if (fresh.length !== state.messages.length) {
                        return { messages: fresh };
                    }
                    return {};
                });
            } catch (e) {}
        }, 3000);
        set({ pollingInterval: interval });
    },

    stopPolling: () => {
        const { pollingInterval } = get();
        if (pollingInterval) clearInterval(pollingInterval);
        set({ pollingInterval: null });
    },

    clearChat: () => set({ messages: [], members: {}, error: '' })
}));