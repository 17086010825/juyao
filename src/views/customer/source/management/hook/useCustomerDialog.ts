/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-24 08:23:51
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-29 15:19:17
 */
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, initCustomerEnum, enumMap } = useEnum()

const useCustomerDialog = () => {
  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
    await initCustomerEnum()
  }

  /**
   * 关闭 新增&编辑客源弹窗
   */
  function closeCustomerDialog(emits) {
    emits('close')
  }

  /**
   * 根据客源id获取客源信息
   * @param {string} guestId
   * @return {*}
   */
  const requestCustomerInfo = async (guestId: string) => {
    const res: any = await api.getCustomerInfo(guestId, 1)
    return res.data || {}
  }

  /**
   * 根据需求id获取需求基本信息
   * @param {string} id
   */
  const requestCustomerDemandInfo = async (demandType, demandId: string) => {
    let fetchFn = null
    switch (demandType) {
      // 买新房
      case 1:
        fetchFn = api.getNewHouseDemandInfo
        break
      // 买二手
      case 2:
        fetchFn = api.getSecondHouseDemandInfo
        break
      // 租房
      case 3:
        fetchFn = api.getRentHouseDemandInfo
        break
      // 金融
      case 4:
        fetchFn = api.getFinancialHouseDemandInfo
        break
      // 装修
      case 5:
        fetchFn = api.getFitmentHouseDemandInfo
        break
    }
    const res: any = await fetchFn(demandId)
    return res.data || {}
  }

  return {
    enumMap,
    initEnums,
    closeCustomerDialog,
    requestCustomerInfo,
    requestCustomerDemandInfo,
  }
}

export default useCustomerDialog
