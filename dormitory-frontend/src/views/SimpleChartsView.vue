<template>
  <el-card style="margin: 15px; min-height: calc(100vh - 80px)">
    <template #header>
      <div class="page-header">
        <h2>简单图表示例</h2>
      </div>
    </template>

    <div class="charts-container">
      <!-- 第一个图表 -->
      <el-card class="chart-card">
        <template #header>
          <span>宿舍人数分布</span>
        </template>
        <div ref="chart1" class="chart"></div>
      </el-card>

      <!-- 第二个图表 -->
      <el-card class="chart-card">
        <template #header>
          <span>宿舍类型占比</span>
        </template>
        <div ref="chart2" class="chart"></div>
      </el-card>
    </div>
  </el-card>
</template>

<script>
import * as echarts from 'echarts';

export default {
  name: "SimpleChartsView",
  mounted() {
    this.$nextTick(() => {
      this.initCharts();
    });
  },
  methods: {
    initCharts() {
      // 图表1
      const chart1 = echarts.init(this.$refs.chart1);
      chart1.setOption({
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: ['1号楼', '2号楼', '3号楼', '4号楼', '5号楼']
        },
        yAxis: {
          type: 'value'
        },
        series: [{
          data: [120, 150, 130, 140, 110],
          type: 'bar'
        }]
      });

      // 图表2
      const chart2 = echarts.init(this.$refs.chart2);
      chart2.setOption({
        tooltip: {
          trigger: 'item'
        },
        series: [{
          type: 'pie',
          radius: '50%',
          data: [
            { value: 50, name: '单人间' },
            { value: 200, name: '双人间' },
            { value: 300, name: '四人间' },
            { value: 100, name: '六人间' }
          ]
        }]
      });
    }
  }
};
</script>

<style scoped>
.page-header {
  margin-bottom: 20px;
}

.charts-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
}

.chart-card {
  height: 400px;
}

.chart-card .chart {
  height: calc(100% - 40px);
}
</style>