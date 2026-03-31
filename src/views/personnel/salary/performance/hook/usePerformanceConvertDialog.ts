/*
 * @Description: 工资互转
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 10:39:48
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 16:34:54
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/salary'
import type * as PerformanceType from '@/views/personnel/salary/performance/types'

const usePerformanceConvertDialog = () => {
  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closePerformanceConvertDialog(emits) {
    emits('close')
  }

  /**
   * 工资互转Req
   *
   * @param list
   * @param {*} emits
   */
  const requestSubmitConvert = async (list, emits) => {
    await api.convertPerformance(list)
    ElMessage.success(`操作成功!`)
    emits('submit')
  }

  return {
    requestSubmitConvert,
    closePerformanceConvertDialog,
  }
}

export default usePerformanceConvertDialog
