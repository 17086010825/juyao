/*
 * @Description: 个人中心-经纪人积分历史记录-列表hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 13:53:31
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 13:57:19
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'

const useScoreHistory = () => {
  const listState = reactive({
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
   * 个人中心-经纪人分历史记录-列表
   */
  const getList = async () => {
    const res: any = await api.getScoreList(listState.search)
    listState.total = res.total || 0
    listState.tableData = res.data || [
      {
        id: 1,
        AAAAA: '二道区-勇士A店',
      },
    ]
  }

  /**
   * 初始化
   */
  const init = () => {
    getList()
  }

  return {
    init,
    listState,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
  }
}

export default useScoreHistory
