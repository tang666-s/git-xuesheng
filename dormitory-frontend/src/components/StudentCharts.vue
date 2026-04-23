<template>
  <div class="charts-container">
    <!-- 个人住宿信息图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><User /></el-icon> 我的住宿信息</span>
        </div>
      </template>
      <div ref="personalInfoChart" class="chart"></div>
    </el-card>

    <!-- 宿友信息图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><UserFilled /></el-icon> 宿友信息</span>
        </div>
      </template>
      <div ref="roommatesChart" class="chart"></div>
    </el-card>

    <!-- 报修进度图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><Tools /></el-icon> 我的报修进度</span>
        </div>
      </template>
      <div ref="repairProgressChart" class="chart"></div>
    </el-card>

    <!-- 空房推荐图表 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><House /></el-icon> 空房推荐</span>
        </div>
      </template>
      <div ref="roomRecommendChart" class="chart"></div>
    </el-card>

    <!-- 楼层活动统计 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><Location /></el-icon> 楼层活动统计</span>
        </div>
      </template>
      <div ref="floorActivityChart" class="chart"></div>
    </el-card>

    <!-- 个人评分趋势 -->
    <el-card class="chart-card">
      <template #header>
        <div class="card-header">
          <span><el-icon><Star /></el-icon> 个人评分趋势</span>
        </div>
      </template>
      <div ref="personalTrendChart" class="chart"></div>
    </el-card>
  </div>
</template>

<script>
import * as echarts from 'echarts';
import request from "@/utils/request";

