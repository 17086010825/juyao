/*
 * @Description:结算周期
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-28 16:13:40
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-17 14:52:46
 */
import type { Ref } from 'vue'
import type * as CycleType from '@/views/personnel/setting/closePerformance/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'

const useClosePerformance = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      batchNumber: null,
    }
  }

  const cycleState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as CycleType.PerformanceCycleSearch,
    tableData: [],
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    cycleState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    cycleState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    cycleState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    cycleState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    cycleState.search = defaultSearchParams()
  }

  /**
   * 删除业绩周期批次
   * @param {CycleType.TableRow} row
   */
  const handleDelete = (row: CycleType.TableRow) => {
    ElMessageBox.confirm('确认删除该批次吗?', '删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await api.deleteClosePerformanceCycle(row.id, row.version)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch()
  }

  /**
   * 获取业绩周期列表
   */
  const getList = async () => {
    const res: any = await api.getClosePerformanceList(cycleState.search)
    cycleState.tableData = res.data || []
    cycleState.total = res.total || 0
  }

  /**
   * 初始化
   */
  const init = () => {
    getList()
  }

  return {
    init,
    cycleState,
    getList,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    handleDelete,
  }
}

export default useClosePerformance
