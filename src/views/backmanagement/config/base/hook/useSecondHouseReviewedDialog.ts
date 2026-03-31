/*
 * @Author: bowen
 * @Date: 2023-01-29 10:55:17
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-09 15:14:26
 * @Description: 二手-待审核房源限制
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'

const useSecondHouseReviewedDialog = () => {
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
    await api.saveSecondAuditIsOpenConfig(id, form)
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

export default useSecondHouseReviewedDialog
