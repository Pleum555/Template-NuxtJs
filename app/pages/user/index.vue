<template>
  <div>
    <p>Count: {{ counter.count }}</p>
  </div>
</template>

<script setup>
const counter = useCounterStore()
</script>