/*
 * @Description: 允许发放
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 13:12:21
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-10 13:15:17
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/salary'
import type * as PerformanceType from '@/views/personnel/salary/performance/types'

const usePerformanceGrantDialog = () => {
  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closePerformanceGrantDialog(emits) {
    emits('close')
  }

  /**
   * 允许发放Req
   *
   * @param {PerformanceType.GrantList} form
   * @param {*} emits
   */
  const requestSubmitGrant = async (
    list: PerformanceType.GrantList[],
    emits,
  ) => {
    await api.grantPerformance(list)
    ElMessage.success(`操作成功!`)
    emits('submit')
  }

  return {
    requestSubmitGrant,
    closePerformanceGrantDialog,
  }
}

export default usePerformanceGrantDialog
