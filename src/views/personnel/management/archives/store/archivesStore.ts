/*
 * @Description: 人事管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-26 09:00:12
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-11 16:28:23
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import router from '@/router'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import { useSearchStore } from '@/views/personnel/management/archives/store/searchStore'
import * as api from '@/api/personnel'
import * as columnApi from '@/api/tableColumns'
import type { Ref } from 'vue'
import type * as ArchivesType from '../types'

// 数据权限配置项
const TABLE_COLUMNS_TYPE = 'staff_info'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, initRoleEnum, initPermEnum, initJobEnum, enumMap } = useEnum()

export const useArchivesStore = defineStore('archives', () => {
  const archivesState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    jobList: [],
    roleList: [],
    permList: [],
  })

  // 新增人事档案
  const archivesDialogState = reactive({
    visible: false,
  })

  // 授权需求类型
  const authorizationDialogState = reactive({
    id: null,
    visible: false,
  })

  // 日志
  const logDialogState = reactive({
    id: null,
    visible: false,
  })

  // 变动
  const changeDialogState = reactive({
    id: null,
    visible: false,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    archivesState.maxHeight = unref(height)
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
    await initRoleEnum()
    await initPermEnum()
    await initJobEnum()
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  /**
   * 新增人事档案弹窗：打开
   */
  async function openArchivesDialog() {
    archivesDialogState.visible = true
  }

  /**
   * 人事档案弹窗：关闭
   */
  function closeArchivesDialog() {
    archivesDialogState.visible = false
  }

  /**
   * 跳转到人事档案
   * @param {ArchivesType.TableRow} row
   */
  function linkToEdit(row: ArchivesType.TableRow) {
    // component: views/personnel/management/archives/edit.vue
    router.push({ name: 'editArchives', params: { id: row.id } })
  }

  /**
   * 打开授权弹窗
   * @param {ArchivesType.TableRow} row
   */
  function openAuthorizationDialog(row: ArchivesType.TableRow) {
    authorizationDialogState.id = row.id
    authorizationDialogState.visible = true
  }

  /**
   * 关闭授权弹窗
   */
  function closeAuthorizationDialog() {
    authorizationDialogState.id = null
    authorizationDialogState.visible = false
  }

  /**
   * 关闭日志弹窗
   */
  function closeLogDialog(emits) {
    emits('close')
  }

  /**
   * 关闭变动弹窗
   */
  function closeChangeDialog(emits) {
    emits('close')
  }
  /**
   * 重置密码
   * @param {ArchivesType.TableRow} row
   */
  function handleResetPassword(row: ArchivesType.TableRow) {
    ElMessageBox.confirm('确定重置密码为身份证后六位?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        // TODO:缺少重置密码接口
        // resetPassword(info.id, info.version)
        alert('功能未开发')
      })
      .catch()
  }

  /**
   * 锁定用户
   * @param {ArchivesType.TableRow} row
   */
  function handleLockUser(row: ArchivesType.TableRow) {
    ElMessageBox.confirm('是否确认锁定用户?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestLockUser(row.id, row.version)
      })
      .catch()
  }

  /**
   * 解锁用户
   * @param {ArchivesType.TableRow} row
   */
  function handleUnLockUser(row: ArchivesType.TableRow) {
    ElMessageBox.confirm('是否确认解锁用户?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestUnlockUser(row.id, row.version)
      })
      .catch()
  }

  /**
   * 删除用户
   * @param {ArchivesType.TableRow} row
   */
  function handleDeleteUser(row: ArchivesType.TableRow) {
    ElMessageBox.confirm('是否确认删除该用户?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestDeleteUser(row.id, row.version)
      })
      .catch()
  }

  /**
   * 人事档案列表Req
   */
  const getList = async () => {
    const { searchState } = useSearchStore()
    const res: any = await api.getPersonnelList(searchState.listSearch)
    archivesState.tableData = res.data || []
    archivesState.total = res.total || 0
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
   * 获取: 人事档案信息REQ
   *
   * @param {string} id
   */
  const requestArchivesInfo = async (id: string) => {
    const res: any = await api.getArchivesById(id)
    return res.data || {}
  }

  /**
   * 新增 人事档案REQ
   * @param {ArchivesType.ArchivesDialogForm} form
   */
  const requestSaveArchives = async (form: ArchivesType.ArchivesDialogForm) => {
    await api.saveArchives(form)
    ElMessage.success('操作成功!')
    closeArchivesDialog()
    getList()
  }

  /**
   * 更新 人事档案REQ
   *
   * @param {string} id
   * @param {ArchivesType.ArchivesDialogForm} form
   */
  const requestUpdateArchives = async (id: string, form: ArchivesType.ArchivesDialogForm) => {
    console.log('params:', form)
    await api.updateArchives(id, form)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 查询:人事档案授权需求类型
   * @param {string} id
   * @return {*}
   */
  const requestArchivesAuthorization = async (id: string) => {
    const res: any = await api.getArchivesAuthorization(id)
    return res.data || {}
  }

  /**
   * 更新:人事档案授权需求类型
   * @param {string} id
   * @param {ArchivesType.AuthorizationForm} form
   */
  const requestUpdateArchivesAuthorization = async (id: string, form: ArchivesType.AuthorizationForm) => {
    await api.updateArchivesAuthorization(id, form)
    ElMessage.success('操作成功!')
    closeAuthorizationDialog()
    getList()
  }

  /**
   * 查询：日志(变动)
   * @param {string} id
   * @return {*}
   */
  const requestArchivesLog = async (form) => {
    const res: any = await api.getArchivesLog(form)
    return res || {}
  }

  /**
   * 锁定用户REQ
   * @param {string} id
   * @param {number} version
   */
  const requestLockUser = async (id: string, version: number) => {
    await api.lockUser(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 解锁用户REQ
   * @param {string} id
   * @param {number} version
   */
  const requestUnlockUser = async (id: string, version: number) => {
    await api.unlockUser(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 删除用户REQ
   * @param {string} id
   * @param {number} version
   */
  const requestDeleteUser = async (id: string, version: number) => {
    await api.deleteUser(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  return {
    archivesState,
    logDialogState,
    changeDialogState,
    archivesDialogState,
    authorizationDialogState,
    columnList,
    enumMap,
    setMaxHeight,
    openArchivesDialog,
    closeArchivesDialog,
    openAuthorizationDialog,
    closeAuthorizationDialog,
    closeLogDialog,
    closeChangeDialog,
    handleResetPassword,
    handleLockUser,
    handleUnLockUser,
    handleDeleteUser,
    linkToEdit,
    initEnums,
    initColumns,
    getList,
    requestColumnsChange,
    requestSaveArchives,
    requestUpdateArchives,
    requestArchivesInfo,
    requestArchivesLog,
    requestArchivesAuthorization,
    requestUpdateArchivesAuthorization,
  }
})
