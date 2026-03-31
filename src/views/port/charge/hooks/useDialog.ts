/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-20 09:37:02
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-20 09:57:17
 * @FilePath: \juyao-platform\src\views\port\charge\hooks\dialogStore.ts
 * @Description: dialog
 */
import { bankDeptListAll } from '@/api/port'
const useDialog = () => {
  const state = reactive({
    form: {
      cardCode: '', // 付款账户
    },
    rules: {
      cardCode: [{ required: true, message: '请选择付款账户', trigger: 'change' }],
    },
    bankList: [], // 银行卡列表
    loading: false,
  })
  // 获取付款账户列表
  const get = () => {
    bankDeptListAll().then((res) => {
      if (res.code === 200) {
        state.bankList = res.data
      }
    })
  }
  return {
    state,
    getBankList: get,
  }
}
export default useDialog