export default {
  name: "StudentCharts",
  data() {
    return {
      charts: {
        personalInfo: null,
        roommates: null,
        repairProgress: null,
        roomRecommend: null,
        floorActivity: null,
        personalTrend: null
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
        this.initPersonalInfoChart();
        this.initRoommatesChart();
        this.initRepairProgressChart();
        this.initRoomRecommendChart();
        this.initFloorActivityChart();
        this.initPersonalTrendChart();
      });
    },

    createChartInstances() {
      // 安全地创建图表实例
      if (this.$refs.personalInfoChart) {
        this.charts.personalInfo = echarts.init(this.$refs.personalInfoChart);
      }
      if (this.$refs.roommatesChart) {
        this.charts.roommates = echarts.init(this.$refs.roommatesChart);
      }
      if (this.$refs.repairProgressChart) {
        this.charts.repairProgress = echarts.init(this.$refs.repairProgressChart);
      }
      if (this.$refs.roomRecommendChart) {
        this.charts.roomRecommend = echarts.init(this.$refs.roomRecommendChart);
      }
      if (this.$refs.floorActivityChart) {
        this.charts.floorActivity = echarts.init(this.$refs.floorActivityChart);
      }
      if (this.$refs.personalTrendChart) {
        this.charts.personalTrend = echarts.init(this.$refs.personalTrendChart);
      }
    },

    initPersonalInfoChart() {
      // 获取个人信息数据
      request.get("/stu/getPersonalInfo").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'item'
            },
            legend: {
              orient: 'vertical',
              left: 'left'
            },
            series: [
              {
                name: '住宿信息',
                type: 'pie',
                radius: ['40%', '70%'],
                center: ['60%', '50%'],
                data: [
                  { value: 1, name: '当前宿舍', itemStyle: { color: '#1890ff' } },
                  { value: data.preferredRoomType ? 1 : 0, name: '偏好单间', itemStyle: { color: '#52c41a' } },
                  { value: data.hasJoinedActivities ? 1 : 0, name: '参与活动', itemStyle: { color: '#faad14' } }
                ],
                emphasis: {
                  itemStyle: {
                    shadowBlur: 10,
                    shadowOffsetX: 0,
                    shadowColor: 'rgba(0, 0, 0, 0.5)'
                  }
                },
                label: {
                  formatter: '{b}\n{c}间',
                  fontSize: 14
                }
              }
            ]
          };
          this.charts.personalInfo.setOption(option);
        }
      });
    },

    initRoommatesChart() {
      // 获取宿友信息
      request.get("/stu/getRoommatesInfo").then(res => {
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
              data: data.names || ['张三', '李四', '王五']
            },
            yAxis: {
              type: 'value',
              name: '活跃度'
            },
            series: [
              {
                name: '活跃度',
                type: 'bar',
                data: data.scores || [85, 92, 78],
                itemStyle: {
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: '#83bff6' },
                    { offset: 1, color: '#188df0' }
                  ])
                },
                barWidth: '30%'
              }
            ]
          };
          this.charts.roommates.setOption(option);
        }
      });
    },

    initRepairProgressChart() {
      // 获取报修进度数据
      request.get("/repair/getMyRepairProgress").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis',
              axisPointer: {
                type: 'shadow'
              }
            },
            grid: {
              left: '3%',
              right: '4%',
              bottom: '3%',
              containLabel: true
            },
            xAxis: {
              type: 'category',
              data: ['待处理', '处理中', '已完成']
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                name: '报修数量',
                type: 'bar',
                data: [
                  data.pending || 0,
                  data.processing || 0,
                  data.completed || 0
                ],
                itemStyle: {
                  color: function(params) {
                    const colors = ['#ff4d4f', '#faad14', '#52c41a'];
                    return colors[params.dataIndex];
                  }
                },
                barWidth: '40%'
              }
            ]
          };
          this.charts.repairProgress.setOption(option);
        }
      });
    },

    initRoomRecommendChart() {
      // 获取空房推荐数据
      request.get("/room/getEmptyRoomRecommend").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'item',
              formatter: '{b}: {c}间 ({d}%)'
            },
            legend: {
              orient: 'horizontal',
              bottom: '10%'
            },
            series: [
              {
                name: '空房类型',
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
                  formatter: '{b}\n{c}间',
                  fontSize: 14
                }
              }
            ]
          };
          this.charts.roomRecommend.setOption(option);
        }
      });
    },

    initFloorActivityChart() {
      // 获取楼层活动数据
      request.get("/stu/getFloorActivity").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis'
            },
            legend: {
              data: ['活动次数', '参与人数']
            },
            xAxis: {
              type: 'category',
              boundaryGap: false,
              data: data.days || ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
            },
            yAxis: {
              type: 'value'
            },
            series: [
              {
                name: '活动次数',
                type: 'line',
                smooth: true,
                data: data.activities || [2, 3, 1, 4, 2, 5, 3],
                lineStyle: {
                  color: '#1890ff'
                },
                areaStyle: {
                  opacity: 0.3,
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(24, 144, 255, 0.3)' },
                    { offset: 1, color: 'rgba(24, 144, 255, 0.1)' }
                  ])
                }
              },
              {
                name: '参与人数',
                type: 'line',
                smooth: true,
                data: data.participants || [20, 35, 15, 45, 30, 60, 40],
                lineStyle: {
                  color: '#52c41a'
                },
                areaStyle: {
                  opacity: 0.3,
                  color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(82, 196, 26, 0.3)' },
                    { offset: 1, color: 'rgba(82, 196, 26, 0.1)' }
                  ])
                }
              }
            ]
          };
          this.charts.floorActivity.setOption(option);
        }
      });
    },

    initPersonalTrendChart() {
      // 获取个人评分趋势
      request.get("/stu/getPersonalTrend").then(res => {
        if (res.code === '0') {
          const data = res.data;
          const option = {
            tooltip: {
              trigger: 'axis'
            },
            xAxis: {
              type: 'category',
              data: data.months || ['1月', '2月', '3月', '4月', '5月', '6月']
            },
            yAxis: {
              type: 'value',
              min: 0,
              max: 100,
              name: '评分'
            },
            series: [
              {
                name: '卫生评分',
                type: 'line',
                smooth: true,
                data: data.scores || [85, 88, 90, 87, 92, 95],
                lineStyle: {
                  color: '#1890ff'
                },
                symbol: 'circle',
                symbolSize: 8
              },
              {
                name: '纪律评分',
                type: 'line',
                smooth: true,
                data: data.discipline || [90, 88, 85, 88, 90, 92],
                lineStyle: {
                  color: '#52c41a'
                },
                symbol: 'circle',
                symbolSize: 8
              }
            ]
          };
          this.charts.personalTrend.setOption(option);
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