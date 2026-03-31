import useJump from '@/hook/useJump'
interface SocketResultType {
  /** 业务与id */
  businessId: string
  /** 消息类型 */
  type: string
  /** 消息分类（交易） */
  businessType: string
  /** 消息内容 */
  messageContent: string
}

const { jumpQuery, jumpMenu } = useJump()
const useNotifyJump = () => {
  const jump = (data: SocketResultType) => {
    switch (data.type) {
      // 客源详情
      case 'KY01':
      case 'KY17':
        jumpQuery('customerDetail', { guestId: data.businessId })
        break
      // 无效客源审核
      case 'KY18':
        jumpMenu('customerVerifyInvalid', { businessId: data.businessId })
        break
      // 合作池
      case 'KY02':
      case 'KY03':
      case 'KY04':
        jumpMenu('customerCooperate', { businessId: data.businessId })
        break
      // 新房业务记录
      case 'KY09':
      case 'KY11':
      case 'KY12':
      case 'KY13':
      case 'KY14':
      case 'KY15':
      case 'KY16':
        jumpMenu('sourceNewHouse', { businessId: data.businessId })
        break
      // 楼盘列表
      case 'FY05':
        jumpMenu('newHouseList', { businessId: data.businessId })
        break
      // 二手房源详情
      case 'FY07':
      case 'FY08':
      case 'FY09':
      case 'FY10':
      case 'FY11':
      case 'FY12':
      case 'FY13':
      case 'FY14':
      case 'FY18':
      case 'FY19':
      case 'FY20':
      case 'FY21':
      case 'FY22':
      case 'FY23':
      case 'FY24':
      case 'FY25':
        jumpQuery('secondHandDetail', { id: data.businessId })
        break
      // 二手房源列表
      case 'FY15':
      case 'FY16':
        jumpMenu('secondList', { businessId: data.businessId })
        break
      // 二手房源删除记录
      case 'FY17':
        jumpMenu('deleteRecord', { businessId: data.businessId })
        break
      // 租赁房源详情
      case 'FY26':
      case 'FY27':
      case 'FY28':
      case 'FY29':
      case 'FY30':
      case 'FY31':
      case 'FY32':
      case 'FY33':
      case 'FY37':
      case 'FY38':
      case 'FY39':
      case 'FY40':
      case 'FY41':
      case 'FY42':
      case 'FY43':
      case 'FY44':
        jumpQuery('rentDetail', { id: data.businessId })
        break
      // 租赁房源列表
      case 'FY34':
      case 'FY35':
        jumpMenu('rentIndex', { businessId: data.businessId })
        break
      // 租赁房源-删除记录
      case 'FY36':
        jumpMenu('rentDeleteRecord', { businessId: data.businessId })
        break
      // 交易详情
      case 'JY01':
      case 'JY02':
      case 'JY03':
      case 'JY04':
      case 'JY05':
      case 'JY06':
      case 'JY09':
      case 'JY11':
      case 'JY12':
      case 'JY13':
      case 'JY15':
      case 'JY17':
      case 'JY18':
      case 'JY20':
      case 'JY22':
      case 'JY24':
      case 'JY25':
      case 'JY27':
      case 'JY28':
        jumpDealFormat(data.businessType, data.businessId)
        break
      // 面试记录列表
      case 'RS01':
        jumpMenu('biographicalRecord', { businessId: data.businessId })
        break
    }
  }

  const jumpDealFormat = (businessType, businessId) => {
    switch (businessType) {
      // 新房交易详情-门店
      case 0:
        jumpQuery('newHouseShopTradeDetail', { id: businessId })
        break
      // 新房交易详情-公司
      case 1:
        jumpQuery('newHouseCompanyTradeDetail', { id: businessId })
        break
      // 二手交易详情
      case 2:
        jumpQuery('tradeSecondHandHouseDetail', { id: businessId })
        break
      // 租赁交易详情
      case 3:
        jumpQuery('rentHouseTradeDetail', { id: businessId })
        break
      // 金融交易详情
      case 4:
        jumpQuery('financeTradeDetail', { id: businessId })
        break
      // 限时闪卖交易详情
      case 5:
        jumpQuery('limitTimeTradeDetail', { id: businessId })
        break
      // 非房产交易详情
      case 7:
        jumpQuery('otherTradeDetail', { id: businessId })
        break
    }
  }

  return {
    jump,
  }
}

export default useNotifyJump
