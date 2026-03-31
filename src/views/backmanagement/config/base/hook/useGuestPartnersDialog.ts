/*
 * @Author: bowen
 * @Date: 2023-01-29 10:19:06
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-05 13:04:52
 * @Description: 客源-合作客
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'

const useGuestPartnersDialog = () => {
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
  const requestSaveGuestPartners = async (id, form: object, emits) => {
    await api.saveGuestPartners(id, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    configState,
    requestConfigInfo,
    requestSaveGuestPartners,
    closeDialog,
  }
}

export default useGuestPartnersDialog
