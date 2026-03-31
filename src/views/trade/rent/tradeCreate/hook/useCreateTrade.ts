import { errorMessage } from '@/utils/message'
/*
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-03 13:14:44
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-30 14:06:51
 */
// 创建交易

import { useRouter } from 'vue-router'
import type { Ref } from 'vue'
import {
  rentTradeSave,
  rentTradeSee,
  rentTradeUpdate,
} from '@/api/trade/rent/list'
import { useJump } from '@/hook'
export type PageType = 'new' | 'edit'
export function useCreateTrade(formRef: Ref, openDialog) {
  const router = useRouter()
  const id = router.currentRoute.value.query.id
  const pageType: PageType = id ? 'edit' : 'new'

  const formData = reactive({
    id,
    leaseAmount: '',
    payPeriod: '',
    houseUserId: '', //甲方经纪人
    guestUserId: '', //乙方经纪人
    isMortgageHouse: '0', // 抵账房
    houseId: '', // 房源id
    guestId: '', //客源id
    guestDetailId: '', //客源需求id
    leaseStartDate: '',
    leaseFinishDate: '',
  })

  const houseInfo = reactive({
    buildArea: '',
    nameVillage: '',
    monthRent: '',
    toku: '',
    codeDeal: '',
    coverUrl: '',
  })
  const passengerInfo = reactive({
    guestName: '',
    guestDetailId: '',
    guestInfoDetail: '',
  })

  function init() {
    if (pageType === 'edit') {
      rentTradeSee({ id }).then((res: any) => {
        Object.assign(formData, res.data)
      })
    }
  }

  async function onSubmit() {
    unref(formRef).validate((flag) => {
      if (!flag) return errorMessage('请检查必填项')
      const api = pageType === 'edit' ? rentTradeUpdate : rentTradeSave
      api(formData).then((res: any) => {
        if (pageType === 'new') {
          openDialog('complete', res.data)
        } else {
          useJump().jumpMenu('tradeRentList', {})
        }
      })
    })
  }

  function passengerComplete(row) {
    formData.guestId = row.guestId
    formData.guestDetailId = row.guestDetailId
    Object.assign(passengerInfo, row)
  }
  function houseComplete(row) {
    console.log(row)
    formData.houseId = row.id
    Object.assign(houseInfo, row)
    // row.id
  }

  return {
    formData,
    pageType,

    onSubmit,
    init,
    passengerComplete,
    houseComplete,
    houseInfo,
    passengerInfo,
  }
}
