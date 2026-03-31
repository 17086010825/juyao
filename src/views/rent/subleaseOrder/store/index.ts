import { detailList } from './../../../../api/port'
/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 13:42:44
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-22 08:58:07
 * @FilePath: \juyao-business\src\views\rent\subleaseOrder\store\index.ts
 * @Description: 门店分租合同
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/shopRent'
import useJump from '@/hook/useJump'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import * as columnApi from '@/api/tableColumns'

export const subleaseOrderStore = defineStore('order', () => {
  const { initEnum, enumMap } = useEnum()
  const { jumpQuery } = useJump()
  const { columnList, initTableColumns } = useTableColumns()
  const TABLE_COLUMNS_TYPE = 'store_sublet_leasing'
  const searchVau = () => {
    return {
      atelephone: '', // 	甲方联系电话
      contractCode: '', // 		合同编号
      firstParty: '', // 	甲方姓名
      signingDates: [], // 	合同签订日期(可修改)
      current: 1,
      userIds: [],
      store: '',
      depId: '',
      depParentId: '',
      qStartDate: '',
      qEndDate: '',
      lStartDate: '',
      lEndDate: '',
      toExamine: 0,
      toExamineInter: 2,
      btelephone: '',
      partyB: '',
    }
  }

  const orderState = reactive({
    tableData: [],
    showButton: true,
    showDialog: false,
    tableLoading: false,
    dialogType: '',
    updateId: '',
    currentCheckStatus: -1,
    total: 0,
    listQuery: searchVau(),
    size: 20,
    permButtons: [],
    deptFlag: false,
    rent: false,
  })

  // 获取数据
  const getList = () => {
    orderState.tableLoading = true
    const toExamineInter = orderState.listQuery.toExamineInter
    orderState.listQuery.toExamine =
      toExamineInter === 2 ? null : toExamineInter
    api
      .storeSubletLeasingPage({
        ...orderState.listQuery,
        size: orderState.size,
      })
      .then((res) => {
        if (res.code === 200) {
          orderState.tableData = res.data
          orderState.total = res.total
        }
      })
      .finally(() => {
        orderState.tableLoading = false
      })
  }
  // 初始化列表
  const getInit = () => {
    initEnum()
    initTableColumns(TABLE_COLUMNS_TYPE)
  }
  /**
   * 更新列表配置项
   * @param {TableColumnsType[]} columnsList
   */
  const requestColumnsChange = async (columnsList: TableColumnsType[]) => {
    await columnApi.updateMenuColumns(TABLE_COLUMNS_TYPE, columnsList)
    ElMessage.success('操作成功!')
    initTableColumns(TABLE_COLUMNS_TYPE)
    getList()
  }

  // 审核状态切换
  const checkStatusChange = (status) => {
    orderState.currentCheckStatus = status
    orderState.listQuery.toExamine = status
    if (orderState.listQuery.toExamine === -1) {
      orderState.listQuery.toExamine = ''
    }
    getList()
  }

  // 条件搜索
  const search = () => {
    orderState.listQuery.current = 1
    getList()
  }
  // 部门选择
  const onChecked = (e) => {
    console.log(e)
    orderState.listQuery.depId = e.depId
    orderState.listQuery.depParentId = e.depParentId
  }

  // 重置搜索条件
  const resetFun = () => {
    orderState.listQuery = searchVau()
    // orderState.listQuery.deptIdList = []
    if (orderState.currentCheckStatus !== -1) {
      orderState.listQuery.toExamine = orderState.currentCheckStatus
    }
    orderState.deptFlag = true
    nextTick(() => {
      orderState.deptFlag = false
    })
    getList()
  }

  // 打开新增，修改弹窗
  const openDialog = (type, row) => {
    orderState.dialogType = type
    orderState.rent = true
    if (row) {
      orderState.updateId = row.id
    }
  }

  // 删除
  const deleteHandler = (row) => {
    ElMessageBox.confirm('确定删除?', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning',
    }).then((res) => {
      api.storeSubletLeasingDel(row.id, row.version).then(({ code }) => {
        if (code === 200) {
          ElMessage.success('删除成功')
        }
        getList()
      })
    })
  }

  // 审核
  const checkHandler = (row) => {
    ElMessageBox.confirm('确定执行该操作？', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then((res) => {
      api.updateSubToExamine(row.id).then((re) => {
        if (re.code === 200) {
          ElMessage.success('审核成功')
          getList()
        }
      })
    })
  }

  // 跳转详情页
  const toDetail = (row) => {
    // views/rent/subleaseOrder/detail.vue
    jumpQuery('subleaseOrderDetail', {
      id: row.id,
      code: row.contractCode,
      storeId: row.storeId,
    })
  }

  // 分页查询
  const handleCurrentChange = (current: number) => {
    orderState.listQuery.current = current
    getList()
  }

  watch(
    () => orderState.listQuery.userIds,
    (newV) => {
      if (newV && newV.length > 0) {
        const len = newV.length
        orderState.listQuery.depParentId = newV[len - 2]
        orderState.listQuery.depId = newV[len - 1]
      }
    },
    { deep: true },
  )

  return {
    orderState,
    handleCurrentChange,
    search,
    resetFun,
    checkStatusChange,
    toDetail,
    getList,
    onChecked,
    openDialog,
    deleteHandler,
    checkHandler,
    getInit,
    enumMap,
    columnList,
    requestColumnsChange,
  }
})
