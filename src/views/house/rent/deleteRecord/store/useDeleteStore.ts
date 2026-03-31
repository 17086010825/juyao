/*
 * @Description: 删除记录
 * @Date: 2023-03-02 08:18:24
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-13 09:25:44
 * @FilePath: \juyao-business\src\views\house\rent\deleteRecord\store\useDeleteStore.ts
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { deleteHouseRecord } from '@/api/house/rent/detail'
import { Console } from 'console'

export const useDeleteStore = defineStore('deleteRecord', () => {
  const defaultData = () => {
    return {
      houseType: '',
      villageName: '',
      codeDeal: '',
      deleteDateList: [], //删除时间数组
      userId: [], //维护人id数组
      accendantUserId: '', //维护人id
      deleteId: [], //删除人id数组
      deleteUserId: '', //删除人id
    }
  }
  const deleteState = reactive({
    loading: false,
    total: 0,
    tableData: [],
  })
  const page = reactive({
    size: 20,
    current: 1,
  })
  const searchParams = reactive(defaultData())

  /* 获取列表 */
  const getList = async () => {
    console.log('租赁')
    const res = await deleteHouseRecord({ ...page, ...searchParams })
    deleteState.tableData = res.data || []
    deleteState.total = res.total
  }

  /* 查询 */
  const onSearch = () => {
    page.current = 1
    getList()
  }

  /* 重置 */
  const onReset = () => {
    Object.assign(searchParams, defaultData())
    getList()
  }

  /* 分页 */
  const handleCurrentChange = (current) => {
    page.current = current
    getList()
  }
  const sizeChange = (size) => {
    page.size = size
    page.current = 1
    getList()
  }

  // 获取房源标签
  const getTag = (str) => {
    const arr = str.split(',')
    return arr
  }

  // 监听维护人
  watch(
    () => searchParams.userId,
    (nVal) => {
      const len = nVal.length
      searchParams.accendantUserId = nVal[len - 1]
    }
  )
  // 监听删除人
  watch(
    () => searchParams.deleteId,
    (nVal) => {
      const len = nVal.length
      searchParams.deleteUserId = nVal[len - 1]
    }
  )
  return {
    deleteState,
    page,
    handleCurrentChange,
    sizeChange,
    searchParams,
    onSearch,
    onReset,
    getList,
    getTag
  }
})
