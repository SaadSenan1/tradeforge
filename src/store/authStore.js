import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const mockUser = {
  id: 'usr_001',
  name: 'Alex Morgan',
  email: 'alex.morgan@tradeforge.io',
  avatar: null,
  role: 'trader',
  joinDate: '2024-01-15',
  country: 'United States',
  phone: '+1 (555) 234-5678',
  plan: 'Elite Trader',
}

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (credentials) => {
        // Mock login - any email/pass works
        set({ user: { ...mockUser, email: credentials.email }, isAuthenticated: true })
        return true
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      updateProfile: (data) => {
        set((state) => ({ user: { ...state.user, ...data } }))
      },
    }),
    {
      name: 'tradeforge-auth',
    }
  )
)
