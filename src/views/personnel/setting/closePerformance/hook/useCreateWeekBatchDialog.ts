/*
 * @Description: 结算周期-创建周期批次
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-28 16:24:08
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-17 13:27:46
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import type * as CycleType from '@/views/personnel/setting/closePerformance/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'

const useCreateWeekBatchDialog = (
  props,
  formState: CycleType.CreateWeekBatchForm,
) => {
  /**
   * 关闭dialog
   * @param {*} emits
   */
  const closeDialog = (emits) => {
    emits('close')
  }

  /**
   * 创建周期批次
   * @param {CycleType.CreateWeekBatchForm} form
   * @param {*} emits
   */
  const requestSave = async (form: CycleType.CreateWeekBatchForm, emits) => {
    console.log('🚀 ~ file: useCreateWeekBatchDialog.ts:32 ~ form:', form)
    await api.createCloseWeekBatch(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 更新-创建周期批次截止日期
   * @param {CycleType.CreateWeekBatchForm} form
   * @param {*} emits
   */
  const requestUpdate = async (form: CycleType.CreateWeekBatchForm, emits) => {
    await api.updateCloseWeekBatch(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 修改截止日期
   * @param {(FormInstance | undefined)} formEl
   * @param {*} emits
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        console.log('params::::', formState)
        const fetchFn = props.type === 'add' ? requestSave : requestUpdate
        fetchFn(formState, emits)
      }
    })
  }

  /**
   * 获取周期批次起始日期
   */
  const getBatchDate = async () => {
    const res: any = await api.getCloseWeekBatchDate()
    const data = res.data || {}
    formState.startDate = data.startDate || null
    formState.startDateMin = data.startDateMin || null
    formState.flagLock = data.flagLock
  }

  /**
   * 初始化
   */
  const init = async () => {
    // 创建周期批次
    if (props.type === 'add') {
      await getBatchDate()
    }

    // 更新周期批次时间
    if (props.type === 'edit') {
      formState.id = props.listId
      formState.version = props.version
      formState.startDate = props.startDate
      formState.endDate = props.endDate
    }
  }

  return {
    init,
    closeDialog,
    submitForm,
  }
}

export default useCreateWeekBatchDialog
