/*
 * @Description: menu-table-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-13 10:59:57
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-09-14 08:44:15
 */

import * as api from '@/api/backmanagement'

const useTable = () => {
  const defaultSearch = {
    current: 1,
    size: 10,
  }

  const total = ref(0)
  const maxHeight = ref(0)
  const searchParams = reactive(defaultSearch)
  const tableList = ref([])

  /**
   * change页码
   */
  function handleCurrentChange(page) {
    searchParams.current = page
    getData()
  }

  function setMaxHeight(height: any) {
    maxHeight.value = unref(height)
  }

  /**
   * 获取菜单列表
   */
  const getData = async () => {
    const res: any = await api.menuList()
    console.log('res::::', res)

    tableList.value = res.data?.records ?? []
    total.value = res.data?.total ?? 0
  }

  return {
    total,
    searchParams,
    maxHeight,
    tableList,
    getData,
    setMaxHeight,
    handleCurrentChange,
  }
}

export default useTable
