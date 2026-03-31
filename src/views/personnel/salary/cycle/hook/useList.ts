/*
 * @Description: 周期业绩工资明细
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-04 16:51:55
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-06 08:28:46
 */
import type { Ref } from 'vue'
import type * as CycleType from '@/views/personnel/salary/cycle/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/salary'

const { initEnum, enumMap } = useEnum()
const useList = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      date: null
    }
  }
  const listState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as CycleType.ListSearch,
    tableData: [],
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    listState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    listState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    listState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    listState.search.current = 1
    getList()
  }

  /**
   * 获取周期业绩工资列表
   */
  const getList = async () => {
    const res: any = await api.getCycleList(listState.search)
    listState.total = res.total || 0
    listState.tableData = res.data || [
      {
        id: 1,
        version: 1,
        AAAAA: '跟个呵呵',
      },
    ]
  }

  const init = () => {
    initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    listState,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    refresh: getList,
  }
}
export default useList
