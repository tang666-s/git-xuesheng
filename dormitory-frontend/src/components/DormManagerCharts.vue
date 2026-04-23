<template>
  <div class="charts-container">
    <!-- 宿舍入住率图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><House /></el-icon> 宿舍入住率</span>
        </div>
      </template>
      <div ref="occupancyRateChart" class="chart"></div>
    </el-card>

    <!-- 维修统计图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><Tools /></el-icon> 维修统计</span>
        </div>
      </template>
      <div ref="repairStatsChart" class="chart"></div>
    </el-card>

    <!-- 学生异动图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><UserFilled /></el-icon> 学生异动</span>
        </div>
      </template>
      <div ref="studentFlowChart" class="chart"></div>
    </el-card>

    <!-- 报修类型分布 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><Warning /></el-icon> 报修类型分布</span>
        </div>
      </template>
      <div ref="repairTypeChart" class="chart"></div>
    </el-card>

    <!-- 工作负荷分析 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><PieChart /></el-icon> 工作负荷分析</span>
        </div>
      </template>
      <div ref="workloadChart" class="chart"></div>
    </el-card>

    <!-- 宿舍卫生评分 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><Star /></el-icon> 宿舍卫生评分</span>
        </div>
      </template>
      <div ref="hygieneChart" class="chart"></div>
    </el-card>

    <!-- 设备故障预警 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><WarningFilled /></el-icon> 设备故障预警</span>
        </div>
      </template>
      <div ref="deviceAlertChart" class="chart"></div>
    </el-card>

    <!-- 访客统计 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><Location /></el-icon> 访客统计</span>
        </div>
      </template>
      <div ref="visitorChart" class="chart"></div>
    </el-card>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import request from "@/utils/request";

