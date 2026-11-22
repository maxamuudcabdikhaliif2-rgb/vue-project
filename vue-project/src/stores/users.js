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

            try {
                const response = await fetch(
                    'https://jsonplaceholder.typicode.com/users'
                )

                if (!response.ok) {
                    throw new Error('Failed to fetch users')
                }

                this.users = await response.json()

            } catch (error) {
                this.error = error.message
            } finally {
                this.loading = false
            }
        }
    }
})