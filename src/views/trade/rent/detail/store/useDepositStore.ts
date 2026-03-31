/*
 * @Author: bowen
 * @Date: 2023-03-15 15:12:29
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-17 10:29:23
 * @Description: 合同
 */
import { defineStore } from 'pinia'
import { useInfoStore } from '@/views/trade/rent/detail/store/useInfoStore'

import * as api from '@/api/trade/rent/detail/deposit'
import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()

export const useDepositStore = defineStore('rentTradeDetailDeposit', () => {
  const infoStore = useInfoStore()
  /**
   * 表格数据
   */
  const staticList = ref<any>([])
  const list = ref<any>([])

  // 定金/返还 类型 VoucherDepositTypeEnum
  const voucherDepositType = ref('')

  /**
   * @description:表格统计数据
   * @return {*}
   */
  const getStaticList = () => {
    api.depositStaticList({ dealId: infoStore.primaryId }).then((res) => {
      if (res.code === 200) {
        staticList.value = res.data
      }
    })
  }

  /**
   * @description: 卡片列表
   * @return {*}
   */
  const getList = () => {
    api
      .depositList({
        dealId: infoStore.primaryId,
        voucherDepositType: voucherDepositType.value,
      })
      .then((res) => {
        if (res.code === 200) {
          list.value = res.data
        }
      })
  }
  const receiptsTypes = ref([])
  const getReceiptsType = async () => {
    const { data } = await api.getReceiptsType()
    receiptsTypes.value = data
  }
  onMounted(() => {
    initEnum()
    getReceiptsType()
  })

  return {
    enumMap,
    list,
    staticList,
    voucherDepositType,
    receiptsTypes,
    getList,
    getStaticList,
  }
})
