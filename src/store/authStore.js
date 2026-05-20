import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,

      // Dummy login — any non-empty id + password works
      login: async (identifier, password) => {
        if (!identifier || !password) throw new Error('Please enter ID and password')
        const mockUser = {
          _id: 'admin_001',
          name: 'Admin',
          email: identifier,
          role: 'admin',
        }
        const mockToken = 'dev_admin_token'
        localStorage.setItem('fixora_admin_token', mockToken)
        set({ user: mockUser, token: mockToken, isAuthenticated: true })
      },

      logout: () => {
        localStorage.removeItem('fixora_admin_token')
        set({ user: null, token: null, isAuthenticated: false })
      },
    }),
    {
      name: 'fixora-admin-auth',
      partialize: (s) => ({ user: s.user, token: s.token, isAuthenticated: s.isAuthenticated }),
    }
  )
)

export default useAuthStore
