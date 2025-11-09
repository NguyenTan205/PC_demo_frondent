import axios from 'axios';
import "bootstrap/dist/css/bootstrap.min.css";

const API_BASE_URL = 'http://localhost:8080/api/users';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            console.error('API Error:', error.response.data);
        } else if (error.request) {
            console.error('Network Error:', error.request);
        } else {
            console.error('Error:', error.message);
        }
        return Promise.reject(error);
    }
);

export const userService = {
    checkUsername: async (username) => {
        try {
            // ✅ ĐÚNG: không thêm "users" nữa vì baseURL đã có
            const response = await api.get(`/check-username`, { params: { username } });
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    register: async (userData) => {
        try {
            // ✅ ĐÚNG: chỉ cần '/register'
            const response = await api.post('/register', userData);
            return response.data;
        } catch (error) {
            throw error;
        }
    },
};

export default api;
