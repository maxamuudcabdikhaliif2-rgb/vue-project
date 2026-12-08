
import { defineStore } from 'pinia'

export const useUsersStore = defineStore('users', {
    state: () => ({
        users: [],
        loading: false,
        error: null
    }),

    actions: {
        async fetchUsers() {
            this.loading = true
            this.error = null

            try {
                const response = await fetch(
                    'https://dummyjson.com/users'
                )

                if (!response.ok) {
                    throw new Error('Failed to fetch users')
                }

                this.users = (await response.json()).users

            } catch (error) {
                this.error = error.message
            } finally {
                this.loading = false
            }
        }
    }
})
