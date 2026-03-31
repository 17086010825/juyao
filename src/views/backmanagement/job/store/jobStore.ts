/*
 * @Description: 职务管理store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-23 08:03:30
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-03 08:39:10
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useTableColumns from '@/hook/useTableColumns'
import * as columnApi from '@/api/tableColumns'
import * as api from '@/api/backmanagement'
import type { Ref } from 'vue'
import type * as JobType from '@/views/backmanagement/job/types'

// 职务配置项
const TABLE_COLUMNS_TYPE = 'job_info'
const { columnList, initTableColumns } = useTableColumns()

export const useJobStore = defineStore('jobStore', () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 20,
    }
  }

  const jobState = reactive({
    maxHeight: 0,
    total: 0,
    listSearch: defaultSearchParams() as JobType.ListSearch,
    tableData: [],
  })

  const jobDialogState = reactive({
    id: null,
    type: null as JobType.JobDialogType,
    visible: false,
  })

  const memberDialogState = reactive({
    id: null,
    jobName: null,
    visible: false,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    jobState.maxHeight = unref(height)
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  /**
   * 打开新增职务弹窗
   */
  function openJobDialog(obj: JobType.OpenJobDialog) {
    jobDialogState.id = obj.id || null
    jobDialogState.type = obj.type
    jobDialogState.visible = true
  }

  /**
   * 关闭职务弹窗
   */
  function closeJobDialog() {
    jobDialogState.id = null
    jobDialogState.type = null
    jobDialogState.visible = false
  }

  /**
   * 打开选择成员弹窗
   * @param {number} jobId 职务id
   * @param {string} jobName 职务名称
   */
  function openMemberDialog(jobId: number, jobName: string) {
    memberDialogState.id = jobId
    memberDialogState.jobName = jobName
    memberDialogState.visible = true
  }

  /**
   * 关闭选择成员弹窗
   */
  function closeMemberDialog() {
    memberDialogState.id = null
    memberDialogState.jobName = null
    memberDialogState.visible = false
  }

  /**
   *打开删除确认框
   * @param {JobType.TableRow} row
   */
  function openDeleteConfirm(row: JobType.TableRow) {
    ElMessageBox.confirm('删除后所有成员将不属于该职务；提点设置与职务相关的规则将受到影响，请谨慎删除?', '删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestDeleteJob(row.id, row.version)
      })
      .catch()
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    jobState.listSearch.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    jobState.listSearch.size = size
    getList()
  }

  /**
   * 职务列表Req
   */
  const getList = async () => {
    const res: any = await api.getJobList(jobState.listSearch)
    jobState.tableData = res.data || []
    jobState.total = res.total || 0
  }

  /**
   * 新增职务Req
   * @param {JobType.AddJob} form
   */
  const requestSaveJob = async (form: JobType.JobDialogForm) => {
    console.log('params:', form)
    await api.saveJob(form)
    ElMessage.success('操作成功!')
    closeJobDialog()
    getList()
  }

  /**
   * 获取职务信息Req
   * @param {string} jobId
   */
  const requestJobInfo = async (jobId: string) => {
    const res: any = await api.getJobInfo(jobId)
    return res.data || {}
  }

  /**
   * 编辑职务Req
   * @param {JobType.UpdateJob} form
   */
  const requestUpdateJob = async (form: JobType.JobDialogForm) => {
    console.log('params:', form)
    await api.updateJob(form.id, form)
    ElMessage.success('操作成功!')
    closeJobDialog()
    getList()
  }

  /**
   * 获取职务成员信息
   * @param {number} jobId
   * @return {*}
   */
  const requestJobMembers = async (jobId: string) => {
    // 已勾选的数据
    const res1: any = await api.checkedJobUser(jobId)

    // 所有的用户数据
    const res2: any = await api.commonUserList()

    // 设置主键id
    return {
      transferData: (res2.data || []).map((v) => ({ ...v, id: v.userId })),
      transferDefaultChecked: (res1.data || []).map((v) => v),
    }
  }

  /**
   * 保存选择成员
   * @param {string} jobId
   * @param {Array<string>} ids
   */
  const requestSaveMembers = async (jobId: string, ids: Array<string>) => {
    console.log('params:', ids)
    await api.saveJobMembers(jobId, ids)
    ElMessage.success('操作成功!')
    closeMemberDialog()
    getList()
  }

  /**
   * 删除职务Req
   * @param {string} jobId
   */
  const requestDeleteJob = async (id: string, version: number) => {
    console.log('params:', id, version)
    await api.deleteJob(id, version)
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
    jobState,
    jobDialogState,
    memberDialogState,
    columnList,
    setMaxHeight,
    initColumns,
    openJobDialog,
    openMemberDialog,
    openDeleteConfirm,
    closeMemberDialog,
    closeJobDialog,
    handleCurrentChange,
    handleSizeChange,
    getList,
    requestSaveJob,
    requestJobInfo,
    requestUpdateJob,
    requestJobMembers,
    requestSaveMembers,
    requestColumnsChange,
  }
})
