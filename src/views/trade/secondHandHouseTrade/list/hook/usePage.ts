/*
 * @Description: secondHandHouseTradePage
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 10:38:10
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-24 15:55:10
 */
import { dealConfigNodesList } from '@/api/trade'
import { dealConfigHandlerConditionsList } from '@/api/trade/secondTrade'
import { useJump } from '@/hook'
import useEnum from '@/hook/useEnum'

export function usePage() {
  const { enumMap, initEnum } = useEnum()
  initEnum()

  const paymentEnum = ref(enumMap['PayTypeEnum'])
  const officeSituationEnum = ref([]) // 半件情况
  const dealConfigNodesEnum = ref([]) // 完成节点
  const paymentStatusEnum = enumMap['DealStateTypeEnum']
  const tradePriceEnum = enumMap['']
  const tradeAreaEnum = enumMap['']

  // to newPage
  function jumpNew() {
    // useJump().jumpQuery('tradeSecondHandHouseContractNew', { pageType: 'new' })
    useJump().jumpQuery('secondHandHouseTradeCreate', { pageType: 'new' })
  }
  dealConfigHandlerConditionsList().then((res: any) => {
    officeSituationEnum.value =
      res.data?.map((e) => ({ code: e.id, label: e.handlerName })) ?? []
  })
  dealConfigNodesList({}).then((res: any) => {
    dealConfigNodesEnum.value =
      res.data?.map((e) => ({ code: e.id, label: e.nodeName })) ?? []
  })

  return {
    paymentEnum,
    officeSituationEnum,
    paymentStatusEnum,
    tradePriceEnum,
    tradeAreaEnum,
    jumpNew,
    dealConfigNodesEnum,
    enumMap,
  }
}
