/*
 * @Description: 租赁房源-新增&修改 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-08 15:41:43
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-13 08:27:06
 */
import type { TabsPaneContext } from 'element-plus'
import * as api from '@/api/house/rent/list'
import useEnum from '@/hook/useEnum'
import useDialog from '@/hook/useDialog'

const { initEnum, enumMap } = useEnum()
const { dialog, openDialog, closeDialog } = useDialog()

const useRentHouseDialog = () => {
  const houseState = reactive({})

  function closeRentHouseDialog(emits) {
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
    const res: any = await api.getRentHouseDetail(houseId)
    return res.data || {}
  }

  return {
    enumMap,
    initEnums,
    houseState,
    getHouseDetail,
    closeRentHouseDialog,
  }
}

export default useRentHouseDialog
