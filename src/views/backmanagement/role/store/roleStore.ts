/*
 * @Description:roleStore
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-22 10:57:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-01 15:59:00
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Ref } from 'vue'
import useTableColumns from '@/hook/useTableColumns'
import * as columnApi from '@/api/tableColumns'
import * as commonApi from '@/api/common'
import * as api from '@/api/backmanagement'
import type * as RoleType from '@/views/backmanagement/role/types'

// 角色配置项
const TABLE_COLUMNS_TYPE = 'role_info'
const { columnList, initTableColumns } = useTableColumns()

export const useRoleStore = defineStore('role', () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
    }
  }

  const roleState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    // FIXME:看下爆红
    listSearch: defaultSearchParams() as ListSearchType,
  })

  // 新增&&编辑Dialog
  const roleDialogState = reactive({
    id: null,
    type: null as RoleType.RoleDialogType,
    visible: false,
  })

  // 分配菜单
  const assignMenuState = reactive({
    id: null,
    type: null as RoleType.AssignMenuDialogType,
    visible: false,
    treeList: [] as RoleType.TreeList[],
    checked: [] as string[],
  })

  // 选择成员
  const chooseMemberState = reactive({
    id: null,
    visible: false,
    roleName: null,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    roleState.maxHeight = unref(height)
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  /**
   * 打开 新增&&编辑角色Dialog
   */
  function openRoleDialog(dialog: RoleType.OpenRoleDialog) {
    roleDialogState.id = dialog.id || null
    roleDialogState.type = dialog.type
    roleDialogState.visible = true
  }

  /**
   * 关闭新增&&编辑角色Dialog
   */
  function closeRoleDialog() {
    roleDialogState.id = null
    roleDialogState.type = null
    roleDialogState.visible = false
  }

  /**
   * 打开分配菜单弹窗
   * @param {number} roleId
   */
  function openAssignMenuDialog(dialog: RoleType.OpenAssignMenuDialog) {
    assignMenuState.id = dialog?.row?.id
    assignMenuState.type = dialog.type
    assignMenuState.visible = true
  }

  /**
   * 初始化树形数据
   */
  async function initMenuTree(type: string) {
    const fetchTreeFun = type === 'pc' ? requestMenuTree : requestAppMenuTree
    const fetchCheckedFun = type === 'pc' ? requestCheckedTree : requestAppCheckedTree
    const treeList = await fetchTreeFun()
    const checked = await fetchCheckedFun(assignMenuState.id)
    assignMenuState.treeList = treeList
    assignMenuState.checked = checked
  }

  /**
   * 关闭分配菜单弹窗
   */
  function closeAssignMenuDialog() {
    assignMenuState.id = null
    assignMenuState.type = null
    assignMenuState.visible = false
  }

  /**
   * 选择成员Dialog
   * @param {string} roleId
   */
  function openChooseMemberDialog(roleId: string, roleName: string) {
    chooseMemberState.id = roleId
    chooseMemberState.visible = true
    chooseMemberState.roleName = roleName
  }

  /**
   * 关闭选择成员Dialog
   */
  function closeChooseMemberDialog() {
    chooseMemberState.id = null
    chooseMemberState.visible = false
    chooseMemberState.roleName = null
  }

  /**
   *删除角色信息
   * @param {RoleType.TableRow} row
   */
  function handleDelete(row: RoleType.TableRow) {
    ElMessageBox.confirm('删除后所有成员将不属于该角色，是否继续?', '删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestDeleteRole(row.id, row.version)
      })
      .catch()
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    roleState.listSearch.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    roleState.listSearch.size = size
    getList()
  }

  /**
   * 获取角色列表 Req
   */
  const getList = async () => {
    const res: any = await api.getRoleList(roleState.listSearch)
    roleState.total = res.total || 0
    roleState.tableData = res.data || []
  }

  /**
   * 新增角色 Req
   * @param {RoleType.AddRole} form
   */
  const requestSaveRole = async (form: RoleType.RoleDialogForm) => {
    await api.addRole(form)
    ElMessage.success('操作成功!')
    closeRoleDialog()
    getList()
  }

  /**
   * 根据角色id获取角色信息
   * @param {string} roleId
   */
  const requestRoleInfo = async (roleId: string) => {
    const res: any = await api.getRoleInfo(roleId)
    return res.data || {}
  }

  /**
   * 编辑角色信息 Req
   * @param {RoleType.EditRole} form
   */
  const requestUpdateRole = async (form: RoleType.RoleDialogForm) => {
    console.log('params:', form)
    await api.updateRole(form.id, form)
    ElMessage.success('操作成功!')
    closeRoleDialog()
    getList()
  }

  /**
   * PC: 根据所有菜单tree
   */
  const requestMenuTree = async () => {
    const res: any = await commonApi.commonMenuTree()
    return res.data || []
  }

  /**
   * App: 根据所有菜单tree
   */
  const requestAppMenuTree = async () => {
    const res: any = await commonApi.commonAppMenuTree()
    return res.data || []
  }

  /**
   * 根据角色获取当前选中的菜单
   * @param {string} roleId
   */
  const requestCheckedTree = async (roleId: string) => {
    const res: any = await api.getRoleMenuTreeList(roleId)
    return res.data || []
  }

  /**
   * 根据角色获取当前选中的菜单
   * @param {string} roleId
   */
  const requestAppCheckedTree = async (roleId: string) => {
    const res: any = await api.getAppRoleMenuTreeList(roleId)
    return res.data || []
  }

  /**
   * PC-角色分配菜单 REQ
   * @param {string} roleId
   * @param {string[]} menuIds
   */
  const requestSaveAssignMenu = async (roleId: string, data: object) => {
    console.log('params:', roleId, data)
    await api.saveAssignMenu(roleId, data)
    ElMessage.success('操作成功!')
    closeAssignMenuDialog()
    getList()
  }

  /**
   * App-角色分配菜单 REQ
   * @param {string} roleId
   * @param {string[]} menuIds
   */
  const requestAppSaveAssignMenu = async (roleId: string, menuIds: string[]) => {
    console.log('params:', roleId, menuIds)
    await api.saveAppAssignMenu(roleId, menuIds)
    ElMessage.success('操作成功!')
    closeAssignMenuDialog()
    getList()
  }

  /**
   * 获取选择用户列表
   *
   * @param {string} roleId
   */
  const requestRoleMembers = async (roleId: string) => {
    // 已勾选的数据
    const res1: any = await api.checkedRoleUser(roleId)

    // 所有的用户数据
    const res2: any = await api.commonUserList()

    // 设置主键id
    return {
      transferData: (res2.data || []).map((v) => ({ ...v, id: v.userId })),
      transferDefaultChecked: (res1.data || []).map((v) => v),
    }
  }

  /**
   * 保存选择成员 Req
   * @param {Array<number>} ids
   */
  const requestSaveChooseMembers = async (roleId: string, ids: Array<string>) => {
    console.log('params:', ids)
    await api.saveRoleChooseMembers(roleId, ids)
    ElMessage.success('操作成功!')
    closeChooseMemberDialog()
    getList()
  }

  /**
   *删除角色Req
   * @param {number} id
   * @param {number} version
   */
  const requestDeleteRole = async (id: string, version: number) => {
    console.log('params:', id, version)
    await api.deleteRole(id, version)
    ElMessage.success('操作成功!')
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

  return {
    roleState,
    roleDialogState,
    assignMenuState,
    chooseMemberState,
    columnList,
    setMaxHeight,
    initColumns,
    initMenuTree,
    openRoleDialog,
    openAssignMenuDialog,
    openChooseMemberDialog,
    handleDelete,
    handleCurrentChange,
    handleSizeChange,
    closeRoleDialog,
    closeAssignMenuDialog,
    closeChooseMemberDialog,
    getList,
    requestSaveRole,
    requestRoleInfo,
    requestUpdateRole,
    requestSaveAssignMenu,
    requestAppSaveAssignMenu,
    requestRoleMembers,
    requestSaveChooseMembers,
    requestColumnsChange,
  }
})
