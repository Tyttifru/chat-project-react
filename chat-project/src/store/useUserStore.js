import { create } from 'zustand';
import { login as apiLogin, register as apiRegister, logout as apiLogout } from '../services/api';
import { getCurrentUser, saveCurrentUser, removeToken, removeRefreshToken, removeCurrentUser } from '../services/storage';

export const useUserStore = create((set) => ({
    user: getCurrentUser(),
    isAuth: !!getCurrentUser(),

    login: async (username, password) => {
        const user = await apiLogin(username, password);
        set({ user, isAuth: true });
        return user;
    },

    register: async (data) => {
        const user = await apiRegister(data);
        set({ user, isAuth: true });
        return user;
    },

    logout: async () => {
        try {
            await apiLogout();
        } catch (e) {
            console.error(e);
        }
        
        removeToken();
        removeRefreshToken();
        removeCurrentUser();
        set({ user: null, isAuth: false });
    },

    updateProfile: (updatedUser) => {
        saveCurrentUser(updatedUser);
        set({ user: updatedUser });
    }
}));