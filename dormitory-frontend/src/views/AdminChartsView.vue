<template>
  <el-card style="margin: 15px; min-height: calc(100vh - 80px)">
    <template #header>
      <div class="page-header">
        <h2>管理员数据可视化</h2>
      </div>
    </template>

    <!-- 全局统计卡片 -->
    <div class="info-cards">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="info-card">
            <div class="card-content">
              <div class="card-icon" style="background-color: #f0f9ff;">
                <el-icon><User /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">学生总数</div>
                <div class="card-value">{{ stats.totalStudents || 0 }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="info-card">
            <div class="card-content">
              <div class="card-icon" style="background-color: #f6ffed;">
                <el-icon><House /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">宿舍总数</div>
                <div class="card-value">{{ stats.totalDorms || 0 }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="info-card">
            <div class="card-content">
              <div class="card-icon" style="background-color: #fff7e6;">
                <el-icon><Tools /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">本月维修</div>
                <div class="card-value">{{ stats.monthlyRepairs || 0 }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="info-card">
            <div class="card-content">
              <div class="card-icon" style="background-color: #f9f0ff;">
                <el-icon><UserFilled /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">入住率</div>
                <div class="card-value">{{ stats.occupancyRate || 0 }}%</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 图表区域 -->
    <AdminCharts />
  </el-card>
</template>

<script>
import AdminCharts from "@/components/AdminCharts.vue";
import request from "@/utils/request";

export default {
  name: "AdminChartsView",
  components: {
    AdminCharts
  },
  data() {
    return {
      stats: {
        totalStudents: 0,
        totalDorms: 0,
        monthlyRepairs: 0,
        occupancyRate: 0
      }
    };
  },
  created() {
    this.getAdminStats();
  },
  methods: {
    async getAdminStats() {
      try {
        // 获取管理员全局统计
        request.get("/admin/getGlobalStats").then(res => {
          if (res.code === '0') {
            this.stats = res.data;
          }
        });
      } catch (error) {
        console.error('获取管理员统计信息失败:', error);
      }
    }
  }
};
</script>

<style scoped>
.page-header {
  margin-bottom: 20px;
}

.page-header h2 {
  margin: 0;
  color: #303133;
}

.info-cards {
  margin-bottom: 20px;
}

.info-card {
  height: 100px;
}

.card-content {
  display: flex;
  align-items: center;
  height: 100%;
}

.card-icon {
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  margin-right: 15px;
}

.card-icon .el-icon {
  font-size: 24px;
}

.card-icon[style*="background-color"] .el-icon {
  color: #1890ff;
}

.card-info {
  flex: 1;
}

.card-title {
  font-size: 14px;
  color: #909399;
  margin-bottom: 5px;
}

.card-value {
  font-size: 18px;
  font-weight: bold;
  color: #303133;
}
</style>