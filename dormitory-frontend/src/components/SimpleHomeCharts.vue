<template>
  <div class="charts-container">
    <!-- 宿舍人数分布图 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span>宿舍人数分布</span>
        </div>
      </template>
      <div ref="buildingChart" class="chart"></div>
    </el-card>

    <!-- 各类型宿舍占比 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span>各类型宿舍占比</span>
        </div>
      </template>
      <div ref="roomTypeChart" class="chart"></div>
    </el-card>
  </div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  name: "SimpleHomeCharts",
  data() {
    return {
      charts: {
        building: null,
        roomType: null
      }
    };
  },
  mounted() {
    this.initCharts();
  },
  methods: {
    initCharts() {
      // 确保DOM已渲染
      this.$nextTick(() => {
        this.createCharts();
        this.loadChartData();
      });
    },

    createCharts() {
      try {
        // 创建图表实例
        if (this.$refs.buildingChart) {
          this.charts.building = echarts.init(this.$refs.buildingChart);
        }
        if (this.$refs.roomTypeChart) {
          this.charts.roomType = echarts.init(this.$refs.roomTypeChart);
        }
      } catch (error) {
        console.error('创建图表失败:', error);
      }
    },

    loadChartData() {
      // 使用模拟数据
      this.loadBuildingData();
      this.loadRoomTypeData();
    },

    loadBuildingData() {
      if (!this.charts.building) return;

      // 模拟数据
      const buildingNames = ['1号楼', '2号楼', '3号楼', '4号楼', '5号楼'];
      const studentCounts = [120, 150, 130, 140, 110];

      const option = {
        tooltip: {
          trigger: 'axis'
        },
        xAxis: {
          type: 'category',
          data: buildingNames,
          axisLabel: {
            rotate: 45
          }
        },
        yAxis: {
          type: 'value',
          name: '人数'
        },
        series: [
          {
            name: '学生人数',
            type: 'bar',
            data: studentCounts,
            itemStyle: {
              color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: '#83bff6' },
                { offset: 0.5, color: '#188df0' },
                { offset: 1, color: '#188df0' }
              ])
            }
          }
        ]
      };

      try {
        this.charts.building.setOption(option);
      } catch (error) {
        console.error('设置图表数据失败:', error);
      }
    },

    loadRoomTypeData() {
      if (!this.charts.roomType) return;

      // 模拟数据
      const data = [
        { name: '单人间', value: 50 },
        { name: '双人间', value: 200 },
        { name: '四人间', value: 300 },
        { name: '六人间', value: 100 }
      ];

      const option = {
        tooltip: {
          trigger: 'item'
        },
        legend: {
          orient: 'horizontal',
          bottom: '10%'
        },
        series: [
          {
            name: '宿舍类型',
            type: 'pie',
            radius: ['40%', '70%'],
            center: ['50%', '50%'],
            data: data,
            emphasis: {
              itemStyle: {
                shadowBlur: 10,
                shadowOffsetX: 0,
                shadowColor: 'rgba(0, 0, 0, 0.5)'
              }
            }
          }
        ]
      };

      try {
        this.charts.roomType.setOption(option);
      } catch (error) {
        console.error('设置图表数据失败:', error);
      }
    },

    resizeCharts() {
      Object.values(this.charts).forEach(chart => {
        if (chart) {
          try {
            chart.resize();
          } catch (error) {
            console.error('调整图表大小失败:', error);
          }
        }
      });
    }
  },
  beforeUnmount() {
    // 清理图表实例
    Object.values(this.charts).forEach(chart => {
      if (chart) {
        try {
          chart.dispose();
        } catch (error) {
          console.error('清理图表失败:', error);
        }
      }
    });
  }
};
</script>

<style scoped>
.charts-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.chart-card {
  height: 380px;
}

.chart-card .chart {
  height: calc(100% - 40px);
}

@media (max-width: 768px) {
  .charts-container {
    grid-template-columns: 1fr;
  }
}
</style>