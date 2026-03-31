/*
 * @Description: 租房录约看
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-30 13:06:06
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-15 14:32:29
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
}

const useWriteRentBookedDialog = () => {
  const writeBookedState = reactive({
    basicData: {} as CustomerType.WriteBookedHouseCard,
  })
  /**
   * 关闭 楼盘匹配
   */
  function closeWriteRentBookedDialog(emits) {
    emits('close')
  }

  /**
   * 获取房源详情
   * @param {string} houseId 房源id
   */
  const getRentHouseDetail = async (houseId: string) => {
    const res: any = await api.getRentHouseInfoById(houseId)
    const data = res.data || {}
    writeBookedState.basicData = {
      coverUrl: data.coverUrl,
      title: data.nameVillage,
      score: null,
      roomType: data.num,
      area: data.buildArea,
      address: data.address,
      total: null,
      average: data.monthRent,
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
    //   price: data.price,
    //   unit: data.unit,
    // })
    writeBookedState.basicData = {
      title: '阳光华尔兹B区',
      score: '9.1',
      roomType: '3室2厅2卫1阳台',
      areaMin: '100',
      areaMax: '150',
      address: '长春市-二道区-阳光华尔兹B区',
      price: '12399',
      unit: '元/月',
    }
  }

  /**
   * 租房录约看
   * @param {CustomerType.RentWriteBookedForm} form
   * @param {*} emits
   */
  const requestSaveWriteBooked = async (form: CustomerType.RentWriteBookedForm, emits) => {
    console.log('params::::', form)
    await api.saveSecondWriteBooked(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    getRentHouseDetail,
    writeBookedState,
    closeWriteRentBookedDialog,
    requestSaveWriteBooked,
  }
}

export default useWriteRentBookedDialog
