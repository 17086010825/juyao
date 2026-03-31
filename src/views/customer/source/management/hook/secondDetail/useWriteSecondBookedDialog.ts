/*
 * @Description: 二手录约看 TODO:改名？
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-25 09:59:43
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-15 14:32:34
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
  // 需求类型 1:买二手 TODO:这个可以删除了
  demandType: number
}

const useWriteBookedDialog = () => {
  const writeBookedState = reactive({
    basicData: {} as CustomerType.WriteBookedHouseCard,
  })
  /**
   * 关闭 楼盘匹配
   */
  function closeWriteBookedDialog(emits) {
    emits('close')
  }

  /**
   * 获取房源详情
   * @param {string} houseId 房源id
   */
  const getSecondHouseDetail = async (houseId: string) => {
    const res: any = await api.getSecondHouseInfoById(houseId)
    const data = res.data || {}
    writeBookedState.basicData = {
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
   * 获取客源详情
   * @param {SearchType} search
   */
  const getDetail = async (search: SearchType) => {
    const res: any = await api.getCustomerInfoByBooked(search)
    const data = res.data || {}
    // Object.assign(writeBookedState.basicData, {
    //   title: data.villageName,
    //   score: data.score,
    //   roomType: data.roomName,
    //   areaMin: data.areaMin,
    //   areaMax: data.areaMax,
    //   address: data.areaRegionName,
    //   total: data.totalPriceName,
    //   average: data.average,
    // })
    // writeBookedState.basicData = {
    //   title: '阳光华尔兹B区',
    //   score: '9.1',
    //   roomType: '3室2厅2卫1阳台',
    //   buildArea: '100',
    //   areaMax: '150',
    //   address: '长春市-二道区-阳光华尔兹B区',
    //   total: '93.5',
    //   average: '12399',
    // }
  }

  /**
   * 买二手录约看
   * @param {CustomerType.SecondWriteBookedForm} form
   * @param {*} emits
   */
  const requestSaveWriteBooked = async (form: CustomerType.SecondWriteBookedForm, emits) => {
    console.log('params::::', form)
    await api.saveSecondWriteBooked(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    getDetail,
    writeBookedState,
    getSecondHouseDetail,
    closeWriteBookedDialog,
    requestSaveWriteBooked,
  }
}

export default useWriteBookedDialog
