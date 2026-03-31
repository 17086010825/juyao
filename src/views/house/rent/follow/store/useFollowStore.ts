/*
 * @Description: 跟进记录函数
 * @Date: 2023-02-07 18:44:00
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-13 14:01:26
 * @FilePath: \juyao-business\src\views\house\rent\follow\store\useFollowStore.ts
 */
import { defineStore } from 'pinia'
import * as api from '@/api/house/rent/detail'
import { ElMessage, ElMessageBox } from 'element-plus'

export const useFollowStore = defineStore('rentFollow', () => {
  const defaultData = () => {
    return {
      villageName: '',
      codeDeal: '',
      followWay: '',
      followDate: [],
      userIds: [],
      deptIds: [],
      followUserId: '', //跟进人id
      deptId: '', //部门id
    }
  }
  const followState = reactive({
    loading: false,
    tableTotal: 0,
    page: {
      current: 1,
      size: 20,
    },
    listParams: defaultData(),
    tableData: [],
  })
  /* 获取跟进列表 */
  const getList = async () => {
    console.log('租赁')
    const res = await api.rentFollowList({ ...followState.listParams, ...followState.page })
    followState.tableData = res.data || []
    followState.tableTotal = res.total
  }
  /* 查询 */
  const onSearch = () => {
    followState.listParams.current = 1
    getList()
  }
  /* 重置 */
  const onReset = () => {
    followState.listParams = defaultData()
    getList()
  }
  /* 分页 */
  const sizeChange = (size) => {
    followState.page.size = size
    followState.page.current = 1
    getList()
  }
  const handleCurrentChange = (current) => {
    followState.page.current = current
    getList()
  }
  /* 获取跟进人id */
  watch(
    () => followState.listParams.userIds,
    (nVal) => {
      console.log('🚀 ~ file: useFollowStore.ts:63 ~ watch ~ nVal', nVal)
      const len = nVal.length
      followState.listParams.followUserId = len ? nVal[len - 1] : ''
    }
  )
  /* 获取跟进人部门id */
  watch(
    () => followState.listParams.deptIds,
    (nVal) => {
      console.log('🚀 ~ file: useFollowStore.ts:63 ~ watch ~ nVal', nVal)
      const len = nVal.length
      followState.listParams.deptId = len ? nVal[len - 1] : ''
    }
  )
  return {
    followState,
    sizeChange,
    handleCurrentChange,
    onSearch,
    onReset,
    getList,
  }
})
