/*
 * @Description: 检索
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-19 13:47:17
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 13:11:00
 */
import { defineStore } from 'pinia'
import { useArchivesStore } from '@/views/personnel/management/archives/store/archivesStore'
import type * as ArchivesType from '../types'

export const useSearchStore = defineStore('archivesSearch', () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 20,
      searchType: null,
      searchTypeValue: null,
      userName: null,
      staffName: null,
      userCode: null,
      userPhone: null,
      deptName: null,
      deptIds: [],
      deptId: null,
      userTenureStatus: null,
      changeType: null,
      recruitType: null,
      jobId: null,
      userStatus: null,
      dateType: null,
      startDate: null,
      endDate: null,
      entryDateStart: null,
      entryDateEnd: null,
      leaveDateStart: null,
      leaveDateEnd: null,
      staffBirthdayStart: null,
      staffBirthdayEnd: null,
      idCard: null,
    }
  }

  const searchState = reactive({
    listSearch: defaultSearchParams() as ArchivesType.ListSearch,
  })

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    const { getList } = useArchivesStore()
    searchState.listSearch.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    const { getList } = useArchivesStore()
    searchState.listSearch.size = size
    getList()
  }

  /**
   * 点击查询
   */
  function handleSearch() {
    const { getList } = useArchivesStore()
    searchState.listSearch.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    searchState.listSearch = defaultSearchParams()
  }

  watchEffect(() => {
    // 检索类型:用户名
    if (searchState.listSearch.searchType === 'userName' && searchState.listSearch.searchTypeValue) {
      searchState.listSearch.userName = searchState.listSearch.searchTypeValue
    }

    // 检索类型:员工姓名
    if (searchState.listSearch.searchType === 'staffName' && searchState.listSearch.searchTypeValue) {
      searchState.listSearch.staffName = searchState.listSearch.searchTypeValue
    }

    // 检索类型:员工编号
    if (searchState.listSearch.searchType === 'userCode' && searchState.listSearch.searchTypeValue) {
      searchState.listSearch.userCode = searchState.listSearch.searchTypeValue
    }

    // 检索类型:手机号码
    if (searchState.listSearch.searchType === 'userPhone' && searchState.listSearch.searchTypeValue) {
      searchState.listSearch.userPhone = searchState.listSearch.searchTypeValue
    }

    // 日期类型:入职日期
    if (
      (searchState.listSearch.startDate || searchState.listSearch.endDate) &&
      searchState.listSearch.dateType === 'rz'
    ) {
      searchState.listSearch.entryDateStart = searchState.listSearch.startDate
      searchState.listSearch.entryDateEnd = searchState.listSearch.endDate
    }
    // 日期类型:离职日期
    if (
      (searchState.listSearch.startDate || searchState.listSearch.endDate) &&
      searchState.listSearch.dateType === 'lz'
    ) {
      searchState.listSearch.leaveDateStart = searchState.listSearch.startDate
      searchState.listSearch.leaveDateStart = searchState.listSearch.endDate
    }
    // 日期类型:入职日期
    if (
      (searchState.listSearch.startDate || searchState.listSearch.endDate) &&
      searchState.listSearch.dateType === 'cs'
    ) {
      searchState.listSearch.staffBirthdayStart = searchState.listSearch.startDate
      searchState.listSearch.staffBirthdayEnd = searchState.listSearch.endDate
    }
  })

  return {
    searchState,
    handleSearch,
    handleReset,
    handleCurrentChange,
    handleSizeChange,
  }
})
