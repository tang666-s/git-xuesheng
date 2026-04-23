<template>
  <div class="safe-chart-page">
    <el-card v-if="!loading && error" style="margin: 15px;">
      <template #header>
        <div class="page-header">
          <span>{{ title }}</span>
          <el-button type="primary" @click="retryLoad">重试</el-button>
        </div>
      </template>
      <div class="error-content">
        <el-result
          icon="error"
          title="图表加载失败"
          sub-title="请检查网络连接后点击重试按钮"
        >
          <template #extra>
            <el-button type="primary" @click="retryLoad">重试</el-button>
            <el-button @click="goHome">返回首页</el-button>
          </template>
        </el-result>
      </div>
    </el-card>

    <div v-else-if="loading" class="loading-container">
      <el-skeleton :rows="5" animated />
    </div>

    <div v-else ref="chartContainer">
      <slot></slot>
    </div>
  </div>
</template>

<script>
export default {
  name: "SafeChartPage",
  props: {
    title: {
      type: String,
      default: '数据可视化'
    }
  },
  data() {
    return {
      loading: true,
      error: false,
      retryCount: 0,
      maxRetries: 3
    };
  },
  mounted() {
    this.loadContent();
  },
  methods: {
    async loadContent() {
      this.loading = true;
      this.error = false;

      try {
        // 延迟一下，让页面渲染完成
        await new Promise(resolve => setTimeout(resolve, 100));
        this.$emit('loaded');
      } catch (error) {
        console.error('加载内容失败:', error);
        this.handleError();
      } finally {
        this.loading = false;
      }
    },

    handleError() {
      this.error = true;
      console.error('图表页面加载失败');
    },

    retryLoad() {
      if (this.retryCount < this.maxRetries) {
        this.retryCount++;
        this.error = false;
        this.loadContent();
      } else {
        this.$message.error('重试次数已达上限，请稍后再试');
      }
    },

    goHome() {
      this.$router.push('/home');
    }
  }
};
</script>

<style scoped>
.safe-chart-page {
  min-height: calc(100vh - 80px);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.error-content {
  height: 400px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-container {
  padding: 20px;
}
</style>