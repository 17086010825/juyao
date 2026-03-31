/*
 * @Description: 基础配置-议价（二手）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-18 13:53:34
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-18 15:43:02
 * @FilePath: \juyao-platform\src\views\backmanagement\config\base\hook\useSecondBargainConfigDialog.ts
 */
import type { Ref } from 'vue'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'

const { initEnum, initRoleEnum, enumMap } = useEnum()

const useSecondBargainConfigDialog = () => {
  const configState = reactive({
    configInfo: {} as any,
  })

  /**
   * 关闭资源配置dialog
   */
  function closeSecondBargainConfigDialog(emits) {
    emits('close')
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
    // await initRoleEnum()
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
   * 设置议价
   * @param {*} id
   * @param {object} form
   * @param {*} emits
   */
  const requestSaveBargainConfig = async (id, form: object, emits) => {
    await api.saveSecondBargainConfig(id, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    enumMap,
    initEnums,
    configState,
    requestConfigInfo,
    requestSaveBargainConfig,
    closeSecondBargainConfigDialog,
  }
}

export default useSecondBargainConfigDialog
