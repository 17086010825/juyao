/*
 * @Author: bowen
 * @Date: 2022-11-03 11:07:44
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 13:41:13
 * @Description: 列表store
 */
import { defineStore } from 'pinia'
import { adminOperateLog } from '@/api/backmanagement'

export const useListStore = defineStore('operateLogList', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    /**
     * 业务数据唯一标识（如果是在业务详情中  则必填）
     */
    businessId: '',
    /**
     * 业务功能 枚举 BusinessFunctionEnum
     */
    businessFunction: '',
    /**
     * 日志一级模块 枚举
     */
    logModuleA: null,
    /**
     * 日志二级模块 枚举
     */
    logModuleB: null,
    /**
     * 日志三级模块 枚举
     */
    logModuleC: null,
    /**
     * 操作类型 枚举 OperationTypeEnum
     */
    operationType: '',
    /**
     * 操作时间
     */
    operationTime: [],
    /**
     * 操作人
     */
    operationUserId: '',
    operationUserIds: [],
    /**
     * 操作人部门
     */
    operationDeptId: '',
    operationDeptIds: [],
    /**
     * 操作内容
     */
    content: '',
  })
  const listParams = reactive(defaultListParams())

  const getList = async () => {
    listLoadingStatus.value = true
    const res: any = await adminOperateLog(listParams)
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
