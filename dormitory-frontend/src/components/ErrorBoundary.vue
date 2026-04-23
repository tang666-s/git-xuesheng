<template>
  <div v-if="hasError" class="error-boundary">
    <el-result
      icon="error"
      title="页面出现错误"
      sub-title="我们正在努力修复这个问题"
    >
      <template #extra>
        <el-button type="primary" @click="retry">重试</el-button>
        <el-button @click="goHome">返回首页</el-button>
      </template>
    </el-result>
  </div>
  <slot v-else></slot>
</template>

<script>
export default {
  name: "ErrorBoundary",
  data() {
    return {
      hasError: false,
      error: null,
      errorInfo: null
    };
  },
  errorCaptured(err, vm, info) {
    this.hasError = true;
    this.error = err;
    this.errorInfo = info;
    console.error('Error captured by boundary:', err, info);
    // 阻止错误继续向上传播
    return false;
  },
  methods: {
    retry() {
      this.hasError = false;
      this.$emit('retry');
    },
    goHome() {
      this.$router.push('/home');
    }
  }
};
</script>

<style scoped>
.error-boundary {
  padding: 20px;
  min-height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>