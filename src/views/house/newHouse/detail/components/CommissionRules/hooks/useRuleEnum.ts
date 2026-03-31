/*
 * @Author: bowen
 * @Date: 2022-10-31 16:24:16
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-31 16:24:16
 * @Description: file content
 */
const useRuleEnum = () => {
  // 审核状态枚举
  const checkStatusEnum = markRaw({
    1: '待复核',
    2: '待审核',
    3: '已审核',
    4: '已作废',
    5: '驳回',
  })
  // 佣金金额单位
  const commissionType = {
    '1': '元',
    '2': '元/m²',
    '3': '%',
    '4': '',
  }
  return {
    checkStatusEnum,
    commissionType,
  }
}
export default useRuleEnum
