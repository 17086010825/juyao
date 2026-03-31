/*
 * @Description: 工资发放-导出全部
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-18 21:14:52
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 21:38:43
 */
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import * as api from '@/api/salary'
import type * as GrantType from '@/views/personnel/salary/grant/types'
import { downloadExcel } from '@/utils/utils'

const useExportWageDialog = (props, formState) => {
  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closeExportWageDialog(emits) {
    emits('close')
  }

  /**
   * 变更付款银行
   * @param {(FormInstance | undefined)} formEl
   * @param {*} emits
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        console.log('params::::', formState.checkedList)
        downloadExcel('wageGrantExport', '工资发放', formState.checkedList)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  const getWageGrantBatchNo = async () => {
    const res: any = await api.getWageGrantBatchNo()
    formState.batchNoList = res.data || []
  }

  /**
   * 初始化
   */
  const init = () => {
    getWageGrantBatchNo()
  }

  return {
    init,
    submitForm,
    closeExportWageDialog,
  }
}

export default useExportWageDialog
