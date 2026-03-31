import { find } from 'lodash-unified'
/*
 * @Description: 列表配置项
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-26 14:10:35
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-08 10:04:55
 */
import axios from 'axios'
import * as api from '@/api/tableColumns'
import { ElMessage } from 'element-plus'

const useTableColumns = () => {
  const columnList = reactive([] as TableColumnsType[])

  /**
   * 初始化列表配置项
   * @param {string} type
   */
  const initTableColumns = async (type: string) => {
    const res: any = await api.getCurrentColumns(type)
    const result: TableColumnsType[] = res.data || []
    // const ordList = result.sort((a, b) => {
    //   return a.fieldIndex - b.fieldIndex
    // })
    Object.assign(columnList, result)
  }

  /**
   * 更新列表配置项
   * @param {string} TABLE_COLUMNS_TYPE
   * @param {TableColumnsType[]} columnsList
   */
  const updateColumns = async (TABLE_COLUMNS_TYPE: string, columnsList: TableColumnsType[]) => {
    await api.updateMenuColumns(TABLE_COLUMNS_TYPE, columnsList)
    ElMessage.success('操作成功!')
    return true
  }

  return {
    columnList,
    initTableColumns,
    updateColumns,
  }
}
export default useTableColumns
