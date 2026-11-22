<script setup>
const productName = 'Laptop'
const price = 500
</script>

<template>
  <div class="product">
    <h2>{{ productName }}</h2>
    <p>Qiimaha: ${{ price }}</p>
    <button>Buy Now</button>
  </div>
</template>

<style scoped>
.product {
  border: 1px solid #ddd;
  padding: 20px;
  border-radius: 10px;
  text-align: center;
}

button {
  background-color: green;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
}
</style>