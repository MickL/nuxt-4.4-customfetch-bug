<script setup lang="ts">
const { data, error } = await useApi('/contributors', {
  lazy: true,
  server: false,
});
</script>

<template>
  <div>
    <pre v-if="data">{{ data }}</pre>
    <pre v-if="error">{{ error }}}</pre>
  </div>
</template>
