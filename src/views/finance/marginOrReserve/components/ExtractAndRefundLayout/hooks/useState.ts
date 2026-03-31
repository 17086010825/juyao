/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-22 10:10:16
 * @Description: file content
 */

const useState = () => {
  const defaultParams = () => ({
    // 编号
    code: '',
    // 编号类型选择
    codeType: 1,
    // 用户id list
    userIdList: [],
    // 人员类型选择
    userType: 1,
    // 日期
    date: [],
    // 日期类型选择
    dateType: 1,
    // 类型搜索
    bondType: null,
    // 部门id list
    deptIdList: [],
    // 审核状态
    checkStatus: null,
    // 付款状态
    payStatus: null,
  })
  const searchParams = reactive(defaultParams())

  const codeEnum = reactive([{ label: '合同编号', value: 1, inputName: 'bondCode' }])

  const userEnum = reactive([
    { label: '用户姓名', value: 1, inputName: 'userId' },
    {
      label: '审核人',
      value: 2,
      inputName: 'checkUserId',
    },
  ])

  const dateEnum = reactive([
    {
      label: '录入时间',
      value: 1,
      startDate: 'startDate',
      endDate: 'endDate',
    },
    {
      label: '审核时间',
      value: 2,
      startDate: 'startStatusDate',
      endDate: 'endStatusDate',
    },
  ])
  const searchTypeEnum = reactive([
    { value: 0, label: '保证金' },
    { value: 1, label: '储备金' },
  ])

  /**
   * @description: 审核状态修改
   * @param {*} data
   * @param {*} fn
   * @return {*}
   */
  const chooseCheckStatus = (data, fn) => {
    switch (data) {
      case 'all':
        searchParams.checkStatus = null
        break
      case 'complete':
        searchParams.checkStatus = 3
        break
      case 'wait':
        searchParams.checkStatus = 2
        break
      default:
        break
    }
    // 执行回调：在父级刷新表格
    fn()
  }
  /**
   * @description: 付款状态修改
   * @param {*} data
   * @param {*} fn
   * @return {*}
   */
  const choosePayStatus = (data, fn) => {
    switch (data) {
      case 'all':
        searchParams.payStatus = null
        break
      case 'complete':
        searchParams.payStatus = 3
        break
      case 'wait':
        searchParams.payStatus = 2
        break
      default:
        break
    }
    // 执行回调：在父级刷新表格
    fn()
  }
  return {
    defaultParams,
    searchParams,
    codeEnum,
    userEnum,
    dateEnum,
    searchTypeEnum,
    chooseCheckStatus,
    choosePayStatus,
  }
}

export default useState
