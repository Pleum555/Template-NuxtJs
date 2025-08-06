<template>
  <div>
    <span>{{ message }}</span>
  </div>
  <div>
    <p>Count: {{ counter.count }}</p>
    <v-btn color="primary" @click="counter.increment">เพิ่ม</v-btn>
  </div>
  <div>
    <v-btn color="primary" :to="'/user'">ไปหน้า User</v-btn>
  </div>
</template>

<script setup>
const counter = useCounterStore()
const name = 'nuxt'
const message = `Welcome to ${name}`
</script>