export default {
  name: "DormManagerCharts",
  data() {
    return {
      charts: {
        occupancyRate: null,
        repairStats: null,
        studentFlow: null,
        repairType: null,
        workload: null,
        hygiene: null,
        deviceAlert: null,
        visitor: null
      }
    };
  },
  mounted() {
    this.initCharts();
  },
  methods: {
    initCharts() {
      // 确保DOM已经渲染
      this.$nextTick(() => {
        this.createChartInstances();
        this.initOccupancyRateChart();
        this.initRepairStatsChart();
        this.initStudentFlowChart();
        this.initRepairTypeChart();
        this.initWorkloadChart();
        this.initHygieneChart();
        this.initDeviceAlertChart();
        this.initVisitorChart();
      });
    },

    createChartInstances() {
      // 安全地创建图表实例
      if (this.$refs.occupancyRateChart) {
        this.charts.occupancyRate = echarts.init(this.$refs.occupancyRateChart);
      }
      if (this.$refs.repairStatsChart) {
        this.charts.repairStats = echarts.init(this.$refs.repairStatsChart);
      }
      if (this.$refs.studentFlowChart) {
        this.charts.studentFlow = echarts.init(this.$refs.studentFlowChart);
      }
      if (this.$refs.repairTypeChart) {
        this.charts.repairType = echarts.init(this.$refs.repairTypeChart);
      }
      if (this.$refs.workloadChart) {
        this.charts.workload = echarts.init(this.$refs.workloadChart);
      }
      if (this.$refs.hygieneChart) {
        this.charts.hygiene = echarts.init(this.$refs.hygieneChart);
      }
      if (this.$refs.deviceAlertChart) {
        this.charts.deviceAlert = echarts.init(this.$refs.deviceAlertChart);
      }
      if (this.$refs.visitorChart) {
        this.charts.visitor = echarts.init(this.$refs.visitorChart);
      }
    },

    initOccupancyRateChart() {
      // 获取入住率数据
      request.get("/building/getOccupancyRate").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis',
              axisPointer: {
                type: 'shadow'
              }
            },
            xAxis: {
              type: 'category',
              data: data.buildings,
              axisLabel: {
                rotate: 45
              }
            },
            yAxis: {
              type: 'value',
              max: 100,
              axisLabel: {
                formatter: '{value}%'
              }
            },
            series: [
              {
                name: '入住率',
                type: 'bar',
                data: data.rates,
                itemStyle: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#91cc75' },
                    { offset: 0.5, color: '#73c0de' },
                    { offset: 1, color: '#ee6666' }
                  ])
                },
                markLine: {
                  data: [
                    { type: 'average', name: '平均值' }
                  ]
                }
              }
            ]
          };
          this.charts.occupancyRate.setOption(option);
        }
      });
    },

    initRepairStatsChart() {
      // 获取维修统计数据
      request.get("/repair/getRepairStats").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'item',
              formatter: '{b}: {c} ({d}%)'
            },
            legend: {
              orient: 'horizontal',
              bottom: '10%'
            },
            series: [
              {
                name: '维修类型',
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
                },
                label: {
                  formatter: '{b}\n{c}次',
                  fontSize: 14
                }
              }
            ]
          };
          this.charts.repairStats.setOption(option);
        }
      });
    },

    initStudentFlowChart() {
      // 获取学生异动数据
      request.get("/room/getStudentFlowData").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis',
              axisPointer: {
                type: 'shadow'
              }
            },
            legend: {
              data: ['入住', '退宿', '调换']
            },
            xAxis: {
              type: 'category',
              data: data.months
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                name: '入住',
                type: 'bar',
                stack: 'total',
                emphasis: { focus: 'series' },
                data: data.moveIn,
                itemStyle: { color: '#52c41a' }
              },
              {
                name: '退宿',
                type: 'bar',
                stack: 'total',
                emphasis: { focus: 'series' },
                data: data.moveOut,
                itemStyle: { color: '#ff4d4f' }
              },
              {
                name: '调换',
                type: 'bar',
                stack: 'total',
                emphasis: { focus: 'series' },
                data: data.change,
                itemStyle: { color: '#1890ff' }
              }
            ]
          };
          this.charts.studentFlow.setOption(option);
        }
      });
    },

    initRepairTypeChart() {
      // 获取报修类型数据
      request.get("/repair/getRepairTypeData").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis',
              axisPointer: {
                type: 'shadow'
              }
            },
            xAxis: {
              type: 'category',
              data: data.map(item => item.name)
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                name: '报修次数',
                type: 'bar',
                data: data.map(item => item.value),
                itemStyle: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#fa8c16' },
                    { offset: 1, color: '#fadb14' }
                  ])
                },
                barWidth: '50%'
              }
            ]
          };
          this.charts.repairType.setOption(option);
        }
      });
    },

    initWorkloadChart() {
      // 获取工作负荷数据
      request.get("/dormManager/getWorkload").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            radar: {
              indicator: [
                { name: '日常巡查', max: 100 },
                { name: '报修处理', max: 100 },
                { name: '访客管理', max: 100 },
                { name: '卫生检查', max: 100 },
                { name: '通知发布', max: 100 }
              ]
            },
            series: [{
              name: '工作量',
              type: 'radar',
              data: [
                {
                  value: data.patrol || 70,
                  name: '本月工作量',
                  areaStyle: {
                    color: 'rgba(24, 144, 255, 0.2)'
                  },
                  lineStyle: {
                    color: '#1890ff'
                  }
                }
              ]
            }]
          };
          this.charts.workload.setOption(option);
        }
      });
    },

    initHygieneChart() {
      // 获取卫生评分数据
      request.get("/dormManager/getHygieneScores").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis'
            },
            xAxis: {
              type: 'category',
              data: data.floors || ['1楼', '2楼', '3楼', '4楼', '5楼']
            },
            yAxis: {
              type: 'value',
              min: 0,
              max: 100
            },
            series: [
              {
                name: '平均分',
                type: 'bar',
                data: data.scores || [85, 88, 82, 90, 87],
                itemStyle: {
                  color: function(params) {
                    if (params.value >= 90) return '#52c41a';
                    if (params.value >= 80) return '#1890ff';
                    return '#faad14';
                  }
                },
                barWidth: '40%'
              }
            ]
          };
          this.charts.hygiene.setOption(option);
        }
      });
    },

    initDeviceAlertChart() {
      // 获取设备故障预警
      request.get("/dormManager/getDeviceAlerts").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis'
            },
            xAxis: {
              type: 'category',
              data: ['水电', '空调', '网络', '门锁', '照明']
            },
            yAxis: {
              type: 'value',
              name: '预警次数'
            },
            series: [
              {
                name: '本月预警',
                type: 'line',
                step: 'middle',
                data: data.alerts || [5, 3, 8, 2, 6],
                lineStyle: {
                  color: '#ff4d4f'
                },
                areaStyle: {
                  color: 'rgba(255, 77, 79, 0.2)'
                }
              }
            ]
          };
          this.charts.deviceAlert.setOption(option);
        }
      });
    },

    initVisitorChart() {
      // 获取访客统计数据
      request.get("/dormManager/getVisitorStats").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis',
              axisPointer: {
                type: 'shadow'
              }
            },
            xAxis: {
              type: 'category',
              data: data.times || ['00-04', '04-08', '08-12', '12-16', '16-20', '20-24']
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                name: '访客数量',
                type: 'bar',
                data: data.counts || [2, 5, 20, 35, 45, 30],
                itemStyle: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#eb2f96' },
                    { offset: 1, color: '#1890ff' }
                  ])
                },
                barWidth: '50%'
              }
            ]
          };
          this.charts.visitor.setOption(option);
        }
      });
    },

    // 响应式调整
    resizeCharts() {
      Object.values(this.charts).forEach(chart => {
        if (chart) {
          chart.resize();
        }
      });
    }
  },
  mounted() {
    window.addEventListener('resize', this.resizeCharts);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.resizeCharts);
    Object.values(this.charts).forEach(chart => {
      if (chart) {
        chart.dispose();
      }
    });
  }
};
</script>

<style scoped>
.charts-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.chart-card {
  height: 350px;
}

.chart-card .chart {
  height: calc(100% - 40px);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 8px;
}

.card-header .el-icon {
  font-size: 20px;
  color: #1890ff;
}

@media (max-width: 768px) {
  .charts-container {
    grid-template-columns: 1fr;
  }
}
</style>