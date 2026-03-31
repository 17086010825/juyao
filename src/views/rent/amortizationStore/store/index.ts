/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-28 09:55:58
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-02 15:46:22
 * @FilePath: \juyao-platform\src\views\rent\amortizationStore\store\index.ts
 * @Description: 摊销门店管理
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useTableColumns from '@/hook/useTableColumns'

import * as api from '@/api/shopRent'
import * as columnApi from '@/api/tableColumns'

export const useAmorStore = defineStore('amor', () => {
  const { columnList, initTableColumns } = useTableColumns()
  const TABLE_COLUMNS_TYPE = 'store_amortization'
  const val = () => {
    return {
      current: 1,
      closingTime: [],
      openingTime: [],
      storeManagerName: '',
      storeName: '',
      toExamine: null,
      contractCode: '',
    }
  }
  const amorState = reactive({
    permButtons: [],
    size: 20,
    total: 0,
    listQuery: val(),
    tableData: [],
    dialogType: -1,
    showDialog: false,
    showUpdateDialog: false,
    currentRow: {},
    loading: false,
    maxHeight: null,
    showButton: true,
    lazyTableData: [], // 当前层级渲染的数据
    asyncTableData: [], // 当前已经加载的数据
    shopDialog: false,
    changeShop: {},
    closeShopDialog: false,
    proportionDialog: false,
  })

  // 查询
  const getList = async () => {
    amorState.loading = true
    const res: any = await api.pageList({ ...amorState.listQuery, size: amorState.size })
    amorState.tableData = res.data
    amorState.total = res.total
    amorState.loading = false
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  /**
   * 更新列表配置项
   * @param {TableColumnsType[]} columnsList
   */
  const requestColumnsChange = async (columnsList: TableColumnsType[]) => {
    await columnApi.updateMenuColumns(TABLE_COLUMNS_TYPE, columnsList)
    ElMessage.success('操作成功!')
    initColumns()
    getList()
  }

  // 递归子节点
  const recursion = (data, id) => {
    if (data.storeLeasingAmortizationList && data.storeLeasingAmortizationList.length) {
      data.storeLeasingAmortizationList.forEach((ele) => {
        recursion(ele, id)
      })
    }
    if (id === data.id) {
      amorState.lazyTableData = data.storeLeasingAmortizationList
    }
  }

  // 加载下一级
  const loadNext = (data, id) => {
    if (data.hasChildren) {
      // 查找子级
      amorState.tableData.forEach((ele) => {
        recursion(ele, id)
      })
    }
  }

  // 异步加载子节点
  const loadFun = (tree, treeNode, resolve) => {
    amorState.lazyTableData = []
    amorState.asyncTableData.forEach((ele) => {
      loadNext(ele, tree.id)
    })
    amorState.lazyTableData.forEach((ele) => {
      if (ele.storeLeasingAmortizationList && ele.storeLeasingAmortizationList.length > 0) {
        ele.hasChildren = true
      }
    })
    setTimeout(() => {
      resolve(amorState.lazyTableData)
    }, 100)
  }

  // 调店
  const shopChange = (row) => {
    amorState.shopDialog = true
    amorState.changeShop = row
  }

  // 搜索
  const search = () => {
    amorState.listQuery.current = 1
    getList()
  }

  // 重置搜索条件
  const resetFun = () => {
    amorState.listQuery = val()
    getList()
  }

  // 删除
  const delFun = (id) => {
    ElMessageBox.confirm('确定要删除吗？', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning',
    }).then(() => {
      api.deleteById(id).then((res) => {
        ElMessage.success('删除成功')
        search()
      })
    })
  }

  // 时间转化
  const changeTime = (time) => {
    if (time) {
      const str = String(time)
      return `${str.slice(0, 4)}-${str.slice(4, 6)}-${str.slice(6, 8)}`
    } else {
      return '-'
    }
  }

  // 打开/关闭弹窗
  const dialogChange = (flag, type, row) => {
    if (!flag) {
      amorState.showDialog = flag
      amorState.showUpdateDialog = flag
      return
    }
    if (row) {
      amorState.currentRow = row
    }
    amorState.dialogType = type
    if ([0, 1, 2].includes(type)) {
      amorState.showDialog = flag
    }
    if ([3].includes(type)) {
      amorState.showUpdateDialog = flag
    }
  }

  // 闭店dialog，撤销闭店
  const openCloseShop = (row, type) => {
    const text = type ? '撤销闭店' : '闭店'
    ElMessageBox.confirm(`确认${text}?`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      if (type) {
        api.revocationClossShop(row.id).then((res) => {
          if (res.code === 200) {
            ElMessage.success(`${text}成功`)
            getList()
          }
        })
      } else {
        amorState.closeShopDialog = true
        amorState.changeShop = row
      }
    })
  }

  // 当前页change
  const handleCurrentChange = (current: number) => {
    amorState.listQuery.current = current
    getList()
  }
  const sizeChange = (size) => {
    amorState.size = size
    getList()
  }

  return {
    amorState,
    handleCurrentChange,
    search,
    resetFun,
    changeTime,
    getList,
    loadFun,
    delFun,
    dialogChange,
    openCloseShop,
    shopChange,
    columnList,
    requestColumnsChange,
    sizeChange,
    initColumns,
  }
})
