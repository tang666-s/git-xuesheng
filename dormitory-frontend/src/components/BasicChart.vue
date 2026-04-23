<template>
  <div class="basic-chart">
    <div ref="chartRef" class="chart"></div>
  </div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  name: "BasicChart",
  props: {
    options: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      chart: null
    };
  },
  watch: {
    options: {
      handler(newVal) {
        if (this.chart) {
          this.chart.setOption(newVal);
        }
      },
      deep: true
    }
  },
  mounted() {
    this.initChart();
  },
  methods: {
    initChart() {
      try {
        // 确保DOM元素存在
        if (this.$refs.chartRef) {
          this.chart = echarts.init(this.$refs.chartRef);
          this.chart.setOption(this.options);
        }
      } catch (error) {
        console.error('初始化图表失败:', error);
      }
    },
    resize() {
      if (this.chart) {
        this.chart.resize();
      }
    }
  },
  beforeUnmount() {
    if (this.chart) {
      this.chart.dispose();
      this.chart = null;
    }
  }
};
</script>

<style scoped>
.basic-chart {
  width: 100%;
  height: 100%;
  min-height: 300px;
}

.chart {
  width: 100%;
  height: 100%;
}
</style>