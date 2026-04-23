<template>
  <div class="charts-container">
    <!-- 全校住宿数据图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><DataLine /></el-icon> 全校住宿数据</span>
        </div>
      </template>
      <div ref="schoolDataChart" class="chart"></div>
    </el-card>

    <!-- 端侧对比图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><Comparison /></el-icon> 端侧对比</span>
        </div>
      </template>
      <div ref="platformComparisonChart" class="chart"></div>
    </el-card>

    <!-- 设备故障热力图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><Heatmap /></el-icon> 设备故障热力</span>
        </div>
      </template>
      <div ref="deviceHeatmapChart" class="chart"></div>
    </el-card>

    <!-- 宿舍楼对比图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><TrendCharts /></el-icon> 宿舍楼综合评分</span>
        </div>
      </template>
      <div ref="buildingComparisonChart" class="chart"></div>
    </el-card>

    <!-- 年度趋势图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><LineChart /></el-icon> 年度趋势分析</span>
        </div>
      </template>
      <div ref="yearlyTrendChart" class="chart"></div>
    </el-card>

    <!-- 维修时效分析 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><Timer /></el-icon> 维修时效分析</span>
        </div>
      </template>
      <div ref="repairEfficiencyChart" class="chart"></div>
    </el-card>

    <!-- 资源配置优化 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><PieChart /></el-icon> 资源配置优化</span>
        </div>
      </template>
      <div ref="resourceOptimizationChart" class="chart"></div>
    </el-card>

    <!-- 预警管理系统 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><WarningFilled /></el-icon> 预警管理系统</span>
        </div>
      </template>
      <div ref="warningSystemChart" class="chart"></div>
    </el-card>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import request from "@/utils/request";

