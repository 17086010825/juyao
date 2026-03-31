/*
 * @Description: 客源淘宝池配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-05 09:06:30
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-05 09:08:21
 */
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'

const useGuestTaobaoPondDialog = () => {
  const configState = reactive({
    configInfo: {} as ConfigType.PureGuestTaobaoPondForm,
  })

  /**
   * 关闭dialog
   */
  function closeGuestTaobaoPondDialog(emits) {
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
   * 更新
   * @param {*} type 模块名称
   * @param {*} version 版本号
   * @param {ConfigType.SecondAssetsConfigForm} form
   * @param {*} emits
   */
  const requestSaveGuestTaoBaoPondConfig = async (id, form: ConfigType.PureGuestTaobaoPondForm, emits) => {
    await api.saveGuestTaoBaoPondConfig(id, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    configState,
    requestConfigInfo,
    requestSaveGuestTaoBaoPondConfig,
    closeGuestTaobaoPondDialog,
  }
}

export default useGuestTaobaoPondDialog
