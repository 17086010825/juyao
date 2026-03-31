/*
 * @Description: 二手交易-默认分成比例
 * @Date: 2023-03-15 10:03:04
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-15 10:13:46
 * @FilePath: \juyao-business\src\views\backmanagement\config\base\hook\trade\secondHand\useShareProportionDialog.ts
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'

const { initEnum, initRoleEnum, enumMap } = useEnum()

const useConfigDialog = () => {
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
    await api.dealShareProportion(id, form)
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

export default useConfigDialog