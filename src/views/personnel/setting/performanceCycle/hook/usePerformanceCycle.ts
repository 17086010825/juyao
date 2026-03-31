/*
 * @Description: 业绩周期
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-27 13:18:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-17 10:44:16
 */
import type { Ref } from 'vue'
import type * as CycleType from '@/views/personnel/setting/performanceCycle/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'

const usePerformanceCycle = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 批次号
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
   * 获取业绩周期列表
   */
  const getList = async () => {
    const res: any = await api.getPerformanceList(cycleState.search)
    cycleState.tableData = res.data || []
    cycleState.total = res.total || 0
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
        await api.deletePerformanceCycle(row.id, row.version)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch()
  }

  /**
   * 初始化
   */
  const init = () => {
    getList()
  }

  return {
    cycleState,
    getList,
    init,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    handleDelete,
  }
}

export default usePerformanceCycle
