/*
 * @Author: bowen
 * @Date: 2022-10-27 09:32:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-23 20:21:47
 * @Description: 新房交易详情store
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/newHouse/detail'
import useEnum from '@/hook/useEnum'
import { tradeVouchersAddBtnPerm } from '@/api/trade/public'

const { enumMap, initEnum } = useEnum()

export const useInfoStore = defineStore('newHouseTradeDetail', () => {
  const typeEnum = {
    company: 1,
    shop: 2,
  }
  const type = ref<'company' | 'shop' | ''>('')
  const typeId = computed(() => typeEnum[type.value])

  const primaryInfo = ref<any>({})
  // 列表拿过来的id用来查详情
  const primaryListId = ref('')
  // 查到详情的id 用于后续业务操作 ps:因为新房分为公司和门店 所以一个新房会有2个id
  const primaryId = ref('')
  /** 单据新增的按钮权限 */
  const vouchersAddBtnPerms = ref([])

  const activeTab = shallowRef('info')
  const voucherStatusEnumColor = {
    1: '--jy-color-blue',
    2: '--jy-color-green',
    3: '--jy-color-red',
    4: '--jy-color-orange',
    5: '--jy-color-gray',
    6: '--jy-color-blue',
    7: '--jy-color-blue',
    8: '--jy-color-green',
    9: '--jy-color-red',
    10: '--jy-color-blue',
    11: '--jy-color-green',
    12: '--jy-color-red',
  }
  const getInfo = () => {
    if (!type.value) {
      return
    }
    api
      .baseInfoTradeInfo({
        id: primaryListId.value,
        type: typeEnum[type.value],
      })
      .then((res) => {
        if (res.code === 200) {
          primaryInfo.value = res.data
          primaryId.value = res.data.id
          tradeVouchersAddBtnPerm({
            dealId: primaryListId.value,
            dealType: res.data.dealType,
          }).then((res) => {
            vouchersAddBtnPerms.value = res.data
          })
        }
      })

    initEnum()
  }

  return {
    enumMap,
    // 基础
    type,
    typeId,
    primaryInfo,
    primaryListId,
    primaryId,
    voucherStatusEnumColor,
    vouchersAddBtnPerms,
    activeTab,
    getInfo,
  }
})
