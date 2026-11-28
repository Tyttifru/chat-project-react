import axios from 'axios';
import { 
    getToken, saveToken, removeToken, 
    getRefreshToken, saveRefreshToken, removeRefreshToken, 
    removeCurrentUser 
} from '../storage';

const BASE_URL = 'https://vkedu-fullstack-div2.ru';

export const api = axios.create({
    baseURL: BASE_URL,
    headers: { 'Content-Type': 'application/json' }
});

api.interceptors.request.use((config) => {
    const token = getToken();
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

let isRefreshing = false;
let pendingRequests = [];

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const original = error.config;

        if (error.response?.status === 401 && !original._retry) {
            original._retry = true;

            if (isRefreshing) {
                return new Promise((resolve) => {
                    pendingRequests.push((newToken) => {
                        original.headers.Authorization = `Bearer ${newToken}`;
                        resolve(api(original));
                    });
                });
            }

            isRefreshing = true;

            try {
                const refreshToken = getRefreshToken();
                if (!refreshToken) throw new Error('Нет refresh token');

                const { data } = await axios.post(
                    `${BASE_URL}/api/auth/refresh`,
                    { refresh_token: refreshToken }
                );

                saveToken(data.access_token);
                if (data.refresh_token) saveRefreshToken(data.refresh_token);

                pendingRequests.forEach((cb) => cb(data.access_token));
                pendingRequests = [];

                original.headers.Authorization = `Bearer ${data.access_token}`;
                return api(original);
            } catch (refreshError) {
                
                removeToken();
                removeRefreshToken();
                removeCurrentUser();
                pendingRequests = [];
                window.location.hash = '#/login';
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);