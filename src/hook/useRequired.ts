/*
 * @Description: 公共表单配置项
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-18 15:56:42
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-18 16:53:25
 */
import * as api from '@/api/common'

const useRequired = () => {
  const requiredForm = ref(null)

  const initRequired = async (formCode) => {
    const res: any = await api.commonFormRequired(formCode)
    const requiredEnum = {}
    res.data.forEach((v) => {
      return (requiredEnum[v.value] = v.code)
    })
    requiredForm.value = requiredEnum
  }

  return {
    requiredForm,
    initRequired,
  }
}
export default useRequired
