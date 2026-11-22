 <script setup>
import { computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useUsersStore } from '../stores/users'

const route = useRoute()
const store = useUsersStore()

onMounted(() => {
    if (!store.users.length) {
        store.fetchUsers()
    }
})

const user = computed(() =>
    store.users.find(u => u.id === Number(route.params.id))
)
</script>

<template>
    <div class="container">

        <div v-if="store.loading && !user">
            Loading...
        </div>

        <div v-else-if="user" class="details">

            <h1>User Details</h1>

            <h3>Name: {{ user.name }}</h3>
            <p>Email: {{ user.email }}</p>
            <p>Username: {{ user.username }}</p>
            <p>Phone: {{ user.phone }}</p>
            <p>Website: {{ user.website }}</p>
            <p>City: {{ user.address.city }}</p>
            <p>Street: {{ user.address.street }}</p>
            <p>Company: {{ user.company.name }}</p>

            <RouterLink to="/">
                <button class="view-btn">Back</button>
            </RouterLink>

        </div>

        <p v-else>User not found.</p>

    </div>
</template>