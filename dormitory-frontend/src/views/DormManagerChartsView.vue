<template>
  <el-card style="margin: 15px; min-height: calc(100vh - 80px)">
    <template #header>
      <div class="page-header">
        <h2>宿管数据可视化</h2>
      </div>
    </template>

    <!-- 核心指标卡片 -->
    <div class="info-cards">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="info-card">
            <div class="card-content">
              <div class="card-icon" style="background-color: #e6f7ff;">
                <el-icon><User /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">管辖楼栋</div>
                <div class="card-value">{{ stats.buildingCount || 0 }}</div>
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
                <div class="card-title">总房间数</div>
                <div class="card-value">{{ stats.totalRooms || 0 }}</div>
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
                <div class="card-title">待处理维修</div>
                <div class="card-value">{{ stats.pendingRepairs || 0 }}</div>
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
                <div class="card-title">在住学生</div>
                <div class="card-value">{{ stats.occupiedStudents || 0 }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 图表区域 -->
    <DormManagerCharts />
  </el-card>
</template>

<script>
import DormManagerCharts from "@/components/DormManagerCharts.vue";
import request from "@/utils/request";

export default {
  name: "DormManagerChartsView",
  components: {
    DormManagerCharts
  },
  data() {
    return {
      stats: {
        buildingCount: 0,
        totalRooms: 0,
        pendingRepairs: 0,
        occupiedStudents: 0
      }
    };
  },
  created() {
    this.getDormManagerStats();
  },
  methods: {
    async getDormManagerStats() {
      try {
        // 获取宿管统计信息
        request.get("/dormManager/getStats").then(res => {
          if (res.code === '0') {
            this.stats = res.data;
          }
        });
      } catch (error) {
        console.error('获取宿管统计信息失败:', error);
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