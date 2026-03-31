/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 20:19:44
 * @Description: file content
 */

import { otherOrdeListDetail } from '@/api/cost'
import * as commonApi from '@/api/common'
import { getTreeNodePath } from '@/utils/utils'

const useTable = () => {
  const data = ref({
    id: null,
    // 审核状态
    checkStatus: 0,
    // 付款状态
    paymentStatus: 0,
    // header
    voucherCode: '',
    voucherTime: '',
    voucherCodePaper: '',
    payeeName: '',
    payeeAccount: '',
    //footer
    createByName: '',
    auditUserName: '',
    payer: '',
    paymentAccount: '',
    keepAccounts: '',
    fnumber: '',
  }) // 表格数据
  const tableData = ref([]) // 表格数据
  const total = ref(0) // 表格总条数
  const isLoading = ref(false) // 表格加载状态
  // 搜索参数
  const listParams = reactive({
    size: 1,
    current: 1,
  })

  const beforeGet = (searchParams) => {
    if (!searchParams) {
      return {}
    }
    return searchParams
  }

  /**
   * @description: 获取搜索
   * @param {any} searchParams
   * @return {*}
   */
  const get = async (searchParams?: any) => {
    isLoading.value = true
    const params = await beforeGet(searchParams)
    otherOrdeListDetail({ ...listParams, ...params })
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
          data.value = res.data[0] || {}
          tableData.value = res.data[0]?.detail || []
          total.value = res.total
          commonApi.commonDeptTree().then((res) => {
            tableData.value.forEach((row) => {
              const path = getTreeNodePath(res.data, row.departmentId, 'id')
              row.deptIdList = path || []
            })
          })
        }
      })
      .catch(() => {
        isLoading.value = false
      })
  }
  return {
    data,
    tableData,
    tableTotal: total,
    listParams,
    isLoading,
    getTableList: get,
  }
}

export default useTable
