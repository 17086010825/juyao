/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-10 11:26:54
 * @Description: file content
 */

const useState = () => {
  const searchParams = reactive({
    // 搜索参数
    checkStatus: '',
    repaymentNo: '',
    paymentMethod: '',
    loanUserName: '',
    loanNo: '',
    // 审核日期
    checkDate: [],
    // 还款日期
    repayDate: [],
  })
  return {
    searchParams,
  }
}

export default useState
