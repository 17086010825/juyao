/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2023-01-02 09:25:37
 * @Description: file content
 */
import { ElMessage } from 'element-plus'
import { getStoreLeaseList } from '@/api/shopRent'
import * as columnApi from '@/api/tableColumns'
import useTableColumns from '@/hook/useTableColumns'
const { columnList, initTableColumns } = useTableColumns()
const useTable = () => {
  const data = ref([]) // 表格数据
  const total = ref(0) // 表格总条数
  const isLoading = ref(false) // 表格加载状态
  // 搜索参数
  const listParams = reactive({
    size: 20,
    current: 1,
  })

  const TABLE_COLUMNS_TYPE = 'store_leasing'
  /**
   * @description: 获取搜索
   * @param {any} searchParams
   * @return {*}
   */
  const get = (searchParams?: any) => {
    const toExamineInter = searchParams?.toExamineInter
    if (searchParams) {
      searchParams.toExamine = toExamineInter === 2 ? null : toExamineInter
    }

    getStoreLeaseList({ ...listParams, ...searchParams }).then((res: any) => {
      if (res.code === 200) {
        data.value = res.data
        total.value = res.total
      }
    })
  }
  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }
  /**
   * 更新列表配置项
   * @param {TableColumnsType[]} columnsList
   */
  const requestColumnsChange = async (columnsList: TableColumnsType[]) => {
    await columnApi.updateMenuColumns(TABLE_COLUMNS_TYPE, columnsList)
    ElMessage.success('操作成功!')
    initColumns()
    get()
  }
  return {
    tableData: data,
    tableTotal: total,
    listParams,
    isLoading,
    getTableList: get,
    columnList,
    initColumns,
    requestColumnsChange,
  }
}

export default useTable
