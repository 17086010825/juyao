import type { Ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/bond'

const { initEnum, enumMap } = useEnum()

const useBeginning = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 单据类型 1:单据编号 2:用户编号
      codeType: 1,
      // 编号
      code: null,
      // 人员选择类型 1:用户姓名 2:审核人
      userType: 1,
      selectUserIds: [],
      selectUserId: null,
      // 日期类型 1:录入时间 2:审核时间
      dateType: 1,
      // 日期
      dates: [],
      //类型搜索  1:保证金 2:储备金
      bondType: null,
      // 部门id
      deptIds: [],
      deptId: null,
    }
  }

  const beginningState = reactive({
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
    beginningState.maxHeight = unref(height)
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
    beginningState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    beginningState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    beginningState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    beginningState.search = defaultSearchParams()
  }

  /**
   * @description: 审核
   * @param {*} id
   * @return {*}
   */
  const handleCheck = (id: string) => {
    ElMessageBox.confirm('是否确认审核该数据？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        requestVerifyBeginning(id)
      })
      .catch()
  }

  /**
   * @description: 删除
   * @param {*} id
   * @return {*}
   */
  const handleDelete = (id, version) => {
    ElMessageBox.confirm('确定删除此项?', '提示', {
      distinguishCancelAndClose: true,
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestDeleteBeginning(id, version)
      })
      .catch(() => {})
  }

  /**
   * 期初审核
   * @param {string} id
   */
  const requestVerifyBeginning = async (id: string) => {
    await api.verifyBeginningStatus(id)
    ElMessage({ message: '审核成功！', type: 'success' })
    getList()
  }

  /**
   * 删除保证金
   *
   * @param {string} id
   * @param {number} version
   */
  const requestDeleteBeginning = async (id: string, version: number) => {
    await api.deleteBond(id, version)
    ElMessage({
      type: 'success',
      message: '删除成功!',
    })
    getList()
  }

  /**
   * 列表
   */
  const getList = async () => {
    console.log('params::::>>>', beginningState.search)
    const res: any = await api.beginBondList(beginningState.search)
    beginningState.tableData = res.data?.pageData?.data ?? []
    beginningState.total = res.data?.pageData?.total ?? []
  }

  return {
    beginningState,
    getList,
    setMaxHeight,
    handleReset,
    handleSearch,
    handleSizeChange,
    handleCurrentChange,
    handleCheck,
    handleDelete,
  }
}

export default useBeginning
