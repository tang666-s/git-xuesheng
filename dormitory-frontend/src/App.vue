<template>
  <ErrorBoundary>
    <div>
      <router-view/>
    </div>
  </ErrorBoundary>
</template>

<style>

</style>

<script>
import ErrorBoundary from "@/components/ErrorBoundary.vue";

export default {
  name: "App",
  components: {
    ErrorBoundary
  }
}
</script>
