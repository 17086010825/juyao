import { baseInfoTradeInfo } from '@/api/trade/newHouse/detail'
import { useJump } from '@/hook'

export async function jumpTradeDetail({ dealType, dealId }) {
  let path = ''
  if (dealType === 1) {
    const res = await baseInfoTradeInfo({
      id: dealId,
    })
    if (res.data.newsType === 1) {
      path = 'newHouseCompanyTradeDetail'
    }
    if (res.data.newsType === 2) {
      path = 'newHouseShopTradeDetail'
    }
  }
  if (dealType === 2) {
    path = 'tradeSecondHandHouseDetail'
  }
  if (dealType === 3) {
    path = 'rentHouseTradeDetail'
  }
  if (dealType === 4) {
    path = 'financeTradeDetail'
  }
  if (dealType === 5) {
    path = 'limitTimeTradeDetail'
  }
  if (dealType === 7) {
    path = 'otherTradeDetail'
  }
  useJump().jumpQuery(path, { id: dealId })
}
