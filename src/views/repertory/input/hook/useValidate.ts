import { errorMessage } from '@/utils/message'

/**
 * @Path src\views\repertory\input\hook\useValidate.ts
 * @Description 校验
 * @verson: 1.0
 * @Author: wudongyu
 * @LastDate: 2022-11-27  09:26
 * @LastEditors: dongyu.wu
 * @Date:  2022-11-27  09:26
 */

export const useValidate = () => {
  const state = reactive({})

  /**
   * @desc 校验：供应商和采购方式必填
   * @param params
   */
  function validateParams(params = {} as any) {
    let message = ''
    if (!params.inMode) message = '请选择采购方式！'
    if (!params.supplierId) message = '请选择供应商！'
    if (message !== '') {
      errorMessage(message)
      return false
    } else {
      return true
    }
  }
  return {
    ...toRefs(state),

    validateParams,
  }
}
