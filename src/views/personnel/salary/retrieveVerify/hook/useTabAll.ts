/*
 * @Description: 工资收回审核-Tab全部
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-11 18:21:45
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-11 18:57:49
 */
import type { Ref } from 'vue'
import type * as RetrieveType from '@/views/personnel/salary/retrieveVerify/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/salary'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()

const useTabAll = (openDialog) => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      // 单据编号
      AAAAA: null,
      // 人员
      BBBBB: null,
      BBBBBList: [],
      // 部门
      CCCCC: null,
      CCCCCList: [],
      // 制单人
      DDDDD: null,
      DDDDDList: [],
      // 单据日期
      EEEEE: [],
      // 在职状态
      FFFFF: null,
      // 审核人
      GGGGG: null,
      GGGGGList: [],
      // 审核日期
      HHHHH: [],
    }
  }

  const tabState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as RetrieveType.ListSearch,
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
   * 审核通过确认框
   * @param {*} row
   */
  function handlePass(row) {
    ElMessageBox.confirm('确认审核通过吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestVerifyRetrieve(row)
      })
      .catch(() => ({}))
  }

  /**
   * 审核通过Req
   * @param {*} row
   */
  const requestVerifyRetrieve = async (row) => {
    await api.verifyRetrieve(row)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const res: any = await api.getRetrieveVerifyList(tabState.search)
    tabState.tableData = res?.data || []
    tabState.total = res?.total || 0

    tabState.tableData = [
      {
        id: '1',
        guestName: '0',
        AAAAA: 100,
        BBBBB: 100,
        CCCCC: 100,
        DDDDD: 100,
        EEEEE: 100,
        FFFFF: 100,
        GGGGG: 100,
        HHHHH: 100,
        IIIII: 100,
      },
      {
        id: '2',
        guestName: '1',
        AAAAA: 100,
        BBBBB: 100,
        CCCCC: 100,
        DDDDD: 100,
        EEEEE: 100,
        FFFFF: 100,
        GGGGG: 100,
        HHHHH: 100,
        IIIII: 100,
      },
    ]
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

export default useTabAll
