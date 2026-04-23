// 模拟数据生成器

// 获取楼栋名称（模拟）
export function getBuildingNames() {
  return {
    code: '0',
    data: ['1号楼', '2号楼', '3号楼', '4号楼', '5号楼']
  }
}

// 获取各楼栋人数（模拟）
export function getEachBuildingStuNum(buildingCount) {
  return {
    code: '0',
    data: [120, 150, 130, 140, 110]
  }
}

// 获取各类型宿舍占比（模拟）
export function getRoomTypeDistribution() {
  return {
    code: '0',
    data: [
      { name: '单人间', value: 50 },
      { name: '双人间', value: 200 },
      { name: '四人间', value: 300 },
      { name: '六人间', value: 100 }
    ]
  }
}

// 获取月度报修趋势（模拟）
export function getMonthlyTrend() {
  return {
    code: '0',
    data: {
      months: ['1月', '2月', '3月', '4月', '5月', '6月'],
      counts: [120, 135, 125, 140, 155, 160]
    }
  }
}

// 获取楼层分布数据（模拟）
export function getFloorDistribution() {
  return {
    code: '0',
    data: {
      floors: ['1F', '2F', '3F', '4F', '5F'],
      totalRooms: [50, 60, 65, 70, 75],
      occupiedRooms: [45, 55, 60, 65, 70],
      emptyRooms: [5, 5, 5, 5, 5]
    }
  }
}

// 获取入住率数据（模拟）
export function getOccupancyRate() {
  return {
    code: '0',
    data: {
      buildings: ['1号楼', '2号楼', '3号楼', '4号楼', '5号楼'],
      rates: [85, 92, 78, 88, 83]
    }
  }
}

// 获取维修统计数据（模拟）
export function getRepairStats() {
  return {
    code: '0',
    data: [
      { name: '水电维修', value: 45 },
      { name: '家具维修', value: 23 },
      { name: '网络维修', value: 12 },
      { name: '其他维修', value: 8 }
    ]
  }
}

// 获取学生异动数据（模拟）
export function getStudentFlowData() {
  return {
    code: '0',
    data: {
      months: ['1月', '2月', '3月', '4月', '5月', '6月'],
      moveIn: [20, 25, 30, 28, 32, 35],
      moveOut: [15, 20, 18, 22, 20, 25],
      change: [5, 8, 10, 12, 15, 18]
    }
  }
}

// 获取报修类型数据（模拟）
export function getRepairTypeData() {
  return {
    code: '0',
    data: [
      { name: '水电故障', value: 35 },
      { name: '设施损坏', value: 28 },
      { name: '网络问题', value: 20 },
      { name: '其他', value: 17 }
    ]
  }
}

// 获取全校住宿数据（模拟）
export function getSchoolData() {
  return {
    code: '0',
    data: {
      buildings: ['1号楼', '2号楼', '3号楼', '4号楼', '5号楼'],
      totalStudents: [120, 150, 130, 140, 110],
      occupiedRooms: [120, 150, 130, 140, 110],
      emptyRooms: [20, 30, 40, 35, 25]
    }
  }
}

// 获取端侧对比数据（模拟）
export function getPlatformComparison() {
  return {
    code: '0',
    data: {
      student: [1200, 45, 85],
      dormManager: [50, 120, 90],
      admin: [20, 30, 95]
    }
  }
}

// 获取设备故障热力图数据（模拟）
export function getDeviceHeatmap() {
  return {
    code: '0',
    data: {
      floors: ['1F', '2F', '3F', '4F'],
      rooms: ['101', '102', '103', '104', '105'],
      heatmap: [
        [2, 3, 1, 0, 5],
        [1, 2, 0, 1, 3],
        [0, 1, 2, 1, 2],
        [3, 0, 0, 1, 1]
      ]
    }
  }
}

// 获取宿舍楼对比数据（模拟）
export function getBuildingComparison() {
  return {
    code: '0',
    data: {
      building1: [85, 90, 70, 88, 92, 85],
      building2: [78, 85, 82, 90, 87, 80],
      building3: [92, 88, 75, 85, 90, 88]
    }
  }
}

