import * as mockData from './mockData'

// 模拟请求函数
export function mockRequest(options) {
  return new Promise((resolve) => {
    // 模拟网络延迟
    setTimeout(() => {
      // 根据URL返回对应的模拟数据
      if (options.url === '/building/getBuildingName') {
        resolve(mockData.getBuildingNames())
      } else if (options.url.startsWith('/room/getEachBuildingStuNum')) {
        resolve(mockData.getEachBuildingStuNum(options.url.split('/').pop()))
      } else if (options.url === '/room/getRoomTypeDistribution') {
        resolve(mockData.getRoomTypeDistribution())
      } else if (options.url === '/repair/getMonthlyTrend') {
        resolve(mockData.getMonthlyTrend())
      } else if (options.url === '/building/getFloorDistribution') {
        resolve(mockData.getFloorDistribution())
      } else if (options.url === '/building/getOccupancyRate') {
        resolve(mockData.getOccupancyRate())
      } else if (options.url === '/repair/getRepairStats') {
        resolve(mockData.getRepairStats())
      } else if (options.url === '/room/getStudentFlowData') {
        resolve(mockData.getStudentFlowData())
      } else if (options.url === '/repair/getRepairTypeData') {
        resolve(mockData.getRepairTypeData())
      } else if (options.url === '/admin/getSchoolData') {
        resolve(mockData.getSchoolData())
      } else if (options.url === '/admin/getPlatformComparison') {
        resolve(mockData.getPlatformComparison())
      } else if (options.url === '/admin/getDeviceHeatmap') {
        resolve(mockData.getDeviceHeatmap())
      } else if (options.url === '/admin/getBuildingComparison') {
        resolve(mockData.getBuildingComparison())
      } else if (options.url === '/admin/getYearlyTrend') {
        resolve(mockData.getYearlyTrend())
      } else if (options.url === '/admin/getRepairEfficiency') {
        resolve(mockData.getRepairEfficiency())
      } else if (options.url === '/admin/getResourceOptimization') {
        resolve(mockData.getResourceOptimization())
      } else if (options.url === '/admin/getWarningSystem') {
        resolve(mockData.getWarningSystem())
      } else if (options.url === '/stu/getStudentInfo') {
        resolve(mockData.getStudentInfo())
      } else if (options.url === '/stu/getRoommatesInfo') {
        resolve(mockData.getRoommatesInfo())
      } else if (options.url === '/stu/getFloorActivity') {
        resolve(mockData.getFloorActivity())
      } else if (options.url === '/stu/getPersonalTrend') {
        resolve(mockData.getPersonalTrend())
      } else if (options.url === '/dormManager/getWorkload') {
        resolve(mockData.getWorkload())
      } else if (options.url === '/dormManager/getHygieneScores') {
        resolve(mockData.getHygieneScores())
      } else if (options.url === '/dormManager/getDeviceAlerts') {
        resolve(mockData.getDeviceAlerts())
      } else if (options.url === '/dormManager/getVisitorStats') {
        resolve(mockData.getVisitorStats())
      } else if (options.url === '/admin/getGlobalStats') {
        resolve(mockData.getGlobalStats())
      } else if (options.url === '/dormManager/getStats') {
        resolve(mockData.getDormManagerStats())
      } else if (options.url === '/repair/getMyRepairProgress') {
        resolve(mockData.getMyRepairProgress())
      } else if (options.url === '/room/getEmptyRoomRecommend') {
        resolve(mockData.getEmptyRoomRecommend())
      } else {
        // 默认返回错误
        resolve({
          code: '1',
          msg: '接口不存在',
          data: null
        })
      }
    }, 500) // 500ms延迟
  })
}