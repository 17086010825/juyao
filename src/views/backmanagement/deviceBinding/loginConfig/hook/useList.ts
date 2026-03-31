/*
 * @Description: 设备绑定-登录配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 10:00:05
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 14:25:34
 */
import type { Ref } from 'vue'
import type * as ConfigType from '@/views/backmanagement/deviceBinding/loginConfig/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/backmanagement'

const useList = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 账号名称
      userName: null,
      // 所属部门
      deptId: null,
      deptIdList: [],
      // PC登录限制
      flagRestrict: null,
      // App登录限制
      flagAppRestrict: null,
    }
  }

  const tabState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as ConfigType.ListSearch,
    tableData: [],
    flagPcRestrict: 0,
    flagAppRestrict: 0,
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
   * 获取pc设备审核列表
   */
  const getList = async () => {
    const res: any = await api.getLoginConfigList(tabState.search)
    const data = res.data || {}
    const pageData = data.pageData || {}
    tabState.flagPcRestrict = data.flagRestrict
    tabState.flagAppRestrict = data.flagAppRestrict
    tabState.total = pageData.total || 0
    tabState.tableData = pageData.data || []
  }

  /**
   * 变更全部账号的登录限制
   * @param {('pc' | 'app')} type
   * @param {number} switchVal
   */
  const handleTopChange = async (type: 'pc' | 'app', switchVal: number) => {
    const fetchFn =
      type === 'pc' ? api.changePcAllRestrict : api.changeAppAllRestrict
    await fetchFn(switchVal)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 变更某个账号的登录限制
   * @param {('pc' | 'app')} type
   * @param {ConfigType.TableRow} row
   */
  const handleChangeRestrict = async (
    type: 'pc' | 'app',
    row: ConfigType.TableRow,
  ) => {
    const flagRestrict = type === 'pc' ? row.flagRestrict : row.flagAppRestrict
    const fetchFn =
      type === 'pc' ? api.changePcRowRestrict : api.changeAppRowRestrict
    await fetchFn(row.id, row.version, flagRestrict)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 删除
   * @param {*} row
   */
  const handleDelete = (row) => {
    ElMessageBox.confirm('删除后不可恢复，确认删除吗?', '提示', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning',
    })
      .then(async () => {
        await api.deleteLoginWhite(row.id, row.version)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  const init = () => {
    getList()
  }

  return {
    init,
    tabState,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    refresh: getList,
    handleDelete,
    handleTopChange,
    handleChangeRestrict,
  }
}

export default useList
