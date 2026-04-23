# 图表组件API接口说明

## 概述
本文档为宿舍管理系统图表组件提供的后端API接口规范。所有接口均基于RESTful风格，使用JSON格式进行数据交互。

## 响应格式
所有接口统一返回格式：
```json
{
  "code": "0",       // 0表示成功，非0表示失败
  "msg": "消息",      // 错误信息（可选）
  "data": {}        // 数据对象
}
```

## 学生端接口

### 1. 获取学生个人信息
- **接口路径**: `GET /stu/getStudentInfo`
- **功能描述**: 获取当前登录学生的基本信息
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "studentId": "2021001001",
    "name": "张三",
    "roomNumber": "1栋101室",
    "roomType": "四人间"
  }
}
```

### 2. 获取报修进度
- **接口路径**: `GET /repair/getMyRepairProgress`
- **功能描述**: 获取当前学生的报修进度统计
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "pending": 2,
    "processing": 1,
    "completed": 5
  }
}
```

### 3. 获取空房推荐
- **接口路径**: `GET /room/getEmptyRoomRecommend`
- **功能描述**: 获取适合该学生的空房推荐数据
- **响应数据**:
```json
{
  "code": "0",
  "data": [
    { "name": "单人间", "value": 10 },
    { "name": "双人间", "value": 20 },
    { "name": "四人间", "value": 30 }
  ]
}
```

## 宿管端接口

### 1. 获取入住率数据
- **接口路径**: `GET /building/getOccupancyRate`
- **功能描述**: 获取所有楼栋的入住率统计
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "buildings": ["1号楼", "2号楼", "3号楼"],
    "rates": [85, 92, 78]
  }
}
```

### 2. 获取维修统计数据
- **接口路径**: `GET /repair/getRepairStats`
- **功能描述**: 获取各类型维修的数量统计
- **响应数据**:
```json
{
  "code": "0",
  "data": [
    { "name": "水电维修", "value": 45 },
    { "name": "家具维修", "value": 23 },
    { "name": "网络维修", "value": 12 }
  ]
}
```

### 3. 获取学生异动数据
- **接口路径**: `GET /room/getStudentFlowData`
- **功能描述**: 获取学生入住、退宿、调换的月度统计数据
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "months": ["1月", "2月", "3月"],
    "moveIn": [20, 25, 30],
    "moveOut": [15, 20, 18],
    "change": [5, 8, 10]
  }
}
```

### 4. 获取报修类型数据
- **接口路径**: `GET /repair/getRepairTypeData`
- **功能描述**: 获取报修类型的分布数据
- **响应数据**:
```json
{
  "code": "0",
  "data": [
    { "name": "水电故障", "value": 35 },
    { "name": "设施损坏", "value": 28 },
    { "name": "其他", "value": 17 }
  ]
}
```

## 管理员端接口

### 1. 获取全校住宿数据
- **接口路径**: `GET /admin/getSchoolData`
- **功能描述**: 获取全校各楼栋的住宿数据
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "buildings": ["1号楼", "2号楼", "3号楼"],
    "totalStudents": [500, 600, 400],
    "occupiedRooms": [120, 150, 100],
    "emptyRooms": [20, 30, 40]
  }
}
```

### 2. 获取端侧对比数据
- **接口路径**: `GET /admin/getPlatformComparison`
- **功能描述**: 获取三个端侧的用户活跃度对比
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "student": [1200, 45, 85],
    "dormManager": [50, 120, 90],
    "admin": [20, 30, 95]
  }
}
```

### 3. 获取设备故障热力图
- **接口路径**: `GET /admin/getDeviceHeatmap`
- **功能描述**: 获取各楼层各房间的设备故障热力数据
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "floors": ["1F", "2F", "3F", "4F"],
    "rooms": ["101", "102", "103", "104", "105"],
    "heatmap": [
      [2, 3, 1, 0, 5],
      [1, 2, 0, 1, 3],
      [0, 1, 2, 1, 2],
      [3, 0, 0, 1, 1]
    ]
  }
}
```

### 4. 获取宿舍楼对比数据
- **接口路径**: `GET /admin/getBuildingComparison`
- **功能描述**: 获取各楼栋的综合指标雷达图数据
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "building1": [85, 90, 70, 88, 92],
    "building2": [78, 85, 82, 90, 87],
    "building3": [92, 88, 75, 85, 90]
  }
}
```

### 5. 获取年度趋势数据
- **接口路径**: `GET /admin/getYearlyTrend`
- **功能描述**: 获取年度各项指标的趋势数据
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "months": ["1月", "2月", "3月", "4月", "5月", "6月"],
    "occupancy": [1200, 1250, 1300, 1280, 1350, 1400],
    "repairs": [150, 160, 145, 170, 155, 180],
    "beds": [100, 100, 100, 150, 150, 200]
  }
}
```

### 6. 获取维修时效分析
- **接口路径**: `GET /admin/getRepairEfficiency`
- **功能描述**: 获取维修处理的时效分析数据
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "urgent": [30, 25, 10, 5],
    "normal": [20, 30, 25, 15]
  }
}
```

## 首页增强接口

### 1. 获取各类型宿舍分布
- **接口路径**: `GET /room/getRoomTypeDistribution`
- **功能描述**: 获取系统中各类型宿舍的分布情况
- **响应数据**:
```json
{
  "code": "0",
  "data": [
    { "name": "单人间", "value": 50 },
    { "name": "双人间", "value": 200 },
    { "name": "四人间", "value": 300 },
    { "name": "六人间", "value": 100 }
  ]
}
```

### 2. 获取月度报修趋势
- **接口路径**: `GET /repair/getMonthlyTrend`
- **功能描述**: 获取月度报修数量的趋势数据
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "months": ["1月", "2月", "3月", "4月", "5月", "6月"],
    "counts": [120, 135, 125, 140, 155, 160]
  }
}
```

### 3. 获取楼层分布数据
- **接口路径**: `GET /building/getFloorDistribution`
- **功能描述**: 获取各楼层的房间分布数据
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "floors": ["1F", "2F", "3F", "4F", "5F"],
    "totalRooms": [50, 60, 65, 70, 75],
    "occupiedRooms": [45, 55, 60, 65, 70],
    "emptyRooms": [5, 5, 5, 5, 5]
  }
}
```

## 宿管统计接口

### 1. 获取宿管统计数据
- **接口路径**: `GET /dormManager/getStats`
- **功能描述**: 获取宿管工作的核心统计指标
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "buildingCount": 3,
    "totalRooms": 320,
    "pendingRepairs": 25,
    "occupiedStudents": 950
  }
}
```

## 管理员统计接口

### 1. 获取管理员全局统计
- **接口路径**: `GET /admin/getGlobalStats`
- **功能描述**: 获取管理员视角的全局统计数据
- **响应数据**:
```json
{
  "code": "0",
  "data": {
    "totalStudents": 1500,
    "totalDorms": 320,
    "monthlyRepairs": 120,
    "occupancyRate": 88.5
  }
}
```

## 前端使用示例

```javascript
// 导入API
import { getStudentInfo, getMonthlyTrend } from '@/api/charts'

// 使用API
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
        this.chart.setOption({
          xAxis: {
            data: trendData.data.months
          },
          series: [{
            data: trendData.data.counts
          }]
        })
      }
    }
  }
}
```

## 注意事项

1. 所有接口都需要用户登录后才能访问
2. 接口返回的`code`为`0`表示成功，非`0`表示失败
3. 前端需要处理网络错误和异常情况
4. 数据更新需要实时性时，建议轮询或使用WebSocket