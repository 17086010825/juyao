/*
 * @Description:
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 10:38:10
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-02 16:02:55
 */
import { useJump } from '@/hook'
import useEnum from '@/hook/useEnum'

export function usePage() {
  const { enumMap, initEnum } = useEnum()
  initEnum()

  const paymentEnum = enumMap['']
  const officeSituationEnum = enumMap['']
  const paymentStatusEnum = enumMap['']
  const tradePriceEnum = enumMap['']
  const tradeAreaEnum = enumMap['']
  const keywordEnum = []
  const keyword = ref('')

  // to newPage
  function jumpNew() {
    useJump().jumpQuery('rentTradeCreate', { pageType: 'new' })
    // useJump().jumpQuery('secondHandHouseTradeCreate', { pageType: 'new' })
  }

  return {
    paymentEnum,
    officeSituationEnum,
    paymentStatusEnum,
    tradePriceEnum,
    tradeAreaEnum,
    keywordEnum,
    keyword,
    jumpNew,
  }
}
