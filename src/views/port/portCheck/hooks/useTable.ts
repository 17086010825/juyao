/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-20 15:53:39
 * @Description: file content
 */
import { ElMessage } from 'element-plus'
import { getApplyByUserId, portCheckList } from '@/api/port'

const useTable = () => {
  const data = ref([]) // 表格数据
  const total = ref(0) // 表格总条数
  const totalPageMoney = ref(0) // 当前页面金额合计
  const isLoading = ref(false) // 表格加载状态
  // 搜索参数
  const listParams = reactive({
    size: 20,
    current: 1,
  })

  const portFailedReason = reactive({
    data: '', // 端口绑定失败原因
    modalVisible: false, // 端口绑定失败原因 modal
  })
  /**
   * @description: 搜索前处理参数
   * @param {any} searchParams
   * @return {*}
   */
  const beforeGet = (searchParams?: any) => {
    // 用户姓名
    const userIdList2 = searchParams?.userIdList2 || {}
    if (userIdList2.length) {
      searchParams.userId = userIdList2[userIdList2.length - 1]
    }
    // 申请人部门
    const applyDeptList = searchParams?.applyDeptList || {}
    if (applyDeptList.length) {
      if (applyDeptList.length === 1) {
        searchParams.userParDeptId = applyDeptList[applyDeptList.length - 1]
      }
      if (applyDeptList.length === 2) {
        searchParams.userDeptId = applyDeptList[applyDeptList.length - 1]
      }
    }
    // 扣款人部门
    const subDeptList = searchParams?.subDeptList || {}
    if (subDeptList.length) {
      if (subDeptList.length === 1) {
        searchParams.deductionParDeptId = subDeptList[subDeptList.length - 1]
      }
      if (subDeptList.length === 2) {
        searchParams.deductionDeptId = subDeptList[subDeptList.length - 1]
      }
    }
    // 扣款人
    const userIdList = searchParams?.userIdList || {}
    if (userIdList.length) {
      searchParams.deductionUserId = userIdList[userIdList.length - 1]
    }

    // 审核人
    const checkUserIdList = searchParams.checkUserIdList
    if (checkUserIdList?.length) {
      searchParams.checkUserId = checkUserIdList[checkUserIdList.length - 1]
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
    const params = searchParams ? await beforeGet(searchParams) : {}
    const func = portCheckList
    func({ ...listParams, ...params })
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
          data.value = res.data.pageData.data
          total.value = res.data.pageData.total
          totalPageMoney.value = res.data.pageAmount
        }
      })
      .catch(() => {
        isLoading.value = false
      })
  }

  // 根据用户搜索合同
  const onUserSearch = async (searchParams) => {
    const userIdList2 = searchParams.userIdList2
    const userId = userIdList2.length ? userIdList2[userIdList2.length - 1] : ''
    if (!userId) {
      ElMessage.warning('请选择用户姓名进行查询!')
      return false
    }
    const res = await getApplyByUserId({ userId })
    if (res.code === 200) {
      const data = res.data || ''
      portFailedReason.data = data
      portFailedReason.modalVisible = true
    }
  }

  return {
    tableData: data,
    tableTotal: total,
    totalPageMoney,
    listParams,
    isLoading,
    portFailedReason,
    getTableList: get,
    onUserSearch,
  }
}

export default useTable
