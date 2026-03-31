/*
 * @Description: 报备审核-注意事项 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-03 13:06:17
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-03 13:37:50
 */
import type { Ref } from 'vue'
import type * as NewHouseType from '@/views/house/newHouse/reportAcceptance/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/reportVerify/index'

const useReportAttentionDialog = () => {
  const reportAttentionDialog = reactive({})

  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closeReportAttentionDialog(emits) {
    emits('close')
  }

  /**
   * 报备审核-填写注意事项
   * @param {NewHouseType.ReportAttentionForm} form
   */
  const requestSaveReportAttention = async (form: NewHouseType.ReportAttentionForm, emits) => {
    await api.saveReportAttention(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    requestSaveReportAttention,
    closeReportAttentionDialog,
  }
}

export default useReportAttentionDialog
