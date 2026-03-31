/*
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-11-11 14:37:01
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-11-11 14:47:30
 */

type ConditionType = 'add' | 'edit'

// 条件弹窗类型
const conditionType = ref<ConditionType>('add')

export const useState = () => {
  const setConditionType = (type: ConditionType) => {
    console.log(type)
    conditionType.value = type
  }

  return {
    conditionType,

    setConditionType,
  }
}
