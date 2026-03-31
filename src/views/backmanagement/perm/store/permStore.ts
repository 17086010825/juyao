/*
 * @Description: 数据权限Store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-23 14:37:15
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-31 16:29:12
 */
import type { Ref } from 'vue'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useTableColumns from '@/hook/useTableColumns'
import type * as PermType from '@/views/backmanagement/perm/types'
import * as api from '@/api/backmanagement'
import * as commonApi from '@/api/common'
import * as columnApi from '@/api/tableColumns'

// 数据权限配置项
const TABLE_COLUMNS_TYPE = 'perm_info'
const { columnList, initTableColumns } = useTableColumns()

export const usePermStore = defineStore('permStore', () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: '',
      permName: '',
      permDescribe: '',
    }
  }

  const permState = reactive({
    maxHeight: 0,
    total: 0,
    listSearch: defaultSearchParams() as PermType.ListSearch,
    tableData: [],
  })

  // 基础信息
  const permDialogState = reactive({
    id: null,
    type: null,
    visible: false,
  })

  // 分配权限
  const assignPermDialogState = reactive({
    id: null,
    type: null as PermType.AssignPermDialogType,
    visible: false,
    menuTree: [],
    deptTree: [],
  })

  // 选择成员
  const chooseMemberState = reactive({
    id: null,
    permName: null,
    visible: false,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    permState.maxHeight = unref(height)
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    permState.listSearch.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    permState.listSearch.size = size
    getList()
  }

  /**
   * 打开数据权限弹窗
   * @param {PermType.OpenPermDialog} obj
   */
  function openPermDialog(obj: PermType.OpenPermDialog) {
    permDialogState.id = obj.id
    permDialogState.type = obj.type
    permDialogState.visible = true
  }

  /**
   *
   * 关闭数据权限弹窗
   */
  function closePermDialog() {
    permDialogState.id = null
    permDialogState.type = null
    permDialogState.visible = false
  }

  /**
   * 打开选择成员dialog
   * @param {PermType.TableRow} row
   */
  function handleChooseMember(row: PermType.TableRow) {
    chooseMemberState.id = row.id
    chooseMemberState.permName = row.permName
    chooseMemberState.visible = true
  }

  /**
   * 关闭选择成员dialog
   */
  function closeChooseMemberDialog() {
    chooseMemberState.id = null
    chooseMemberState.permName = null
    chooseMemberState.visible = false
  }

  /**
   * 删除
   * @param {string} datePermId
   */
  function handleDelete(row: PermType.TableRow) {
    ElMessageBox.confirm('删除后所有成员都将失去改权限，是否继续?', '删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestDeletePerm(row.id, row.version)
      })
      .catch()
  }

  /**
   * 职务列表Req
   */
  const getList = async () => {
    const res: any = await api.getPermList(permState.listSearch)
    permState.tableData = res.data || []
    permState.total = res.total
  }

  // 获取公共部门数
  const requestDeptTree = async () => {
    const res: any = await api.permDeptList()
    return res.data || []
  }

  /**
   * 新增数据权限Req
   * @param {PermType.AddPerm} form
   */
  const requestSavePerm = async (form: PermType.PermDialogForm) => {
    await api.savePerm(form)
    ElMessage.success('操作成功!')
    closePermDialog()
    getList()
  }

  /**
   * 获取数据权限信息
   * @param {number} permId
   * @return {*}
   */
  const requestPermInfo = async (permId: string) => {
    const res: any = await api.getPermInfo(permId)
    return res.data || {}
  }

  /**
   * 更新数据权限
   * @param {PermType.UpdatePerm} form
   */
  const requestUpdatePerm = async (form: PermType.PermDialogForm) => {
    console.log('params:', form)
    await api.updatePerm(form.id, form)
    ElMessage.success('操作成功!')
    closePermDialog()
    getList()
  }

  /**
   * 更新列表配置项
   * @param {TableColumnsType[]} columnsList
   */
  const requestColumnsChange = async (columnsList: TableColumnsType[]) => {
    console.log('params:', columnsList)
    await columnApi.updateMenuColumns(TABLE_COLUMNS_TYPE, columnsList)
    ElMessage.success('操作成功!')
    initColumns()
    getList()
  }

  /**
   * 删除Req
   * @param {string} id
   * @param {number} version
   */
  const requestDeletePerm = async (id: string, version: number) => {
    console.log('params:', id, version)
    await api.deletePerm(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 查询所有用户成员
   */
  const requestPermMembers = async (permId: string) => {
    // 已勾选的数据
    const res1: any = await api.checkedPermUser(permId)

    // 所有的用户数据
    const res2: any = await commonApi.commonUserList()

    // 设置主键id
    return {
      transferData: res2.data || [],
      transferDefaultChecked: res1.data || [],
    }
  }

  /**
   * 保存选择成员
   * @param {string} permId
   * @param {string[]} ids
   */
  const requestSavePermChooseMembers = async (permId: string, ids: string[]) => {
    await api.savePermChooseMember(permId, ids)
    ElMessage.success('操作成功!')
    closeChooseMemberDialog()
    getList()
  }

  return {
    permState,
    permDialogState,
    assignPermDialogState,
    chooseMemberState,
    columnList,
    initColumns,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleDelete,
    handleChooseMember,
    closeChooseMemberDialog,
    openPermDialog,
    requestSavePerm,
    requestPermInfo,
    requestUpdatePerm,
    getList,
    closePermDialog,
    requestColumnsChange,
    requestPermMembers,
    requestSavePermChooseMembers,
  }
})
