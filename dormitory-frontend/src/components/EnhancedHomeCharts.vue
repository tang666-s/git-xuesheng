<template>
  <div class="charts-container">
    <!-- 修改后的柱状图 - 宿舍人数分布 -->
    <el-card class="chart-card large-chart">
      <template #header>
        <div class="card-header">
          <span>宿舍人数分布</span>
          <el-select v-model="chartType" size="small" @change="updateChart" style="width: 120px;">
            <el-option label="柱状图" value="bar" />
            <el-option label="折线图" value="line" />
            <el-option label="饼图" value="pie" />
          </el-select>
        </div>
      </template>
      <div ref="buildingChart" class="chart"></div>
    </el-card>

    <!-- 新增：各类型宿舍占比 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span>各类型宿舍占比</span>
        </div>
      </template>
      <div ref="roomTypeChart" class="chart"></div>
    </el-card>

    <!-- 新增：月度报修趋势 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span>月度报修趋势</span>
        </div>
      </template>
      <div ref="monthlyTrendChart" class="chart"></div>
    </el-card>

    <!-- 新增：楼层分布图 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span>楼层分布图</span>
        </div>
      </template>
      <div ref="floorDistributionChart" class="chart"></div>
    </el-card>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import request from "@/utils/request";

export default {
  name: "EnhancedHomeCharts",
  data() {
    return {
      chartType: 'bar',
      charts: {
        building: null,
        roomType: null,
        monthlyTrend: null,
        floorDistribution: null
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
        this.initBuildingChart();
        this.initRoomTypeChart();
        this.initMonthlyTrendChart();
        this.initFloorDistributionChart();
      });
    },

    createChartInstances() {
      // 创建所有图表实例
      if (this.$refs.buildingChart) {
        this.charts.building = echarts.init(this.$refs.buildingChart);
      }
      if (this.$refs.roomTypeChart) {
        this.charts.roomType = echarts.init(this.$refs.roomTypeChart);
      }
      if (this.$refs.monthlyTrendChart) {
        this.charts.monthlyTrend = echarts.init(this.$refs.monthlyTrendChart);
      }
      if (this.$refs.floorDistributionChart) {
        this.charts.floorDistribution = echarts.init(this.$refs.floorDistributionChart);
      }
    },

    initBuildingChart() {
      // 获取宿舍人数分布数据
      request.get("/building/getBuildingName").then(res => {
        if (res.code === '0') {
          const buildingNames = res.data;

          // 获取各楼栋人数
          request.get("/room/getEachBuildingStuNum/" + buildingNames.length).then(result => {
            if (result.code === '0') {
              const studentCounts = result.data;

              const option = {
                tooltip: {
                  trigger: 'axis',
                  axisPointer: {
                    type: this.chartType === 'bar' ? 'shadow' : 'cross'
                  }
                },
                legend: {
                  data: ['学生人数']
                },
                grid: {
                  left: '3%',
                  right: '4%',
                  bottom: '3%',
                  containLabel: true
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
                    type: this.chartType,
                    data: studentCounts,
                    smooth: this.chartType === 'line',
                    itemStyle: {
                      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: '#83bff6' },
                        { offset: 0.5, color: '#188df0' },
                        { offset: 1, color: '#188df0' }
                      ])
                    },
                    emphasis: {
                      itemStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                          { offset: 0, color: '#2378f7' },
                          { offset: 0.7, color: '#2378f7' },
                          { offset: 1, color: '#83bff6' }
                        ])
                      }
                    }
                  }
                ]
              };

              if (this.chartType === 'pie') {
                option.series[0].radius = '50%';
                option.series[0].center = ['50%', '60%'];
                option.xAxis = undefined;
                option.yAxis = undefined;
                option.legend = {
                  orient: 'horizontal',
                  bottom: '10%'
                };
              }

              // 确保图表实例存在后再设置选项
              if (this.charts.building) {
                this.charts.building.setOption(option, true);
              }
            }
          });
        }
      });
    },

    initRoomTypeChart() {
      // 获取各类型宿舍占比
      request.get("/room/getRoomTypeDistribution").then(res => {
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

          if (this.charts.roomType) {
            this.charts.roomType.setOption(option);
          }
        }
      });
    },

    initMonthlyTrendChart() {
      // 获取月度报修趋势
      request.get("/repair/getMonthlyTrend").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis'
            },
            legend: {
              data: ['报修数量']
            },
            grid: {
              left: '3%',
              right: '4%',
              bottom: '3%',
              containLabel: true
            },
            xAxis: {
              type: 'category',
              boundaryGap: false,
              data: data.months
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                name: '报修数量',
                type: 'line',
                smooth: true,
                lineStyle: {
                  width: 3
                },
                areaStyle: {
                  opacity: 0.3
                },
                data: data.counts
              }
            ]
          };

          if (this.charts.monthlyTrend) {
            this.charts.monthlyTrend.setOption(option);
          }
        }
      });
    },

    initFloorDistributionChart() {
      // 获取楼层分布数据
      request.get("/building/getFloorDistribution").then(res => {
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
              data: ['总房间', '已入住', '空房']
            },
            grid: {
              left: '3%',
              right: '4%',
              bottom: '3%',
              containLabel: true
            },
            xAxis: {
              type: 'category',
              data: data.floors
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                name: '总房间',
                type: 'bar',
                stack: 'total',
                data: data.totalRooms,
                itemStyle: {
                  color: '#91cc75'
                }
              },
              {
                name: '已入住',
                type: 'bar',
                stack: 'total',
                data: data.occupiedRooms,
                itemStyle: {
                  color: '#5470c6'
                }
              },
              {
                name: '空房',
                type: 'bar',
                stack: 'total',
                data: data.emptyRooms,
                itemStyle: {
                  color: '#ee6666'
                }
              }
            ]
          };

          if (this.charts.floorDistribution) {
            this.charts.floorDistribution.setOption(option);
          }
        }
      });
    },

    updateChart() {
      this.initBuildingChart();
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
  beforeUnmount() {
    Object.values(this.charts).forEach(chart => {
      if (chart) {
        chart.dispose();
      }
    });
  },

  // 监听窗口大小变化
  mounted() {
    window.addEventListener('resize', this.resizeCharts);
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.resizeCharts);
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

.chart-card.large-chart {
  grid-column: span 2;
}

.chart-card .chart {
  height: calc(100% - 40px);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

@media (max-width: 1200px) {
  .charts-container {
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  }

  .chart-card.large-chart {
    grid-column: span 1;
  }
}

@media (max-width: 768px) {
  .charts-container {
    grid-template-columns: 1fr;
  }
}
</style>