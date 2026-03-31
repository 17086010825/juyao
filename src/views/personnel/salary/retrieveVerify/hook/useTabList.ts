/*
 * @Description:工资收回审核-列表hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-19 14:51:37
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 14:13:15
 */
import type { Ref } from 'vue'
import type * as RetrieveType from '@/views/personnel/salary/retrieveVerify/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/salary'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()

const useTabList = (checkStateType) => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      checkState: null,
      code: null,
      userId: null,
      userIdList: [],
      deptId: null,
      deptIdList: [],
      makeUserId: null,
      makeUserIdList: [],
      makeTimes: [],
      flagDimission: null,
      checkUserId: null,
      checkUserIdList: [],
      checkDates: [],
    } as RetrieveType.ListSearch
  }

  const tabState = reactive({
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
    tabState.maxHeight = unref(height)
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
    tabState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabState.search = defaultSearchParams()
  }

  /** 
   * 审核通过
   * @param {*} row
   */
  const handlePass = (row: RetrieveType.TableRow) => {
    ElMessageBox.confirm('确认审核通过吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await api.verifyWageRetrieve(row.id)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  /**
   * 列表
   */
  const getList = async () => {
    tabState.search.checkState = checkStateType
    const res: any = await api.getRetrieveVerifyList(tabState.search)
    tabState.tableData = res?.data || []
    tabState.total = res?.total || 0
  }

  const init = async () => {
    await initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    tabState,
    setMaxHeight,
    refresh: getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    handlePass,
  }
}

export default useTabList
