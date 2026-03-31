/*
 * @Description: 业绩周期-周期规则设置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-28 15:13:28
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-17 09:22:19
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import type * as CycleType from '@/views/personnel/setting/performanceCycle/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/personnel'

const { initEnum, enumMap } = useEnum()

const useCycleRuleDialog = (formState: CycleType.CreateCycleRuleForm) => {
  const cycleState = reactive({
    /** 下一个周期起始日期 */
    startingDate: null,
    /** 当前批次截止日 */
    currentEndDate: null,
    /** 系统将自动生成批次 */
    autoCreatePeriod: null,
  })
  /**
   * 关闭dialog
   * @param {*} emits
   */
  const closeDialog = (emits) => {
    emits('close')
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 根据周期类型和起始日查询周期规则
   */
  const handleQueryRules = async () => {
    if (!formState.periodDays) return
    const res: any = await api.queryRulesByCycle(formState)
    const data = res.data || {}
    Object.assign(cycleState, data)
  }

  /**
   * 设置周期规则
   * @param {(FormInstance | undefined)} formEl
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        console.log('params::::', formState)
        await api.createCycleRule(formState)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  return {
    enumMap,
    initEnums,
    cycleState,
    closeDialog,
    submitForm,
    handleQueryRules,
  }
}

export default useCycleRuleDialog
