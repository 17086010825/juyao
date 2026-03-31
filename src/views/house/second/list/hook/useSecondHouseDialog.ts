/*
 * @Description: 二手房源-新增&修改 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-08 15:41:43
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-15 15:35:17
 */
import type { TabsPaneContext } from 'element-plus'
import * as api from '@/api/house/second/list'
import useEnum from '@/hook/useEnum'
import useDialog from '@/hook/useDialog'

const { initEnum, enumMap } = useEnum()
const { dialog, openDialog, closeDialog } = useDialog()

const useSecondHouseDialog = () => {
  const houseState = reactive({})

  function closeSecondHouseDialog(emits) {
    emits('close')
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 获取房源详情
   * @param {string} houseId
   * @param {number} purpose
   */
  const getHouseDetail = async (houseId: string) => {
    const res: any = await api.getSecondHouseDetail(houseId)
    return res.data || {}
  }

  return {
    enumMap,
    initEnums,
    houseState,
    getHouseDetail,
    closeSecondHouseDialog,
  }
}

export default useSecondHouseDialog
