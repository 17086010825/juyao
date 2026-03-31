/*
 * @Author: bowen
 * @Date: 2022-09-21 10:29:09
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 21:07:59
 * @Description: 银行hook
 */
import * as api from '@/api/common'

const useBank = () => {
  // 银行开户行
  const bankList = ref([])
  // 银行卡信息
  const bankCardInfo = ref([])

  /**
   * @description:获取银行开户行
   * @return {*}
   */
  const getBankList = () => {
    api.commonBankEnums().then((res: any) => {
      if (res.code === 200) {
        bankList.value = res.data || []
      }
    })
  }
  /**
   * @description: 银行卡信息
   * @return {*}
   */
  const getBankCardInfo = () => {
    api.commonBankInfoEnums().then((res) => {
      if (res.code === 200) {
        bankCardInfo.value = res.data
      }
    })
  }

  return {
    bankList,
    bankCardInfo,
    getBankList,
    getBankCardInfo,
  }
}
export default useBank
