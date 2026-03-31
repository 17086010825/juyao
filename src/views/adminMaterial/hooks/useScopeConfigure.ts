/*
 * @Description: 工程人工配置
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-07 13:44:35
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-07 15:38:55
 */
import { computed, reactive } from 'vue'
import { getWorkerTree, workerConfigurationList } from '@/api/renovation'
import { getHexAuth } from '@/utils/material/utils'

export function useScopeConfigure() {
  const state = reactive({
    isFolded: false, // 折叠
    listQuery: {
      pid: '',
      name: '',
      current: 1,
      size: 10,
    },
    tableData: [],
    total: 0,
    treeData: {} as any, // 左侧树
    treeChecked: {} as any, // 当前选中左侧树数据
    wrapId: '',
    unWrapId: '',
    maxHeight: null,
    activeTab: '0',
    searchEnum: {
      name: '名称',
      brand: '品牌',
      contacts: '联系人',
    },
    workerCostDialog: false,
    workerTreeDialog: false,
    workerTreeStatusDialog: false,
    dialogType: '',
    dialogData: {},
  })

  const treeList = computed(() => state.treeData.list || [])
  const includeUnable = computed(() => ((state.treeChecked || [])[0] || {}).flagValid === 0)
  const excludeUnable = computed(() => ((state.treeChecked || [])[1] || {}).flagValid === 0)

  async function getList() {
    const res = await workerConfigurationList(state.listQuery)
    if (res.code === 200) {
      state.tableData = res.data || []
    }
  }
  async function initTree() {
    const res = await getWorkerTree()
    if (res.code === 200) {
      const data = res.data || {}
      // 默认选中第一条作为展示数据
      if (!state.listQuery.pid && data.list && data.list.length > 0) {
        const defaultObj = data.list[0] || {}
        state.treeChecked = defaultObj
        const subordinateList = defaultObj.subordinateList || []
        state.listQuery.pid = (subordinateList[0] || {}).id
      }
      state.treeData = data
    }
  }
  function onTreeClick(record: any = {}) {
    state.treeChecked = record
    const subordinateList = record.subordinateList || []
    state.listQuery.pid = (subordinateList[state.activeTab] || {}).id
  }
  function editTree(type, row = {}) {
    state.dialogType = type
    state.dialogData = row
    state.workerTreeDialog = true
  }
  function changeTreeStatus(row = {}) {
    state.dialogType = 'edit-tree-status'
    state.dialogData = row
    state.workerTreeStatusDialog = true
  }
  function editWorkerCost(type, row = {}) {
    state.dialogType = type
    state.dialogData = row
    state.workerCostDialog = true
  }
  async function changeWorkerStatus(row = {}) {
    return null
  }
  function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
    // 单位列 合并
    if (columnIndex === 1) {
      if (rowIndex % 2 === 0) {
        return {
          rowspan: 2,
          colspan: 1,
        }
      } else {
        return {
          rowspan: 0,
          colspan: 0,
        }
      }
    }

    // 状态列 合并
    if (columnIndex === 5) {
      if (rowIndex % 2 === 0) {
        return {
          rowspan: 2,
          colspan: 1,
        }
      } else {
        return {
          rowspan: 0,
          colspan: 0,
        }
      }
    }

    // 操作列 合并
    if (columnIndex === 6) {
      if (rowIndex % 2 === 0) {
        return {
          rowspan: 2,
          colspan: 1,
        }
      } else {
        return {
          rowspan: 0,
          colspan: 0,
        }
      }
    }
  }
  function onReset() {
    state.listQuery = {
      pid: '',
      name: '',
      current: 1,
      size: 10,
    }
  }
  function pageChange(page) {
    state.listQuery.current = page
    getList()
  }
  function sizeChange(size) {
    state.listQuery.size = size
    getList()
  }

  function validateAuth(type, auth) {
    return getHexAuth(type, auth)
  }
  initTree()
  return {
    state,
    treeList,
    includeUnable,
    excludeUnable,

    getList,
    initTree,
    onTreeClick,
    editTree,
    changeTreeStatus,
    editWorkerCost,
    changeWorkerStatus,
    objectSpanMethod,
    onReset,
    pageChange,
    sizeChange,
    validateAuth,
  }
}
