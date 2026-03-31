/*
 * @Description: 列表配置项
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-27 14:34:32
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-07 20:28:38
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Ref } from 'vue'
import * as api from '@/api/tableColumns'
import type * as ColumnsType from '@/views/backmanagement/columns/types'

export const useColumnsStore = defineStore('columns', () => {
  const columnsState = reactive({
    isEditing: false,
    maxHeight: 0,
    fieldType: 'staff_info',
    list: [],
    fieldTypeList: [],
    dialogVisible: false,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    columnsState.maxHeight = unref(height)
  }

  /**
   * 删除配置项
   * @param {number} id
   */
  function handleDelete(id: number) {
    ElMessageBox.confirm('确认删除该配置项吗?', '删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestDeleteMenu(id)
      })
      .catch()
  }

  /**
   * 更新配置项确认框
   */
  function handleUpdate() {
    ElMessageBox.confirm('确认更新整个配置项吗?', '更新', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        const list = columnsState.list.map((v, i) => ({
          ...v,
          fieldIndex: i + 1,
        }))
        requestUpdateColumns(list)
      })
      .catch()
  }

  /**
   * 取消编辑
   */
  function handleCancelUpdate() {
    columnsState.isEditing = false
    getList()
  }

  /**
   * 打开新增配置项弹窗
   */
  function openAddColumnsDialog() {
    columnsState.dialogVisible = true
  }

  /**
   * 关闭新增配置项弹窗
   */
  function closeAddColumnsDialog() {
    columnsState.dialogVisible = false
  }

  /**
   * 删除配置项Req
   * @param {number} id
   */
  const requestDeleteMenu = async (id: number) => {
    await api.deleteColumn(id)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   *初始化相关枚举
   */
  const initEnums = async () => {
    const res: any = await api.getEnumsByName('ListShowType')
    columnsState.fieldTypeList = res.data || []
  }

  /**
   * 获取配置项Req
   */
  const getList = async () => {
    const res: any = await api.getColumnsList(columnsState.fieldType)
    columnsState.list = res.data || []
  }

  /**
   * 新增配置项Req
   * @param {ColumnsType.SaveColumns} form
   */
  const requestAddColumns = async (form: ColumnsType.SaveColumns) => {
    console.log('params:', form)
    await api.addColumns(form)
    ElMessage.success('操作成功!')
    closeAddColumnsDialog()
    getList()
  }

  /**
   * 更新配置项Req
   * @param {ColumnsType.UpdateColumns[]} list
   */
  const requestUpdateColumns = async (list: ColumnsType.UpdateColumns[]) => {
    await api.updateColumns(columnsState.fieldType, list)
    columnsState.isEditing = false
    ElMessage.success('操作成功!')
    getList()
  }

  return {
    columnsState,
    setMaxHeight,
    handleDelete,
    handleUpdate,
    handleCancelUpdate,
    openAddColumnsDialog,
    closeAddColumnsDialog,
    requestAddColumns,
    getList,
    initEnums,
  }
})
