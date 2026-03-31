/*
 * @Author: bowen
 * @Date: 2023-01-29 13:24:42
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-29 14:40:15
 * @Description: 二手-隐号通话
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'

const useSecondHouseTellHiddenDialog = () => {
  const configState = reactive({
    configInfo: {} as any,
  })

  /**
   * 关闭资源配置dialog
   */
  function closeDialog(emits) {
    emits('close')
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
   * @description: 保存配置
   * @param {*} id
   * @param {object} form
   * @param {*} emits
   * @return {*}
   */
  const saveConfig = async (id, form: object, emits) => {
    await api.saveSecondHiddenTellConfig(id, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    configState,
    requestConfigInfo,
    saveConfig,
    closeDialog,
  }
}

export default useSecondHouseTellHiddenDialog
