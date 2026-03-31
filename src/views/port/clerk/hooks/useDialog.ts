/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-15 16:24:17
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-03 08:35:15
 * @FilePath: \juyao-platform\src\views\port\clerk\hooks\useDialog.ts
 * @Description: dialog 函数
 */
import { getUndistributedShop } from '@/api/port'
const useDialog = () => {
  const state = reactive({
    loading: false,
    visible: true,
    form: {},
    deptSelect: '',
    isIndeterminate: false,
    checkAll: false,
    deptList: [], // 大区
    shopList: [], // 大区下门店
    checkedShops: [],
    clearFlag: false,
    checkedShopsShow: [],
    userId: [],
  })

  // 根据大区选择门店
  const onDeptSelect = async () => {
    state.isIndeterminate = false
    state.checkAll = false

    const { deptSelect, data = {} } = state
    const response = await getUndistributedShop({
      setClerkPortId: data.setClerkPortId,
      parDeptId: deptSelect,
    })
    if (response.code === 200) {
      state.shopList = response.data || []
      const arrList = []
      for (let i = 0; i < state.checkedShops.length; i++) {
        for (let j = 0; j < state.shopList.length; j++) {
          if (state.checkedShops[i].depId === state.shopList[j].depId) {
            state.checkedShops[i] = state.shopList[j]
            arrList.push(state.checkedShops[i])
          }
        }
      }
      // 已存在则勾选
      if (arrList.length && arrList.length !== state.shopList.length) state.isIndeterminate = true
      state.checkAll = arrList.length === state.shopList.length
    }
  }

  // 全选（取消全选）
  const handleCheckAllChange = (val) => {
    let arrNew = val ? state.shopList : []
    state.isIndeterminate = false
    arrNew = arrNew.concat(state.checkedShops)
    if (val) {
      state.checkedShops = unique(arrNew)
    } else {
      for (let j = 0; j < state.shopList.length; j++) {
        for (let i = 0; i < state.checkedShops.length; i++) {
          if (state.checkedShops[i].depId === state.shopList[j].depId) {
            state.checkedShops.splice(i, 1)
            break
          }
        }
      }
    }
  }

  const handleCheckedChange = (value) => {
    const checkedCount = value.length
    state.checkAll = checkedCount === state.shopList.length
    state.isIndeterminate = checkedCount > 0 && checkedCount < state.shopList.length
  }

  // 去重
  const unique = (arr) => {
    return Array.from(new Set(arr))
  }

  return {
    state,
    onDeptSelect,
    handleCheckAllChange,
    handleCheckedChange,
  }
}
export default useDialog
