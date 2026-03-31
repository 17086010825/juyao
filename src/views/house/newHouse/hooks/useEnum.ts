/*
 * @Author: bowen
 * @Date: 2022-10-21 14:45:55
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-02 13:53:33
 * @Description: file content
 */
const useEnum = () => {
  // 审核状态
  const checkEnum = reactive({
    0: '-',
    1: '待申请',
    2: '待审核',
    3: '审核通过',
    4: '已驳回',
  })
  const checkStatusList = reactive([
    {
      code: 0,
      title: '无状态',
    },
    {
      code: 1,
      title: '待申请',
    },
    {
      code: 2,
      title: '待审核',
    },
    {
      code: 3,
      title: '审核通过',
    },
    {
      code: 4,
      title: '已驳回',
    },
  ])

  // 上架状态
  const shelfStatusEnum = reactive({
    0: '待上架',
    1: '已上架',
    2: '已下架',
  })
  const shelfStatusList = reactive([
    {
      code: 0,
      title: '待上架',
    },
    {
      code: 1,
      title: '已上架',
    },
    {
      code: 2,
      title: '已下架',
    },
  ])

  // 期房/现房
  const flagExistEnum = reactive({
    0: '-',
    1: '期房',
    2: '现房',
  })

  // 佣金金额单位
  const commissionMapType = new Map([
    ['佣金金额', '元'],
    ['面积计算', '元/m²'],
    ['成交金额百分比', '%'],
    ['计算公式', ''],
  ])

  return {
    checkStatusList,
    checkEnum,
    shelfStatusList,
    shelfStatusEnum,
    flagExistEnum,
    commissionMapType,
  }
}

export default useEnum
