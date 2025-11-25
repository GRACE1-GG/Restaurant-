import axios from 'axios'
import { useAuthStore } from '../store/auth'

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });

// Attach token from zustand store on each request
api.interceptors.request.use((config) => {
	try {
		const token = useAuthStore.getState().token
		if (token) config.headers = { ...(config.headers || {}), Authorization: `Bearer ${token}` }
	} catch (e) {
		// ignore
	}
	return config
})

// Handle 401 globally
api.interceptors.response.use(
	(res) => res,
	(err) => {
		if (err?.response?.status === 401) {
			try {
				useAuthStore.getState().logout()
			} catch (e) {}
			// redirect to login
			if (typeof window !== 'undefined') window.location.href = '/login'
		}
		return Promise.reject(err)
	}
)

export default api
