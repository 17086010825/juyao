/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-26 16:35:39
 * @Description: file content
 */

const useState = () => {
  const searchParams = reactive({
    // 搜索参数
    checkStatus: '',
    loanNo: '',
    loanUserName: '',
    paymentMethod: '',
    paymentStatus: '',
    checkUserIdList: [],
    createByList: [],
    payPareeIdList: [],
    loanType: null,
    // 借款日期
    loanDate: [],
    // 付款日期
    payDate: [],
    // 审核日期
    checkDate: [],
    checkRepayment: 0,
    /** 付款状态 */
    payStatus: null,
  })
  return {
    searchParams,
  }
}

export default useState
