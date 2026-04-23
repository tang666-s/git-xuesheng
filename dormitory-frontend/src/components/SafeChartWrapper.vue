<template>
  <div class="safe-chart-wrapper">
    <div v-if="error" class="error-message">
      <el-alert
        title="图表加载失败"
        type="error"
        :closable="false"
        description="请检查网络连接或刷新页面重试"
      />
    </div>
    <div v-else ref="chartContainer" class="chart-container">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "SafeChartWrapper",
  data() {
    return {
      error: false,
      retryCount: 0,
      maxRetries: 3
    };
  },
  methods: {
    handleError() {
      this.error = true;
      console.error('图表加载失败');
    },

    retry() {
      if (this.retryCount < this.maxRetries) {
        this.retryCount++;
        this.error = false;
        this.$nextTick(() => {
          this.$emit('retry');
        });
      }
    }
  },

  beforeUnmount() {
    // 清理资源
    this.$emit('cleanup');
  }
};
</script>

<style scoped>
.safe-chart-wrapper {
  width: 100%;
  height: 100%;
}

.chart-container {
  width: 100%;
  height: 100%;
  min-height: 200px;
}

.error-message {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>