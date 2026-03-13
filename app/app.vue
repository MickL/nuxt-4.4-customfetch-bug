<script setup lang="ts">
const { data, error} = await useApi('/contributors');
</script>

<template>
  <div>
    <pre>{{ data }}</pre>
  </div>
</template>