// 获取年度趋势数据（模拟）
export function getYearlyTrend() {
  return {
    code: '0',
    data: {
      months: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
      occupancy: [1200, 1250, 1300, 1280, 1350, 1400, 1380, 1450, 1500, 1550, 1600, 1650],
      repairs: [150, 160, 145, 170, 155, 180, 165, 190, 175, 200, 185, 210],
      beds: [100, 100, 100, 150, 150, 200, 200, 250, 250, 300, 300, 350]
    }
  }
}

// 获取维修时效分析（模拟）
export function getRepairEfficiency() {
  return {
    code: '0',
    data: {
      urgent: [30, 25, 10, 5],
      normal: [20, 30, 25, 15]
    }
  }
}

// 获取学生个人信息（模拟）
export function getStudentInfo() {
  return {
    code: '0',
    data: {
      studentId: '2021001001',
      name: '张三',
      roomNumber: '1栋101室',
      roomType: '四人间',
      preferredRoomType: '单人间',
      hasJoinedActivities: true
    }
  }
}

// 获取宿友信息（模拟）
export function getRoommatesInfo() {
  return {
    code: '0',
    data: {
      names: ['李四', '王五', '赵六'],
      scores: [85, 92, 78]
    }
  }
}

// 获取报修进度（模拟）
export function getMyRepairProgress() {
  return {
    code: '0',
    data: {
      pending: 2,
      processing: 1,
      completed: 5
    }
  }
}

// 获取空房推荐（模拟）
export function getEmptyRoomRecommend() {
  return {
    code: '0',
    data: [
      { name: '单人间', value: 10 },
      { name: '双人间', value: 20 },
      { name: '四人间', value: 30 }
    ]
  }
}

// 获取楼层活动（模拟）
export function getFloorActivity() {
  return {
    code: '0',
    data: {
      days: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      activities: [2, 3, 1, 4, 2, 5, 3],
      participants: [20, 35, 15, 45, 30, 60, 40]
    }
  }
}

// 获取个人趋势（模拟）
export function getPersonalTrend() {
  return {
    code: '0',
    data: {
      months: ['1月', '2月', '3月', '4月', '5月', '6月'],
      scores: [85, 88, 90, 87, 92, 95],
      discipline: [90, 88, 85, 88, 90, 92]
    }
  }
}

// 获取工作量（模拟）
export function getWorkload() {
  return {
    code: '0',
    data: {
      patrol: 70,
      repair: 85,
      visitor: 60,
      hygiene: 75,
      notice: 65
    }
  }
}

// 获取卫生评分（模拟）
export function getHygieneScores() {
  return {
    code: '0',
    data: {
      floors: ['1楼', '2楼', '3楼', '4楼', '5楼'],
      scores: [85, 88, 82, 90, 87]
    }
  }
}

// 获取设备预警（模拟）
export function getDeviceAlerts() {
  return {
    code: '0',
    data: {
      alerts: [5, 3, 8, 2, 6]
    }
  }
}

// 获取访客统计（模拟）
export function getVisitorStats() {
  return {
    code: '0',
    data: {
      times: ['00-04', '04-08', '08-12', '12-16', '16-20', '20-24'],
      counts: [2, 5, 20, 35, 45, 30]
    }
  }
}

// 获取资源配置优化（模拟）
export function getResourceOptimization() {
  return {
    code: '0',
    data: [
      { name: '人力配置', value: 35 },
      { name: '设备配置', value: 25 },
      { name: '空间配置', value: 20 },
      { name: '预算配置', value: 20 }
    ]
  }
}

// 获取预警管理系统（模拟）
export function getWarningSystem() {
  return {
    code: '0',
    data: {
      current: [20, 15, 5, 2],
      last: [25, 20, 8, 3]
    }
  }
}

// 获取管理员全局统计（模拟）
export function getGlobalStats() {
  return {
    code: '0',
    data: {
      totalStudents: 1500,
      totalDorms: 320,
      monthlyRepairs: 120,
      occupancyRate: 88.5
    }
  }
}

// 获取宿管统计数据（模拟）
export function getDormManagerStats() {
  return {
    code: '0',
    data: {
      buildingCount: 5,
      totalRooms: 320,
      pendingRepairs: 25,
      occupiedStudents: 1350
    }
  }
}