import { bankDeptListAll } from '@/api/financial'

/*
 * @Author: bowen
 * @Date: 2022-09-14 15:23:37
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-14 16:04:49
 * @Description: 付款
 */
const usePay = () => {
  const account = ref()
  const payForm = reactive({
    cardCode: null,
    id: null,
    version: 0,
  })
  const payRules = reactive({
    cardCode: [{ required: true, message: '请选择缴费账户', trigger: 'change' }],
  })
  /**
   * @description:获取供应商
   * @return {*}
   */
  const get = () => {
    bankDeptListAll().then((res) => {
      if (res.code === 200) {
        account.value = res.data
      }
    })
  }
  return {
    account,
    payForm,
    payRules,
    getAccount: get,
  }
}

export default usePay
