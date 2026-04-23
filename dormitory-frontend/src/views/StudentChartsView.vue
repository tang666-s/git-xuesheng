<template>
  <el-card style="margin: 15px; min-height: calc(100vh - 80px)">
    <template #header>
      <div class="page-header">
        <h2>学生数据可视化</h2>
      </div>
    </template>

    <!-- 个人信息卡片 -->
    <div class="info-cards">
      <el-row :gutter="20">
        <el-col :span="6">
          <el-card class="info-card">
            <div class="card-content">
              <div class="card-icon">
                <el-icon><User /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">学号</div>
                <div class="card-value">{{ studentInfo.studentId || '' }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="info-card">
            <div class="card-content">
              <div class="card-icon">
                <el-icon><Office /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">宿舍号</div>
                <div class="card-value">{{ studentInfo.roomNumber || '' }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="info-card">
            <div class="card-content">
              <div class="card-icon">
                <el-icon><UserFilled /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">姓名</div>
                <div class="card-value">{{ studentInfo.name || '' }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :span="6">
          <el-card class="info-card">
            <div class="card-content">
              <div class="card-icon">
                <el-icon><House /></el-icon>
              </div>
              <div class="card-info">
                <div class="card-title">宿舍类型</div>
                <div class="card-value">{{ studentInfo.roomType || '' }}</div>
              </div>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </div>

    <!-- 图表区域 -->
    <StudentCharts />
  </el-card>
</template>

<script>
import StudentCharts from "@/components/StudentCharts.vue";
import request from "@/utils/request";

export default {
  name: "StudentChartsView",
  components: {
    StudentCharts
  },
  data() {
    return {
      studentInfo: {
        studentId: '',
        name: '',
        roomNumber: '',
        roomType: ''
      }
    };
  },
  created() {
    this.getStudentInfo();
  },
  methods: {
    onLoaded() {
      // 页面加载完成后的回调
      console.log('StudentChartsView loaded');
    },
    async getStudentInfo() {
      try {
        // 假设有一个获取学生个人信息的接口
        request.get("/stu/getStudentInfo").then(res => {
          if (res.code === '0') {
            this.studentInfo = res.data;
          }
        });
      } catch (error) {
        console.error('获取学生信息失败:', error);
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
  background-color: #f0f9ff;
  border-radius: 50%;
  margin-right: 15px;
}

.card-icon .el-icon {
  font-size: 24px;
  color: #409eff;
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