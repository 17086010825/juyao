/*
 * @Description: 不予发放
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 13:26:10
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 16:59:45
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/salary'
import type * as PerformanceType from '@/views/personnel/salary/performance/types'

const usePerformanceRejectDialog = () => {
  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closePerformanceRejectDialog(emits) {
    emits('close')
  }

  /**
   * 不予发放Req
   *
   * @param {PerformanceType.NotGrantList} list
   * @param {*} emits
   */
  const requestSubmitReject = async (
    list: PerformanceType.NotGrantList[],
    emits,
  ) => {
    await api.rejectPerformance(list)
    ElMessage.success(`操作成功!`)
    emits('submit')
  }

  return {
    requestSubmitReject,
    closePerformanceRejectDialog,
  }
}

export default usePerformanceRejectDialog
