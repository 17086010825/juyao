/*
 * @Author: bowen
 * @Date: 2022-10-27 09:32:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 19:39:38
 * @Description: 二手交易详情store
 */
import { defineStore } from 'pinia'
import { baseInfo } from '@/api/trade/secondHand/detail'
import { tradeVouchersAddBtnPerm } from '@/api/trade/public'
import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()

export const useInfoStore = defineStore('secondHandTradeDetail', () => {
  const primaryInfo = ref<any>({})
  const tradeInfoOverView = ref<any>({})

  // 列表拿过来的id用来查详情
  const primaryListId = ref('')
  // 查到详情的id 用于后续业务操作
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
    if (!primaryListId.value) {
      return
    }
    baseInfo({ id: primaryListId.value }).then((res) => {
      if (res.code === 200) {
        primaryInfo.value = res.data
        primaryId.value = res.data.id
        // 交易信息概览
        tradeInfoOverView.value = res.data.dealTailOverviewVO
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
    primaryInfo,
    tradeInfoOverView,
    primaryListId,
    primaryId,
    voucherStatusEnumColor,
    vouchersAddBtnPerms,
    activeTab,
    getInfo,
  }
})
