/*
 * @Description: 经纪人积分 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 12:59:46
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 13:29:27
 */
import { ElMessage } from 'element-plus'
import type * as TabInfoType from '@/views/backmanagement/personalCenter/types'
import * as api from '@/api/backmanagement'

const useTabInfo = () => {
  const tabState = reactive({
    baseInfo: {},
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: {
      current: 1,
      size: 10,
    },
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    tabState.search.current = current
    getScoreList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabState.search.size = size
    getScoreList()
  }

  /**
   * 获取个人中心-基本信息
   */
  const getBaseInfo = async () => {
    const res: any = await api.getPersonalInfo()
    tabState.baseInfo = res.data || {}
  }

  /**
   * 获取个人中心-经纪人分列表
   */
  const getScoreList = async () => {
    const res: any = await api.getScoreList(tabState.search)
    tabState.total = res.total || 0
    tabState.tableData = res.data || []
  }

  /**
   * 获取个人中心-经纪人分列表
   */
  const getCoinList = async () => {
    const res: any = await api.getCoinList(tabState.search)
    tabState.total = res.total || 0
    tabState.tableData = res.data || []
  }

  /**
   * 初始化
   * @param {TabInfoType.TabType} tabType
   */
  const init = (tabType: TabInfoType.TabType) => {
    if (tabType === 'TabBase') getBaseInfo()

    if (tabType === 'TabScore') getScoreList()

    if (tabType === 'TabCoin') getCoinList()
  }

  return {
    init,
    tabState,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
  }
}

export default useTabInfo
