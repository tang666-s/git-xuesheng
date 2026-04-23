import request from '@/utils/request'

// ==================== 学生端接口 ====================

// 获取学生个人信息
export function getStudentInfo() {
  return request({
    url: '/stu/getStudentInfo',
    method: 'get'
  })
}

// 获取宿友信息
export function getRoommatesInfo() {
  return request({
    url: '/stu/getRoommatesInfo',
    method: 'get'
  })
}

// 获取楼层活动数据
export function getFloorActivity() {
  return request({
    url: '/stu/getFloorActivity',
    method: 'get'
  })
}

// 获取个人趋势数据
export function getPersonalTrend() {
  return request({
    url: '/stu/getPersonalTrend',
    method: 'get'
  })
}

// 获取报修进度数据
export function getMyRepairProgress() {
  return request({
    url: '/repair/getMyRepairProgress',
    method: 'get'
  })
}

// 获取空房推荐数据
export function getEmptyRoomRecommend() {
  return request({
    url: '/room/getEmptyRoomRecommend',
    method: 'get'
  })
}

// 获取宿管工作量
export function getWorkload() {
  return request({
    url: '/dormManager/getWorkload',
    method: 'get'
  })
}

// 获取卫生评分数据
export function getHygieneScores() {
  return request({
    url: '/dormManager/getHygieneScores',
    method: 'get'
  })
}

// 获取设备预警数据
export function getDeviceAlerts() {
  return request({
    url: '/dormManager/getDeviceAlerts',
    method: 'get'
  })
}

// 获取访客统计数据
export function getVisitorStats() {
  return request({
    url: '/dormManager/getVisitorStats',
    method: 'get'
  })
}

// ==================== 宿管端接口 ====================

// 获取入住率数据
export function getOccupancyRate() {
  return request({
    url: '/building/getOccupancyRate',
    method: 'get'
  })
}

// 获取维修统计数据
export function getRepairStats() {
  return request({
    url: '/repair/getRepairStats',
    method: 'get'
  })
}

// 获取学生异动数据
export function getStudentFlowData() {
  return request({
    url: '/room/getStudentFlowData',
    method: 'get'
  })
}

// 获取报修类型数据
export function getRepairTypeData() {
  return request({
    url: '/repair/getRepairTypeData',
    method: 'get'
  })
}

// ==================== 管理员端接口 ====================

// 获取全校住宿数据
export function getSchoolData() {
  return request({
    url: '/admin/getSchoolData',
    method: 'get'
  })
}

// 获取端侧对比数据
export function getPlatformComparison() {
  return request({
    url: '/admin/getPlatformComparison',
    method: 'get'
  })
}

// 获取设备故障热力图数据
export function getDeviceHeatmap() {
  return request({
    url: '/admin/getDeviceHeatmap',
    method: 'get'
  })
}

// 获取宿舍楼对比数据
export function getBuildingComparison() {
  return request({
    url: '/admin/getBuildingComparison',
    method: 'get'
  })
}

// 获取年度趋势数据
export function getYearlyTrend() {
  return request({
    url: '/admin/getYearlyTrend',
    method: 'get'
  })
}

// 获取维修时效分析数据
export function getRepairEfficiency() {
  return request({
    url: '/admin/getRepairEfficiency',
    method: 'get'
  })
}

// 获取资源配置优化数据
export function getResourceOptimization() {
  return request({
    url: '/admin/getResourceOptimization',
    method: 'get'
  })
}

// 获取预警管理系统数据
export function getWarningSystem() {
  return request({
    url: '/admin/getWarningSystem',
    method: 'get'
  })
}

// ==================== 首页增强接口 ====================

// 获取各类型宿舍分布
export function getRoomTypeDistribution() {
  return request({
    url: '/room/getRoomTypeDistribution',
    method: 'get'
  })
}

// 获取月度报修趋势
export function getMonthlyTrend() {
  return request({
    url: '/repair/getMonthlyTrend',
    method: 'get'
  })
}

// 获取楼层分布数据
export function getFloorDistribution() {
  return request({
    url: '/building/getFloorDistribution',
    method: 'get'
  })
}

// ==================== 宿管统计接口 ====================

// 获取宿管统计数据
export function getDormManagerStats() {
  return request({
    url: '/dormManager/getStats',
    method: 'get'
  })
}

// ==================== 管理员统计接口 ====================

// 获取管理员全局统计
export function getGlobalStats() {
  return request({
    url: '/admin/getGlobalStats',
    method: 'get'
  })
}