/*
 * @Description:业绩工资-工资收回
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-11 15:51:29
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 13:52:57
 */
import type { Ref } from 'vue'
import type * as RetrieveType from '@/views/personnel/salary/retrieve/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/salary'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()

const useList = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      code: null,
      userId: null,
      userIdList: [],
      deptId: null,
      deptIdList: [],
      makeUserId: null,
      makeUserIdList: [],
      makeTimes: [],
      flagDimission: null,
    } as RetrieveType.ListSearch
  }

  const listState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams(),
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    listState.maxHeight = unref(height)
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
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
   * 重置查询条件
   */
  function handleReset() {
    listState.search = defaultSearchParams()
  }

  /**
   * 撤回操作
   * @param {RetrieveType.TableRow} row
   */
  const handleWithdraw = (row: RetrieveType.TableRow) => {
    ElMessageBox.confirm(`是否执行撤回操作?`, '提示', {
      distinguishCancelAndClose: true,
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await api.retrieveSalaryWithdraw(row.id)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  /**
   * 列表
   */
  const getList = async () => {
    const res: any = await api.retrieveSalaryList(listState.search)
    listState.tableData = res?.data || []
    listState.total = res?.total || 0
  }

  const init = async () => {
    await initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    listState,
    setMaxHeight,
    refresh: getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    handleWithdraw,
  }
}

export default useList
