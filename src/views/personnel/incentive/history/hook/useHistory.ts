import { TableRow } from './../../../salary/settlement/types'
/*
 * @Description: 奖励记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-29 20:20:11
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 15:30:20
 */
import type { Ref } from 'vue'
import type * as HistoryType from '@/views/personnel/incentive/history/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/personnel'

const { initEnum, enumMap } = useEnum()
const useHistory = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 奖励编号
      awardCode: null,
      // 被奖励人
      userId: null,
      userIdList: [],
      // 被奖励人部门
      deptId: null,
      deptIdList: [],
      // 发放状态
      grantState: null,
      // 审核状态
      checkState: null,
      // 录入方式
      makeWay: null,
      // 录入人
      makeUserId: null,
      makeUserIdList: [],
      // 录入日期
      makeDateList: [],
    }
  }

  const historyState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as HistoryType.ListSearch,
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
    historyState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    historyState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    historyState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    historyState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    historyState.search = defaultSearchParams()
  }

  /**
   * 撤回确认框
   */
  function handleRecall(row: HistoryType.TableRow) {
    ElMessageBox.confirm('确认撤回本条记录吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestRecallIncentive(row.id, row.version)
      })
      .catch(() => ({}))
  }

  /**
   * 删除确认框
   *
   */
  function handleDelete(row: HistoryType.TableRow) {
    ElMessageBox.confirm('确认删除本条记录吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestDeleteIncentive(row.id, row.version)
      })
      .catch(() => ({}))
  }

  /**
   * 撤回
   * @param {*} row
   */
  const requestRecallIncentive = async (id: string, version: number) => {
    await api.recallIncentive(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 删除
   * @param {*} row
   */
  const requestDeleteIncentive = async (id: string, version: number) => {
    await api.deleteIncentive(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 获取奖励记录列表
   */
  const getList = async () => {
    const res: any = await api.getIncentiveList(historyState.search)
    historyState.total = res.total || 0
    historyState.tableData = res.data || []
  }

  const init = () => {
    initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    handleDelete,
    historyState,
    handleRecall,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    refresh: getList,
  }
}

export default useHistory
