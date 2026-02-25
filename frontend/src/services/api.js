import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8080/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use(
    (config) => {
        try {
            const user = JSON.parse(localStorage.getItem('user'));
            if (user && user.token) {
                config.headers.Authorization = `Bearer ${user.token}`;
            }
        } catch (e) {
            console.warn('Could not parse stored user session.');
        }
        return config;
    },
    (error) => Promise.reject(error)
);

api.interceptors.response.use(
    (response) => response,
    (error) => {
        // Only handle 401 responses (unauthorized / expired token)
        if (error.response && error.response.status === 401) {
            const isAuthPath = error.config?.url?.includes('/auth/login') ||
                error.config?.url?.includes('/auth/register') ||
                error.config?.url?.includes('/auth/forgot') ||
                error.config?.url?.includes('/auth/reset');

            if (!isAuthPath) {
                // Clear the stored session
                localStorage.removeItem('user');
                // Fire a custom event — AuthContext listens to this and updates state
                // without a hard page reload that would break React Router
                window.dispatchEvent(new CustomEvent('auth:logout'));
            }
        }
        return Promise.reject(error);
    }
);

export default api;

