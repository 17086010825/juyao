/*
 * @Description: app设备审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-14 13:34:38
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 17:53:11
 */
import type { Ref } from 'vue'
import type * as VerifyType from '@/views/backmanagement/deviceBinding/app/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/backmanagement'

const useList = (checkStatus) => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 审核状态 1:待审核；3：审核通过；4：审核驳回
      checkStatus: null,
      // 申请人
      registerUserId: null,
      registerUserIdList: [],
      // 所属部门
      registerDeptId: null,
      registerDeptIdList: [],
      // 登录账号
      registerUserName: null,
      // 手机号
      appPhone: null,
      // 设备码
      appDeviceCode: null,
      // 申请时间
      registerDate: [],
      // 审核日期
      checkDate: [],
      // 审核人
      checkUserId: null,
      checkUserIdList: [],
    }
  }

  const tabState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as VerifyType.ListSearch,
    tableData: [],
    checkedList: [],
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
    tabState.search.checkStatus = checkStatus
  }

  /**
   * 获取pc设备审核列表
   */
  const getList = async () => {
    tabState.search.checkStatus = checkStatus
    const res: any = await api.getDeviceBindingAppList(tabState.search)
    tabState.total = res.total || 0
    tabState.tableData = res.data || []
  }

  /**
   * 删除
   * @param {*} row
   */
  const handleDelete = (row) => {
    ElMessageBox.confirm(
      '删除后该设备将不可登录系统,确认要继续删除吗?',
      '提示',
      {
        cancelButtonText: '取消',
        confirmButtonText: '确定',
        type: 'warning',
      },
    )
      .then(async () => {
        await api.deleteBinding(row.id, row.version)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  /**
   * 审核成功
   * @param {*} row
   */
  const handleVerifySuccess = (row) => {
    ElMessageBox.confirm('确认审核成功吗?', '提示', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning',
    })
      .then(async () => {
        const params = {
          id: row.id,
          version: row.version,
        }
        await api.verifyBindingPass(params)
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
    handleVerifySuccess,
  }
}

export default useList
