/*
 * @Description: 楼盘字典纠错函数
 * @Date: 2023-02-09 19:48:28
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-07 10:31:38
 * @FilePath: \juyao-business\src\views\house\errorCorrection\store\useErrorStore.ts
 */

import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/house/otherApi'

export const useErrorStore = defineStore('errorCorrection', () => {
  const errorState = reactive({
    loading: false,
    tableData: [],
    total: 0,
    imageViewer: false,
  })
  const page = reactive({
    size: 20,
    current: 1,
  })
  const defaultData = () => {
    return {
      nameVillage: '',
      tungName: '',
      unitName: '',
      houseName: '',
      details: '',
      correctionTimeList: [],
    }
  }
  const searchParams = ref(defaultData())
  const dialogState = reactive({
    showAddDialog: false,
    dialogData: {},
    dialogType: '',
    detailDialog: false,
  })

  /* 获取列表 */
  const getList = async () => {
    const res = await api.houseErrorCorrectionsList({ ...page, ...searchParams.value })
    errorState.tableData = res.data || []
    errorState.total = res.total
  }

  /* 查询 */
  const onSearch = () => {
    page.current = 1
    getList()
  }

  /* 重置 */
  const onReset = () => {
    page.current = 1
    Object.assign(searchParams.value, defaultData())
    getList()
  }

  /* 删除 */
  const deleteClick = (row) => {
    console.log('🚀 ~ file: useErrorStore.ts:75 ~ deleteClick ~ row', row)
    ElMessageBox.confirm('确定删除？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      api.deleteErrorCorrections(row.id, row.version).then((res) => {
        ElMessage.success('删除成功')
        getList()
      })
    })
  }

  // FIXME: 弃用
  /* 新增 修改*/
  const onAddEdit = (type, row) => {
    dialogState.showAddDialog = true
    dialogState.dialogData = row
    dialogState.dialogType = type
  }

  /* 详情 */
  const detailClick = (row) => {
    console.log(row)
    dialogState.detailDialog = true
    dialogState.dialogData = row
  }

  /* 撤回 */
  const rejectClick = (row) => {
    ElMessageBox.confirm('确定撤回？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      api.recall(row.id, row.version).then((res) => {
        ElMessage.success('撤回成功')
        getList()
      })
    })
  }

  /* 分页 */
  const handleCurrentChange = (current) => {
    page.current = current
    getList()
  }
  const sizeChange = (size) => {
    page.current = 1
    page.size = size
    getList()
  }

  return {
    errorState,
    page,
    searchParams,
    handleCurrentChange,
    sizeChange,
    onReset,
    onSearch,
    getList,
    deleteClick,
    detailClick,
    rejectClick,
    onAddEdit,
    dialogState,
  }
})
