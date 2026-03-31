import * as api from "@/api/dataStatistics"
const useDepartment = () => {
  // 获取当前月份
  const getNowMonth = () => {
    const y = new Date().getFullYear()
    const m =
      new Date().getMonth() + 1 > 10
        ? new Date().getMonth() + 1
        : '0' + (new Date().getMonth() + 1)
    return y + '-' + m
  }

  const state = reactive({
    halfYear: {},//近半年业绩
    deptId: '',
    monthHalfYear: {},//根据月份搜索半年业绩
    month: getNowMonth(),//当前搜索月份
  })

  // 近半年业绩
  const getHalfYear = async (id) => {
    const res = await api.halfYearPerformance(id)
    state.halfYear = res.data
    // 计算总值
    state.halfYear.total = [0, 0, 0, 0, 0, 0]
    for (let i in state.halfYear) {
      if (i !== 'monthList' && i !== 'total') {
        state.halfYear.total[0] += state.halfYear[i][0]
        state.halfYear.total[1] += state.halfYear[i][1]
        state.halfYear.total[2] += state.halfYear[i][2]
        state.halfYear.total[3] += state.halfYear[i][3]
        state.halfYear.total[4] += state.halfYear[i][4]
        state.halfYear.total[5] += state.halfYear[i][5]
      }
    }
  }



  // 获取部门月份业绩数据
  const getMonthHalfYear = async (data) => {
    const res = await api.monthPerformance(data)
    state.monthHalfYear = res.data
  }
  // 获取月份
  const monthHandel = (month) => {
    state.month = month
    getMonthHalfYear({ deptId: state.deptId, date: month })
  }
  // 获取部门id
  const getDeptId = (id) => {
    state.deptId = id
    getHalfYear(id)
    getMonthHalfYear({ deptId: id, date: state.month })
  }
  return {
    state,
    getDeptId,
    getHalfYear,
    monthHandel,
    getNowMonth
  }
}
export default useDepartment