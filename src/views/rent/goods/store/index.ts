/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-30 13:17:55
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-02 16:00:54
 * @FilePath: \juyao-platform\src\views\rent\decorationFee\goods\store\indx.ts
 * @Description: 物品摊销
 */

import { defineStore } from 'pinia'
import moment from 'moment'
import { generateDuration } from '@/utils/uuid'
import * as api from '@/api/shopRent'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import useTableColumns from '@/hook/useTableColumns'
import useEnum from '@/hook/useEnum'
import useJump from '@/hook/useJump'
import * as columnApi from '@/api/tableColumns'

export const useGoodsStore = defineStore('goods', () => {
  const router = useRouter()
  const { initEnum, enumMap } = useEnum()
  const { jumpQuery } = useJump()
  const { columnList, initTableColumns } = useTableColumns()
  const TABLE_COLUMNS_TYPE = 'store_expenses_amortization'
  const val = () => {
    return {
      current: 1,
      userIds: [],
      documentNo: '',
      houseAddress: '',
      deliveryDate: [],
      type: null,
      typeInter: 0,
      size: 20,
      durationBegin: [],
      materialName: '',
      depId: '',
    }
  }
  const goodsState = reactive({
    moment,
    maxHeight: 0,
    tableData: [],
    loading: false,
    showButton: true,
    listQuery: val(),
    total: 0,
    clearFlag: false,
    address: '',
    assressDialog: false,
    id: '',
    accountingOptions: generateDuration(),
    enums: {
      address: [],
    },
  })

  // 初始化数据
  const getList = async () => {
    const res = await api.storeItemsAmortizationPage(goodsState.listQuery)
    goodsState.tableData = res.data
    goodsState.total = res.total
  }

  // 获取column
  const getInitColumn = () => {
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

  // 切换摊销状态
  const onStatusChange = (type) => {
    const typeInter = goodsState.listQuery.typeInter
    goodsState.listQuery.type = typeInter === 0 ? null : typeInter
    getList()
  }

  // 跳转详情
  const toDetails = (row) => {
    // views/rent/good/detail.vue
    jumpQuery('goodsDetail', {
      id: row.groupingId,
      code: row.documentNo,
      contractCode: row.contractCode,
      materialCode: row.materialCode,
    })
  }
  // 修改地址
  const onUpdateAddress = (details) => {
    goodsState.assressDialog = true
    goodsState.id = details.id
  }

  // 查询
  const onSearch = () => {
    goodsState.listQuery.current = 1
    getList()
  }
  // 重置搜索条件
  const resetFun = () => {
    goodsState.listQuery = val()
    goodsState.clearFlag = true
    nextTick(() => {
      goodsState.clearFlag = false
    })
    getList()
  }

  // 分页
  const handleCurrentChange = (e) => {
    goodsState.listQuery.current = e
    getList()
  }
  const sizeChange = (size) => {
    goodsState.listQuery.size = size
    getList()
  }

  watch(
    () => goodsState.listQuery.userIds,
    (nVal) => {
      if (nVal) {
        const len = nVal.length
        goodsState.listQuery.depId = nVal[len - 1]
      }
    }
  )

  return {
    goodsState,
    onSearch,
    resetFun,
    toDetails,
    onUpdateAddress,
    getList,
    handleCurrentChange,
    columnList,
    getInitColumn,
    requestColumnsChange,
    sizeChange,
    initEnum,
    enumMap,
    onStatusChange,
  }
})
