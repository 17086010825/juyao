/*
 * @Description: 买二手-写带看 dialog hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-27 08:16:27
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-29 11:08:15
 */
import type { Ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import * as api from '@/api/customer'

type SearchType = {
  // 客源id
  guestId: string
  // 需求id
  demandId: string
  // 房源id
  houseId?: string
  // 需求类型 1:买二手
  demandType: number
}

const useWriteSecondTakeDialog = () => {
  const writeTakeState = reactive({
    basicData: {} as CustomerType.WriteTakeHouseCard,
  })
  /**
   * 关闭弹窗
   */
  function closeWriteSecondTakeDialog(emits) {
    emits('close')
  }

  /**
   * 获取二手房源详情
   * @param {string} houseId 房源id
   */
  const getSecondHouseDetail = async (houseId: string) => {
    const res = await api.getSecondHouseInfoById(houseId)
    const data = res.data || {}
    writeTakeState.basicData = {
      coverUrl: data.coverUrl,
      title: data.nameVillage,
      score: data.houseScore,
      roomType: data.num,
      area: data.buildArea,
      address: data.address,
      total: data.priceSell,
      average: data.priceAverage,
    }
  }

  /**
   * 买二手录带看
   * @param {CustomerType.SecondWriteTakeForm} form
   * @param {*} emits
   */
  const requestSaveWriteTake = async (form: CustomerType.SecondWriteTakeForm, emits) => {
    console.log('params::::', form)
    await api.saveSecondWriteTake(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    getSecondHouseDetail,
    writeTakeState,
    closeWriteSecondTakeDialog,
    requestSaveWriteTake,
  }
}

export default useWriteSecondTakeDialog
