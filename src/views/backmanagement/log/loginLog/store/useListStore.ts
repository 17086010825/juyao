/*
 * @Author: bowen
 * @Date: 2022-11-03 11:07:44
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-03 15:22:39
 * @Description: 列表store
 */
import { defineStore } from 'pinia'
import { adminLoginLog } from '@/api/backmanagement'

export const useListStore = defineStore('loginLogList', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    /**
     * 用户id（姓名检索）
     */
    userId: '',
    userIds: [],
    /**
     * 部门id（所属部门检索）
     */
    deptId: '',
    deptIds: [],
    /**
     * 登录账号
     */
    userName: '',
    /**
     * 登录ip
     */
    ipAddress: '',
    /**
     * 登录设备类型 DeviceType 枚举
     */
    deviceType: '',
    /**
     * 登录时间
     */
    queryData: [],
  })
  const listParams = reactive(defaultListParams())

  const getList = async () => {
    listLoadingStatus.value = true
    const res: any = await adminLoginLog(listParams)
    list.value = res.data
    listTotal.value = res.total
    listLoadingStatus.value = false
  }

  const listParamsReset = () => {
    Object.assign(listParams, defaultListParams())
  }

  return {
    list,
    listTotal,
    listLoadingStatus,
    listParams,
    getList,
    listParamsReset,
  }
})
