/*
 * @Description: 重新计算
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 15:23:23
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-10 15:26:54
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/salary'
import type * as SettlementType from '@/views/personnel/salary/settlement/types'

const useSettlementAgainDialog = () => {
  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closeSettlementDialog(emits) {
    emits('close')
  }

  /**
   * 允许发放Req
   *
   * @param {SettlementType.SettlementDialogForm} form
   * @param {*} emits
   */
  const requestSubmitSettlement = async (
    form: SettlementType.SettlementDialogForm,
    emits,
  ) => {
    await api.settlementAgain(form)
    ElMessage.success(`操作成功!`)
    emits('submit')
  }

  return {
    requestSubmitSettlement,
    closeSettlementDialog,
  }
}

export default useSettlementAgainDialog
