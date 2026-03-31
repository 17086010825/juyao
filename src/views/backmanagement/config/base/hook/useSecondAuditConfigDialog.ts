/*
 * @Description: 基础配置-审批配置（二手）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-18 10:34:07
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-18 15:45:12
 * @FilePath: \juyao-platform\src\views\backmanagement\config\base\hook\useSecondAuditConfigDialog.ts
 */
import type { Ref } from 'vue'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'
import { deepClone } from '@/utils/common'

const { initEnum, initRoleEnum, enumMap } = useEnum()

const useSecondAuditConfigDialog = () => {
  const configState = reactive({
    configInfo: {} as ConfigType.SecondAuditConfigForm,
  })

  function convertNumberToBoolean(data: object) {
    const deepData = deepClone(data)
    Object.keys(deepData).forEach((key) => {
      deepData[key] = deepData[key] === 1
    })
    return deepData
  }

  function convertBooleanToNumber(data: object) {
    const deepData = deepClone(data)
    Object.keys(deepData).forEach((key) => {
      deepData[key] = deepData[key] ? 1 : 0
    })
    return deepData
  }

  /**
   * 关闭资源配置dialog
   */
  function closeSecondAuditConfigDialog(emits) {
    emits('close')
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
    await initRoleEnum()
  }

  /**
   * 根据模块类型获取配置信息
   * @param {string} moduleType
   */
  const requestConfigInfo = async (moduleType: string) => {
    const res: any = await api.getAssetsConfigInfo(moduleType)
    configState.configInfo = res.data || {}
  }

  /**
   * 设置资源配置
   * @param {*} type 模块名称
   * @param {*} version 版本号
   * @param {ConfigType.SecondAssetsConfigForm} form
   * @param {*} emits
   */
  const requestSaveAuditConfig = async (id, form: ConfigType.SecondAuditConfigForm, emits) => {
    await api.saveSecondAuditConfig(id, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    enumMap,
    initEnums,
    configState,
    requestConfigInfo,
    requestSaveAuditConfig,
    convertNumberToBoolean,
    convertBooleanToNumber,
    closeSecondAuditConfigDialog,
  }
}

export default useSecondAuditConfigDialog
