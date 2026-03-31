import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as Process from '@/views/backmanagement/config/process/type'
import { iDisEnable, iEnable, processListPage } from '@/api/process'
const initListQuery = () => ({
  current: 1,
  size: 10,
  configItemType: '', //审批项目大类
  configItemChildType: '', //审批项目小类
  configName: '',
  configStatus: null,
})
export const useList = defineStore('processList', () => {
  const state = reactive<Process.State>({
    list: [],
    total: 0,
    listQuery: initListQuery(),
  })
  const getList = async () => {
    const res = await processListPage(state.listQuery)
    state.list = res.data || []
    state.total = res.total || 0
  }
  const onSearch = async () => {
    state.listQuery.current = 1
    getList()
  }
  const currentChange = (data: number) => {
    state.listQuery.current = data
    getList()
  }
  const sizeChange = (data: number) => {
    state.listQuery.size = data
    getList()
  }
  const onReset = () => {
    state.listQuery = initListQuery()
  }

  const onEnable = async ({ id, version }) => {
    try {
      await ElMessageBox.confirm(`确定继续？`, {
        confirmButtonText: '确 定:',
        cancelButtonText: '取 消',
      })
      await iEnable(id, version)
      ElMessage.success('启用成功')
      onSearch()
    } catch {
      //1
    }
  }
  const onDisable = async ({ id, version }) => {
    try {
      await ElMessageBox.confirm(`确定继续？`, {
        confirmButtonText: '确 定',
        cancelButtonText: '取 消',
      })
      await iDisEnable(id, version)
      ElMessage.success('禁用成功')
      onSearch()
    } catch {
      //1
    }
  }
  return {
    ...toRefs(state),

    getList,
    onSearch,
    currentChange,
    sizeChange,
    onReset,
    onEnable,
    onDisable,
  }
})
