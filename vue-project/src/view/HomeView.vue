

<script>
import { useUsersStore } from '../stores/users'

export default {
    data() {
        return {
            store: useUsersStore(),
            search: ''
        }
    },

   
computed: {
    filteredUsers() {
        return this.store.users.filter(user => {
            const fullName = `${user.firstName} ${user.lastName}`.toLowerCase()
            const email = user.email.toLowerCase()
            const searchText = this.search.toLowerCase()

            return fullName.includes(searchText) ||
                   email.includes(searchText)
        })
    }
},

    created() {
        this.store.fetchUsers()
    }
};
</script>




<template>
    <div class="container">

        <h1>Users Management</h1>
        <p>Manage and view all users</p>

        <!-- Search -->
        <input
            v-model="search"
            type="text"
            placeholder="Search users..."
            class="search"
        >

        <!-- Loading -->
        <div v-if="store.loading">
            Loading users...
        </div>

        <!-- Error -->
        <div v-else-if="store.error">
            <p>{{ store.error }}</p>
            <button @click="store.fetchUsers()">
                Retry
            </button>
        </div>

        <!-- Empty -->
        <div v-else-if="filteredUsers.length === 0">
            No users found.
        </div>

        <!-- Users Table -->
        <div v-else class="overflow-x-auto">

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Phone</th>
                        <th>City</th>
                        <th>Company</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    <tr
                        v-for="user in filteredUsers"
                        :key="user.id"
                    >
                        <td>{{ user.id }}</td>

                        <td>
                            {{ user.firstName }}
                            {{ user.lastName }}
                        </td>

                        <td>{{ user.email }}</td>

                        <td>{{ user.phone }}</td>

                        <td>{{ user.address.city }}</td>

                        <td>{{ user.company.name }}</td>

                        <td>
                            <RouterLink :to="`/user/${user.id}`">
                                <button class="view-btn">
                                    View
                                </button>
                            </RouterLink>
                        </td>
                    </tr>
                </tbody>
            </table>

        </div>

    </div>
</template>