export default {
  name: "AdminCharts",
  data() {
    return {
      charts: {
        schoolData: null,
        platformComparison: null,
        deviceHeatmap: null,
        buildingComparison: null,
        yearlyTrend: null,
        repairEfficiency: null,
        resourceOptimization: null,
        warningSystem: null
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
        this.initSchoolDataChart();
        this.initPlatformComparisonChart();
        this.initDeviceHeatmapChart();
        this.initBuildingComparisonChart();
        this.initYearlyTrendChart();
        this.initRepairEfficiencyChart();
        this.initResourceOptimizationChart();
        this.initWarningSystemChart();
      });
    },

    createChartInstances() {
      // 安全地创建图表实例
      if (this.$refs.schoolDataChart) {
        this.charts.schoolData = echarts.init(this.$refs.schoolDataChart);
      }
      if (this.$refs.platformComparisonChart) {
        this.charts.platformComparison = echarts.init(this.$refs.platformComparisonChart);
      }
      if (this.$refs.deviceHeatmapChart) {
        this.charts.deviceHeatmap = echarts.init(this.$refs.deviceHeatmapChart);
      }
      if (this.$refs.buildingComparisonChart) {
        this.charts.buildingComparison = echarts.init(this.$refs.buildingComparisonChart);
      }
      if (this.$refs.yearlyTrendChart) {
        this.charts.yearlyTrend = echarts.init(this.$refs.yearlyTrendChart);
      }
      if (this.$refs.repairEfficiencyChart) {
        this.charts.repairEfficiency = echarts.init(this.$refs.repairEfficiencyChart);
      }
      if (this.$refs.resourceOptimizationChart) {
        this.charts.resourceOptimization = echarts.init(this.$refs.resourceOptimizationChart);
      }
      if (this.$refs.warningSystemChart) {
        this.charts.warningSystem = echarts.init(this.$refs.warningSystemChart);
      }
    },

    initSchoolDataChart() {
      // 获取全校住宿数据
      request.get("/admin/getSchoolData").then(res => {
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
              data: ['总人数', '住宿人数', '空房数']
            },
            xAxis: {
              type: 'category',
              data: data.buildings
            },
            yAxis: {
              type: 'value',
              name: '数量'
            },
            series: [
              {
                name: '总人数',
                type: 'bar',
                data: data.totalStudents,
                itemStyle: {
                  color: '#5470c6'
                }
              },
              {
                name: '住宿人数',
                type: 'bar',
                data: data.occupiedRooms,
                itemStyle: {
                  color: '#91cc75'
                }
              },
              {
                name: '空房数',
                type: 'bar',
                data: data.emptyRooms,
                itemStyle: {
                  color: '#fac858'
                }
              }
            ]
          };
          this.charts.schoolData.setOption(option);
        }
      });
    },

    initPlatformComparisonChart() {
      // 获取端侧对比数据
      request.get("/admin/getPlatformComparison").then(res => {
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
              data: ['学生端', '宿管端', '管理员端']
            },
            xAxis: {
              type: 'category',
              data: ['活跃用户', '报修数量', '通知阅读率', '问题解决率']
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                name: '学生端',
                type: 'bar',
                stack: 'total',
                data: data.student || [1200, 150, 85, 90],
                itemStyle: { color: '#ee6666' }
              },
              {
                name: '宿管端',
                type: 'bar',
                stack: 'total',
                data: data.dormManager || [50, 200, 95, 85],
                itemStyle: { color: '#73c0de' }
              },
              {
                name: '管理员端',
                type: 'bar',
                stack: 'total',
                data: data.admin || [20, 50, 100, 95],
                itemStyle: { color: '#3ba272' }
              }
            ]
          };
          this.charts.platformComparison.setOption(option);
        }
      });
    },

    initDeviceHeatmapChart() {
      // 获取设备故障热力图数据
      request.get("/admin/getDeviceHeatmap").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              position: 'top'
            },
            grid: {
              height: '50%',
              top: '10%'
            },
            xAxis: {
              type: 'category',
              data: data.rooms,
              splitArea: {
                show: true
              }
            },
            yAxis: {
              type: 'category',
              data: data.floors,
              splitArea: {
                show: true
              }
            },
            visualMap: {
              min: 0,
              max: 10,
              calculable: true,
              orient: 'horizontal',
              left: 'center',
              bottom: '15%',
              inRange: {
                color: ['#e0f3f8', '#abd9e9', '#74add1', '#4575b4', '#313695']
              }
            },
            series: [{
              name: '故障次数',
              type: 'heatmap',
              data: data.heatmap,
              label: {
                show: true
              },
              emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
              }
            }]
          };
          this.charts.deviceHeatmap.setOption(option);
        }
      });
    },

    initBuildingComparisonChart() {
      // 获取宿舍楼对比数据
      request.get("/admin/getBuildingComparison").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'item'
            },
            radar: {
              indicator: [
                { name: '入住率', max: 100 },
                { name: '满意度', max: 100 },
                { name: '报修率', max: 100, inverse: true },
                { name: '卫生评分', max: 100 },
                { name: '安全评分', max: 100 },
                { name: '设施完好', max: 100 }
              ],
              shape: 'polygon',
              splitNumber: 5
            },
            series: [{
              type: 'radar',
              data: [
                {
                  value: data.building1 || [85, 90, 70, 88, 92, 85],
                  name: '1号楼',
                  areaStyle: {
                    color: 'rgba(255, 99, 132, 0.2)'
                  },
                  lineStyle: {
                    color: '#ff6384'
                  }
                },
                {
                  value: data.building2 || [78, 85, 82, 90, 87, 80],
                  name: '2号楼',
                  areaStyle: {
                    color: 'rgba(54, 162, 235, 0.2)'
                  },
                  lineStyle: {
                    color: '#36a2eb'
                  }
                },
                {
                  value: data.building3 || [92, 88, 75, 85, 90, 88],
                  name: '3号楼',
                  areaStyle: {
                    color: 'rgba(255, 206, 86, 0.2)'
                  },
                  lineStyle: {
                    color: '#ffce56'
                  }
                }
              ]
            }]
          };
          this.charts.buildingComparison.setOption(option);
        }
      });
    },

    initYearlyTrendChart() {
      // 获取年度趋势数据
      request.get("/admin/getYearlyTrend").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis',
              axisPointer: {
                type: 'cross'
              }
            },
            legend: {
              data: ['入住人数', '报修数量', '新增床位', '满意度']
            },
            xAxis: {
              type: 'category',
              boundaryGap: false,
              data: data.months
            },
            yAxis: [
              {
                type: 'value',
                name: '人数/数量',
                position: 'left'
              },
              {
                type: 'value',
                name: '满意度(%)',
                min: 0,
                max: 100,
                position: 'right'
              }
            ],
            series: [
              {
                name: '入住人数',
                type: 'line',
                smooth: true,
                lineStyle: {
                  width: 3
                },
                areaStyle: {
                  opacity: 0.3,
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(24, 144, 255, 0.3)' },
                    { offset: 1, color: 'rgba(24, 144, 255, 0.1)' }
                  ])
                },
                data: data.occupancy
              },
              {
                name: '报修数量',
                type: 'line',
                smooth: true,
                lineStyle: {
                  width: 3
                },
                data: data.repairs
              },
              {
                name: '新增床位',
                type: 'line',
                smooth: true,
                lineStyle: {
                  width: 3
                },
                data: data.beds
              },
              {
                name: '满意度',
                type: 'line',
                smooth: true,
                yAxisIndex: 1,
                lineStyle: {
                  width: 3,
                  color: '#722ed1'
                },
                data: data.satisfaction || [85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96]
              }
            ]
          };
          this.charts.yearlyTrend.setOption(option);
        }
      });
    },

    initRepairEfficiencyChart() {
      // 获取维修时效分析数据
      request.get("/admin/getRepairEfficiency").then(res => {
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
              data: ['0-24h', '24-48h', '48-72h', '72h+']
            },
            yAxis: {
              type: 'value',
              name: '数量'
            },
            series: [
              {
                name: '紧急维修',
                type: 'bar',
                stack: 'total',
                data: data.urgent || [30, 25, 10, 5],
                itemStyle: {
                  color: '#ff4d4f'
                }
              },
              {
                name: '普通维修',
                type: 'bar',
                stack: 'total',
                data: data.normal || [20, 30, 25, 15],
                itemStyle: {
                  color: '#1890ff'
                }
              }
            ]
          };
          this.charts.repairEfficiency.setOption(option);
        }
      });
    },

    initResourceOptimizationChart() {
      // 获取资源配置优化数据
      request.get("/admin/getResourceOptimization").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'item',
              formatter: '{b}: {c}% ({d}%)'
            },
            legend: {
              orient: 'horizontal',
              bottom: '10%'
            },
            series: [
              {
                name: '资源配置',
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
          this.charts.resourceOptimization.setOption(option);
        }
      });
    },

    initWarningSystemChart() {
      // 获取预警管理系统数据
      request.get("/admin/getWarningSystem").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis'
            },
            xAxis: {
              type: 'category',
              data: ['低风险', '中风险', '高风险', '紧急']
            },
            yAxis: {
              type: 'value',
              name: '预警数量'
            },
            series: [
              {
                name: '本月',
                type: 'bar',
                data: data.current || [20, 15, 5, 2],
                itemStyle: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#67c23a' },
                    { offset: 0.5, color: '#e6a23c' },
                    { offset: 1, color: '#f56c6c' }
                  ])
                }
              },
              {
                name: '上月',
                type: 'bar',
                data: data.last || [25, 20, 8, 3],
                itemStyle: {
                  color: '#909399'
                }
              }
            ]
          };
          this.charts.warningSystem.setOption(option);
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
  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.chart-card {
  height: 400px;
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

@media (max-width: 1200px) {
  .charts-container {
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  }
}

@media (max-width: 768px) {
  .charts-container {
    grid-template-columns: 1fr;
  }
}
</style>