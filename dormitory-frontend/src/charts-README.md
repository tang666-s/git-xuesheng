# 宿舍管理系统图表组件使用说明

## 概述
宿舍管理系统已经升级为多端可视化展示，为学生端、宿管端和管理员端分别提供了专属的图表组件。每个端都有其独特的图表展示重点。

## 组件列表

### 1. EnhancedHomeCharts (首页增强图表)
- **文件位置**: `src/components/EnhancedHomeCharts.vue`
- **用途**: 系统首页的综合数据展示
- **特点**: 
  - 保留了原始的宿舍人数分布图（支持柱状图、折线图、饼图切换）
  - 新增宿舍类型占比、月度报修趋势、楼层分布图
  - 支持响应式布局

### 2. StudentCharts (学生端图表)
- **文件位置**: `src/components/StudentCharts.vue`
- **用途**: 学生个人数据可视化
- **图表包括**:
  - 我的住宿信息（饼图）
  - 宿友信息（柱状图）
  - 我的报修进度（柱状图）
  - 空房推荐（环形图）
  - 楼层活动统计（折线图）
  - 个人评分趋势（双折线图）

### 3. DormManagerCharts (宿管端图表)
- **文件位置**: `src/components/DormManagerCharts.vue`
- **用途**: 宿管工作数据可视化
- **图表包括**:
  - 宿舍入住率（渐变柱状图）
  - 维修统计（环形图）
  - 学生异动（堆叠柱状图）
  - 报修类型分布（柱状图）
  - 工作负荷分析（雷达图）
  - 宿舍卫生评分（评分柱状图）
  - 设备故障预警（阶梯折线图）
  - 访客统计（时间柱状图）

### 4. AdminCharts (管理员端图表)
- **文件位置**: `src/components/AdminCharts.vue`
- **用途**: 管理员全局数据可视化
- **图表包括**:
  - 全校住宿数据（多系列柱状图）
  - 端侧对比（堆叠柱状图）
  - 设备故障热力（热力图）
  - 宿舍楼综合评分（多雷达图）
  - 年度趋势分析（双Y轴折线图）
  - 维修时效分析（堆叠柱状图）
  - 资源配置优化（环形图）
  - 预警管理系统（分组柱状图）

## 路由配置

系统已经配置了三个专门的图表页面：

- `/student-charts` - 学生图表页
- `/dorm-manager-charts` - 宿管图表页  
- `/admin-charts` - 管理员图表页

## API接口

所有图表的API接口都定义在 `src/api/charts.js` 文件中。

### 使用示例

```javascript
import { getStudentInfo, getMonthlyTrend } from '@/api/charts'

export default {
  methods: {
    async fetchData() {
      // 获取学生信息
      const studentInfo = await getStudentInfo()
      if (studentInfo.code === '0') {
        // 处理数据
      }
      
      // 获取月度趋势
      const trendData = await getMonthlyTrend()
      if (trendData.code === '0') {
        // 更新图表
      }
    }
  }
}
```

## 模拟数据

为了测试图表显示，系统提供了模拟数据：

- 模拟数据文件: `src/utils/mockData.js`
- 模拟请求文件: `src/utils/mockRequest.js`

### 如何使用模拟数据

```javascript
import mockRequest from '@/utils/mockRequest'

// 替换真实的request
mockRequest.get("/building/getBuildingName").then(res => {
  // 处理数据
})
```

## 响应式设计

所有图表组件都支持响应式布局：

- 大屏幕：每行3-4个图表
- 中等屏幕：每行2-3个图表
- 小屏幕：每行1个图表

## 自定义配置

### 修改图表主题

```javascript
// 在初始化图表时指定主题
this.charts.chart = echarts.init(chartDom, 'dark')
```

### 调整图表尺寸

```javascript
// 手动调整图表大小
this.charts.chart.resize({
  width: 800,
  height: 400
})
```

## 常见问题

### 1. 图表不显示
- 检查DOM元素是否正确渲染
- 确保数据已经正确获取
- 检查ECharts是否正确加载

### 2. 图表尺寸异常
- 检查容器的高度设置
- 调整CSS样式
- 调用resize()方法

### 3. 数据格式错误
- 检查API返回的数据格式
- 查看mockData.js中的数据结构
- 确保后端数据符合预期格式

## 性能优化

- 图表组件使用懒加载
- 数据请求使用防抖处理
- 组件销毁时自动清理图表实例

## 后端对接

当后端接口完成后，只需要：

1. 将 `mockRequest.js` 的引用替换为真实的 `request.js`
2. 确保API返回的数据格式与mockData.js中的结构一致
3. 根据实际需求调整图表的配置选项

## 更新日志

- v1.0.0: 初始版本，创建四个主要图表组件
- 支持多端差异化展示
- 增强首页图表展示效果
- 完善API接口文档