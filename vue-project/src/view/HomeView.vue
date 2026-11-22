 <script setup>
import { ref, computed, onMounted } from 'vue'
import { useUsersStore } from '../stores/users'

const store = useUsersStore()
const search = ref('')

onMounted(() => {
    store.fetchUsers()
})

const filteredUsers = computed(() => {
    return store.users.filter(user =>
        user.name.toLowerCase().includes(search.value.toLowerCase()) ||
        user.email.toLowerCase().includes(search.value.toLowerCase())
    )
})
</script>

<template>
    <div class="container">

        <h1>Users Management</h1>
        <p>Manage and view all users</p>

        <input
            v-model="search"
            placeholder="Search users..."
            class="search"
        >

        <div v-if="store.loading">
            Loading users...
        </div>

        <div v-else-if="store.error">
            {{ store.error }}
            <button @click="store.fetchUsers()">Retry</button>
        </div>

        <table v-else>
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>City</th>
                    <th>Company</th>
                    <th>Action</th>
                </tr>
            </thead>

            <tbody>
                <tr v-for="user in filteredUsers" :key="user.id">
                    <td>{{ user.name }}</td>
                    <td>{{ user.email }}</td>
                    <td>{{ user.phone }}</td>
                    <td>{{ user.address.city }}</td>
                    <td>{{ user.company.name }}</td>

                    <td>
                        <RouterLink :to="`/user/${user.id}`">
                            <button class="view-btn">View</button>
                        </RouterLink>
                    </td>
                </tr>
            </tbody>
        </table>

    </div>
</template>