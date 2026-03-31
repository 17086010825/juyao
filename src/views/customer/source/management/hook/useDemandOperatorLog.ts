/*
 * @Description: Do not edit
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-15 08:55:16
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-15 09:59:00
 * @FilePath: \juyao-platform\src\views\customer\source\management\hook\useDemandOperatorLog.ts
 */
import type { Ref } from 'vue'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'
import type * as CustomerType from '@/views/customer/source/management/types'

const { initEnum, initCustomerEnum, enumMap } = useEnum()

const useDemandOperatorLog = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      businessId: null,
    }
  }

  const logState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.OperatorLog,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    logState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    logState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    logState.search.size = size
    getList()
  }

  /**
   * 关闭操作日志弹窗
   * @param {*} emits
   */
  function closeOperatorLogDialog(emits) {
    emits('close')
  }

  // 获取操作日志分页数据
  const getList = async () => {
    const res: any = await api.getCustomerDemandLogList(logState.search)
    logState.tableData = res.data || []
    logState.total = res.total || 0
  }

  return {
    logState,
    getList,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    closeOperatorLogDialog,
  }
}

export default useDemandOperatorLog
