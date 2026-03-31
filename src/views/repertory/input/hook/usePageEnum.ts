/**
 * @Path src\views\repertory\input\hook\usePageEnum.ts
 * @Description 枚举
 * @verson: 1.0
 * @Author: wudongyu
 * @LastDate: 2022-11-27  13:50
 * @LastEditors: dongyu.wu
 * @Date:  2022-11-27  13:50
 */
import useEnum from '@/hook/useEnum'

export const usePageEnum = () => {
  const { enumMap, initEnum } = useEnum()
  initEnum()
  const state = reactive({
    // 审核状态
    CheckStatusEnum: [],
  })

  return {
    ...toRefs(state),
    enumMap,
  }
}
