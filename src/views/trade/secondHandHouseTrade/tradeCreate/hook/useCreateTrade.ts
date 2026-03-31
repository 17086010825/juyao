import { errorMessage, successMessage } from '@/utils/message'
/*
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-03 13:14:44
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-03 15:45:00
 */
// 创建交易

import { useRouter } from 'vue-router'
import type { Ref } from 'vue'
import { dealSecondsSave } from '@/api/trade/secondTrade'
export type PageType = 'new' | 'edit'

export function useCreateTrade(formRef: Ref, openDialog) {
  const router = useRouter()
  const pageType = ref<PageType>('new')
  const formData = reactive({
    houseUserIdList: [], //甲方经纪人
    houseUserId: '',
    guestUserId: '', //乙方经纪人
    guestUserIdList: [], //乙方经纪人
    dealAmount: '',
    payMethod: '',
    isMortgageHouse: 0, // 抵账房
    houseId: '', // 房源id
    guestDetailId: '', //客源需求id
    guestId: '', // 客源id
  })

  const houseInfo = reactive({
    codeDeal: '',
    coverUrl: '',
    nameVillage: '',
    buildArea: '',
    toku: '',
  })
  const passengerInfo = reactive({
    guestName: '',
    guestDetailId: '',
    guestInfoDetail: '',
  })

  function init() {
    pageType.value = router.currentRoute.value.query.pageType as PageType
    if (unref(pageType) === 'edit') {
      //
    }
  }

  async function onSubmit() {
    unref(formRef).validate((flag) => {
      if (!flag) return errorMessage('请检查必填项')
      dealSecondsSave(formData).then((res: any) => {
        console.log(`%c dsadas`, `background: #222; color: #bada55`)
        successMessage('保存成功')
        openDialog('complete', res.data)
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
  const r = useRouter()
  function onCancel() {
    r.go(-1)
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
    onCancel,
  }
}
