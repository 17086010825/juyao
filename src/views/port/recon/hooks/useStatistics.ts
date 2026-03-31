/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-19 13:36:17
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-09 10:25:02
 * @FilePath: \juyao-platform\src\views\port\recon\hooks\useStatistics.ts
 * @Description: 统计函数
 */
import { verifyList } from '@/api/port'
import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()
const useStatistics = () => {
  const listSearch = reactive({
    deductionType: '',
    portBind: '',
    portName: '',
    portCode: '',
    portSupplier: '',
    queryDate: '',
    userName: '',
  })
  const listParams = reactive({
    size: 20,
    current: 1,
  })
  const state = reactive({
    listData: [],
    listLoading: false,
    listObj: {
      thisMonthBalance: 0,
      thisMonthConsume: 0,
      thisMonthRenew: 0,
    },
  })
  // 初始化
  const getList = () => {
    state.listLoading = true
    verifyList({ ...listParams, ...listSearch })
      .then((res) => {
        state.listLoading = false
        if (res.code === 200) {
          state.listData = res.data.statisDetaileds
          state.listObj = res.data
        }
      })
      .catch(() => {
        state.listLoading = false
      })
  }
  // 获取供应商
  const getPortSupplier = () => {
    initEnum()
  }

  // 查询
  const onSearch = () => {
    getList()
  }
  const onReset = () => {
    for (const key in listSearch) {
      if (Object.prototype.hasOwnProperty.call(listSearch, key)) {
        listSearch[key] = null
      }
    }
    getList()
  }
  return {
    listSearch,
    state,
    onSearch,
    onReset,
    getList,
    getPortSupplier,
    enumMap,
  }
}
export default useStatistics
