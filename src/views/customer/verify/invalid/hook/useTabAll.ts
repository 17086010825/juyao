/*
 * @Description:无效客源-全部Tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 15:35:11
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-22 12:56:02
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/verify/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()
const useTabAll = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 审核状态 全部不传， 0带审核 1已通过 2驳回
      checkStatus: null,
      // 客源
      guestInfo: null,
      // 需求类型
      demandType: [],
      // 申请人
      brokerId: [],
      brokerIds: [],
      // 申请人部门
      brokerDeptId: [],
      brokerDeptIds: [],
      // 无效原因
      invalidType: null,
      // 申请时间
      invalidApplyTime: [],
      // 审核时间
      invalidAuditTime: [],
    }
  }

  const invalidState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as CustomerType.InvalidTabAllSearch,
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
    invalidState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    invalidState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    invalidState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    invalidState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    invalidState.search = defaultSearchParams()
  }

  /**
   * 审核通过
   * @param {CustomerType.TableRow} row
   */
  function handlePass(row: CustomerType.TableRow) {
    ElMessageBox.confirm('确认审核通过吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestPass(row.recordId, row.version)
      })
      .catch(() => ({}))
  }

  // 列表
  const getList = async () => {
    const res: any = await api.getInvalidList(invalidState.search)
    invalidState.tableData = res.data || []
    invalidState.total = res.total || 0
  }

  /**
   * 审核通过
   * @param {string} recordId
   * @param {number} version
   */
  const requestPass = async (recordId: string, version: number) => {
    await api.invalidCustomerPass({ recordId, version })
    ElMessage.success('操作成功!')
    getList()
  }

  return {
    invalidState,
    enumMap,
    initEnums,
    setMaxHeight,
    getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    handlePass,
  }
}

export default useTabAll
