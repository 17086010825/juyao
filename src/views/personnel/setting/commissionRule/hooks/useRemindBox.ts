/*
 * @Description: 
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-31 08:15:35
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-19 08:28:37
 */

const useRemindBox = () => {
  const tabList = reactive([
    // extraType：类型，flagValid：是否开启，inter：中介费提点，finance：金融类，totalInter：中介类总数，totalFinance：金融类总数，conditionVOList：此类型下数据
    { extraType: 1, label: '工龄', flagValid: 0, inter: 0, finance: 0, totalInter: 0, totalFinance: 0, version: 0, conditionVOList: [] },
    { extraType: 2, label: '经纪人积分', flagValid: 0, inter: 0, finance: 0, totalInter: 0, totalFinance: 0, version: 0, conditionVOList: [] },
    { extraType: 3, label: '学历', flagValid: 0, inter: 0, finance: 0, totalInter: 0, totalFinance: 0, version: 0, conditionVOList: [] },
    { extraType: 4, label: '证书', flagValid: 0, inter: 0, finance: 0, totalInter: 0, totalFinance: 0, version: 0, conditionVOList: [] },
    {
      extraType: 5,
      label: '业绩',
      flagValid: 0,
      inter: 0,
      finance: 0,
      totalInter: 0,
      totalFinance: 0,
      version: 0,
      conditionVOList: [],
      rankType: null,//级别划分方式
      periodType: null,//业绩累计周期
      dealTypes: null,//累计交易类型
      percentageType: null//提点方式
    },
  ])
  const state = reactive({
    tabActived: 1,
    totalInter: 0,//中介类
    totalFinance: 0,//金融类
  })
  // 点击tab
  const handelTab = (index) => {
    state.tabActived = index + 1
  }


  // 获取中介类提点（自增列表）
  const totalInter = (data) => {
    // 取数组最大值
    tabList[data.id - 1].inter = data.max
    // 将每部分总值放入tabList中再依次相加
    tabList[data.id - 1].totalInter = data.total
  }
  // 获取金融类提点（自增类）
  const totalFinance = (data) => {
    tabList[data.id - 1].totalFinance = data.total
    tabList[data.id - 1].finance = data.max
  }

  // 获取中介类提点（循环列表）
  const listTotalInter = (data) => {
    tabList[data.id - 1].totalInter = data.total
    tabList[data.id - 1].inter = data.max

  }

  // 获取金融类提点（循环列表）
  const listTotalFinance = (data) => {
    tabList[data.id - 1].totalFinance = data.total
    tabList[data.id - 1].finance = data.max
  }

  // 获取开启状态（自增列表）
  const openHandel = (form) => {
    tabList[form.typeId - 1].flagValid = form.flagValid
  }

  return {
    tabList,
    state,
    handelTab,
    totalInter,
    totalFinance,
    listTotalInter,
    listTotalFinance,
    openHandel,
  }
}
export default useRemindBox